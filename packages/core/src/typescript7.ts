import * as path from 'path'
import { createRequire } from 'module'
import { minimatch } from 'minimatch'
import { getTsConfigFilePath } from './tsconfig'
import { AnyInfo, FileAnyInfoKind, FileTypeCheckResult, LintOptions } from './interfaces'

interface Node {
  kind: number
  flags: number
  pos: number
  end: number
  parent: Node | undefined
  forEachChild(visit: (node: Node) => void): void
  getStart(sourceFile: SourceFile): number
  getText(sourceFile: SourceFile): string
  // Present on AsExpression, TypeAssertion and NonNullExpression
  expression?: Node
  // Present on AsExpression and TypeAssertion
  type?: Node
  // Present on CatchClause, except for `catch {}`
  variableDeclaration?: Node
}

interface SourceFile extends Node {
  text: string
  // Set when a content mapper produced the file, whose text is then generated TypeScript
  contentMapper?: string
  getLineAndCharacterOfPosition(position: number): { line: number, character: number }
}

interface Symbol {
  escapedName: string
  flags: number
  getMembers(): ReadonlyMap<string, Symbol>
}

interface Type {
  id: number
  flags: number
  objectFlags: number
  intrinsicName?: string
  getSymbol(): Symbol | undefined
  getProperties(): readonly unknown[]
  getCallSignatures(): readonly unknown[]
  getConstructSignatures(): readonly unknown[]
}

interface Project {
  program: {
    getProgramDiagnostics(): readonly { code: number }[]
    getSourceFileNames(): readonly string[]
    getSourceFile(fileName: string): SourceFile | undefined
  }
  checker: {
    getTypeAtLocation(nodes: readonly Node[]): Type[]
    getTypeArguments(type: Type): readonly Type[]
    getSymbolAtLocation: { gen(node: Node): unknown }
    getContextualType: { gen(node: Node): unknown }
    getTypeFromTypeNode: { gen(node: Node): unknown }
    isTypeAssignableTo: { gen(source: Type, target: Type): unknown }
  }
}

interface Api {
  createSnapshot(params: { openProjects: string[] }): { getConfiguredProject(configFileName: string): Project | undefined }
  batch(...requests: unknown[]): unknown[]
  close(): void
}

interface SyncModule {
  API: new (options: { cwd: string, runExternalCode?: boolean }) => Api
  TypeFlags: { Any: number, Object: number }
  ObjectFlags: { Anonymous: number, Reference: number }
  SymbolFlags: { Transient: number, TypeLiteral: number, Interface: number }
}

interface AstModule {
  SyntaxKind: Record<'Identifier' | 'PrivateIdentifier' | 'ThisKeyword' | 'LabeledStatement' | 'BreakStatement' | 'ContinueStatement' | 'JsxExpression' | 'JsxText' | 'AsExpression' | 'TypeAssertionExpression' | 'NonNullExpression' | 'AnyKeyword' | 'UnknownKeyword' | 'TypeReference' | 'CatchClause', number>
  NodeFlags: { Reparsed: number }
}

type ForEachCommentRange = (text: string, pos: number, callback: (pos: number, end: number) => void) => void

interface ScannerModule {
  forEachLeadingCommentRange: ForEachCommentRange
  forEachTrailingCommentRange: ForEachCommentRange
}

const unsupportedOptions = ['enableCache', 'ignoreUnreadAnys', 'reportSemanticError', 'oldProgram', 'processAny', 'debug'] as const

const unusedIgnoreText = 'Unused ignore line directive(no problems reported on that line)'

export function lintWithTypeScript7(project: string, lintOptions: LintOptions) {
  const unsupported = unsupportedOptions.filter((name) => lintOptions[name])
  if (unsupported.length > 0) {
    throw new Error(`Not supported on TypeScript 7 yet: ${unsupported.join(', ')}
For these options, give type-coverage TypeScript 6. With npm, add this to package.json:
  "overrides": { "type-coverage-core": { "typescript": "npm:@typescript/typescript6@^6" } }
TypeScript 7 support: https://github.com/plantain-00/type-coverage/issues/147`)
  }
  const { sync: { API, TypeFlags, ObjectFlags, SymbolFlags }, ast: { SyntaxKind, NodeFlags }, scanner } = loadTypeScript7Api()
  const { strict } = lintOptions
  const countedKinds = new Set([SyntaxKind.Identifier, SyntaxKind.PrivateIdentifier, SyntaxKind.ThisKeyword])
  const labelParentKinds = new Set([SyntaxKind.LabeledStatement, SyntaxKind.BreakStatement, SyntaxKind.ContinueStatement])
  const isAny = (type: Type | undefined) => type?.flags === TypeFlags.Any && type.intrinsicName === 'any'
  // In strict mode `Object` and `{}` count as untyped too, and `any` can hide in type arguments such as Promise<any>
  const objectOrEmptyTypes = new Map<number, boolean>()
  const isObjectOrEmptyType = (type: Type) => {
    let result = objectOrEmptyTypes.get(type.id)
    if (result === undefined) {
      const symbol = type.flags === TypeFlags.Object ? type.getSymbol() : undefined
      result = !!symbol && (
        (!lintOptions.ignoreObject && symbol.escapedName === 'Object') ||
        (
          !lintOptions.ignoreEmptyType &&
          // TypeScript 7 sets extra internal bits on `{}`, so the Anonymous bit is tested alone
          (type.objectFlags & ObjectFlags.Anonymous) !== 0 &&
          symbol.flags === (SymbolFlags.Transient | SymbolFlags.TypeLiteral) &&
          type.getProperties().length === 0 &&
          type.getCallSignatures().length === 0 &&
          type.getConstructSignatures().length === 0 &&
          symbol.getMembers().size === 0
        )
      )
      objectOrEmptyTypes.set(type.id, result)
    }
    return result
  }
  const ignoreFileGlobs = typeof lintOptions.ignoreFiles === 'string' ? [lintOptions.ignoreFiles] : lintOptions.ignoreFiles
  const tsconfig = path.resolve(getTsConfigFilePath(project).configFilePath)

  const api = new API({ cwd: path.dirname(tsconfig), runExternalCode: lintOptions.runExternalCode })
  try {
    const tsProject = api.createSnapshot({ openProjects: [tsconfig] }).getConfiguredProject(tsconfig)
    if (!tsProject) {
      throw new Error(`TypeScript found no project for ${tsconfig}`)
    }
    const { program, checker } = tsProject
    // TS18068: the tsconfig declares content mappers, but they may only run with runExternalCode
    if (program.getProgramDiagnostics().some((diagnostic) => diagnostic.code === 18068)) {
      throw new Error(`${tsconfig} uses content mappers. Imports they handle cannot be typed until they run.
Content mappers are programs named in the tsconfig, so they run only on request: pass --run-external-code,
or set "runExternalCode": true under "typeCoverage" in package.json, for a project you trust.`)
    }
    const nested = !!strict && !lintOptions.ignoreNested
    const isAnyOrInTypeArguments = (type: Type, anyCanBeInTypeArguments: boolean, seen = new Set<number>()): boolean => {
      if (seen.has(type.id)) {
        return false
      }
      seen.add(type.id)
      if (isAny(type)) {
        return true
      }
      if (type.flags === TypeFlags.Any) {
        return false
      }
      if (isObjectOrEmptyType(type)) {
        return true
      }
      if (anyCanBeInTypeArguments && type.flags === TypeFlags.Object && type.objectFlags & ObjectFlags.Reference) {
        return checker.getTypeArguments(type).some((typeArgument) => isAnyOrInTypeArguments(typeArgument, anyCanBeInTypeArguments, seen))
      }
      return false
    }
    const isUntyped = (type: Type | undefined, anyCanBeInTypeArguments: boolean) => type !== undefined && (strict ? isAnyOrInTypeArguments(type, anyCanBeInTypeArguments) : isAny(type))

    let correctCount = 0
    let totalCount = 0
    const anys: AnyInfo[] = []
    const fileCounts = new Map<string, Pick<FileTypeCheckResult, 'correctCount' | 'totalCount'>>()
    for (const fileName of program.getSourceFileNames()) {
      if (fileName.includes('node_modules')) {
        continue
      }
      let file = fileName
      if (!lintOptions.absolutePath) {
        file = path.relative(process.cwd(), file)
        if (!lintOptions.notOnlyInCWD && file.startsWith('..')) {
          continue
        }
      }
      if (lintOptions.files && !lintOptions.files.includes(file)) {
        continue
      }
      if (ignoreFileGlobs && ignoreFileGlobs.some((glob) => minimatch(file, glob))) {
        continue
      }
      const sourceFile = program.getSourceFile(fileName)
      // A mapped file's text is generated TypeScript, so positions in it do not match the file the user wrote
      if (!sourceFile || sourceFile.contentMapper) {
        continue
      }

      const nodes: Node[] = []
      const assertions: { node: Node, kind: FileAnyInfoKind, order: number, expression: Node | undefined, asserted: Node | undefined }[] = []
      // Nodes are numbered in visit order so that findings come out in the same order as the TypeScript 6 walk
      const nodeOrders: number[] = []
      let order = 0
      const visit = (node: Node) => {
        if (node.flags & NodeFlags.Reparsed) {
          return
        }
        order++
        // Skips the block and the caught name. The names in `catch ({ message })` still count, as on TypeScript 6
        if (lintOptions.ignoreCatch && node.kind === SyntaxKind.CatchClause) {
          node.variableDeclaration?.forEachChild((child) => {
            if (child.kind !== SyntaxKind.Identifier) {
              visit(child)
            }
          })
          return
        }
        if (strict) {
          const kind = assertionKind(node.kind)
          if (kind !== undefined && !ignoredAssertionKind(kind)) {
            assertions.push({ node, kind, order, expression: node.expression, asserted: node.type })
          }
        }
        if (countedKinds.has(node.kind) && !(node.parent && labelParentKinds.has(node.parent.kind))) {
          nodes.push(node)
          nodeOrders.push(order)
        }
        node.forEachChild(visit)
      }
      const assertionKind = (nodeKind: number) => {
        if (nodeKind === SyntaxKind.AsExpression) {
          return FileAnyInfoKind.unsafeAs
        }
        if (nodeKind === SyntaxKind.TypeAssertionExpression) {
          return FileAnyInfoKind.unsafeTypeAssertion
        }
        if (nodeKind === SyntaxKind.NonNullExpression) {
          return FileAnyInfoKind.unsafeNonNull
        }
        return undefined
      }
      const ignoredAssertionKind = (kind: FileAnyInfoKind) =>
        (kind === FileAnyInfoKind.unsafeAs && lintOptions.ignoreAsAssertion) ||
        (kind === FileAnyInfoKind.unsafeTypeAssertion && lintOptions.ignoreTypeAssertion) ||
        (kind === FileAnyInfoKind.unsafeNonNull && lintOptions.ignoreNonNullAssertion)
      sourceFile.forEachChild(visit)

      const ignoreLines = sourceFile.text.includes('type-coverage:ignore')
        ? collectIgnoreLines(sourceFile, scanner, SyntaxKind)
        : undefined
      const usedIgnoreLines = new Set<number>()
      const found: { order: number, info: AnyInfo }[] = []
      // A line directive hides a finding. It does not count as covered or uncovered
      const isIgnored = (node: Node) => {
        const { line, character } = sourceFile.getLineAndCharacterOfPosition(node.getStart(sourceFile))
        if (ignoreLines?.has(line)) {
          usedIgnoreLines.add(line)
          return undefined
        }
        return { line, character }
      }
      let fileCorrectCount = 0
      let fileTotalCount = nodes.length

      // A contextual type can only rescue a node whose own type is untyped, so only those nodes need a second request
      const types = checker.getTypeAtLocation(nodes)
      // TypeScript 6 gives the name in `foo: Object` the type of the Object interface. TypeScript 7 gives it the error type,
      // so such names are resolved through their symbol
      const objectNames = new Set<Node>()
      if (strict && !lintOptions.ignoreObject) {
        const unresolved = nodes.filter((node, index) => types[index]?.intrinsicName === 'error' && node.parent?.kind === SyntaxKind.TypeReference)
        const symbols = api.batch(...unresolved.map((node) => checker.getSymbolAtLocation.gen(node))) as (Symbol | undefined)[]
        unresolved.forEach((node, index) => {
          const symbol = symbols[index]
          if (symbol && symbol.escapedName === 'Object' && symbol.flags & SymbolFlags.Interface) {
            objectNames.add(node)
          }
        })
      }
      const candidates: { node: Node, type: Type, order: number }[] = []
      nodes.forEach((node, index) => {
        const type = types[index]
        const nodeOrder = nodeOrders[index]
        if (type && nodeOrder !== undefined && (objectNames.has(node) || isUntyped(type, nested))) {
          candidates.push({ node, type, order: nodeOrder })
        }
      })
      fileCorrectCount += nodes.length - candidates.length
      const contextualTypes = api.batch(...candidates.map(({ node }) => checker.getContextualType.gen(node))) as (Type | undefined)[]
      candidates.forEach(({ node, type, order: nodeOrder }, index) => {
        const contextualType = contextualTypes[index]
        if (contextualType && !isUntyped(contextualType, nested)) {
          fileCorrectCount++
          return
        }
        const position = isIgnored(node)
        if (!position) {
          fileCorrectCount++
          return
        }
        const kind = (!objectNames.has(node) && !isUntyped(type, false)) || (contextualType && !isUntyped(contextualType, false))
          ? FileAnyInfoKind.containsAny
          : FileAnyInfoKind.any
        found.push({ order: nodeOrder, info: { file, ...position, text: node.getText(sourceFile), kind } })
      })

      if (assertions.length > 0) {
        // `foo as any` and `<any>foo` are always unsafe. `foo as const`, `foo as unknown` and assertions that TypeScript
        // can prove safe because the expression is assignable to the asserted type are not reported
        const unsafe = new Set(assertions)
        const comparable: { assertion: typeof assertions[number], expression: Node, asserted: Node }[] = []
        for (const assertion of assertions) {
          const { expression, asserted } = assertion
          if (!expression || !asserted || asserted.kind === SyntaxKind.AnyKeyword) {
            continue
          }
          if (
            asserted.kind === SyntaxKind.UnknownKeyword ||
            (asserted.kind === SyntaxKind.TypeReference && asserted.getText(sourceFile) === 'const')
          ) {
            unsafe.delete(assertion)
          } else {
            comparable.push({ assertion, expression, asserted })
          }
        }
        if (comparable.length > 0) {
          const sources = checker.getTypeAtLocation(comparable.map(({ expression }) => expression))
          const targets = api.batch(...comparable.map(({ asserted }) => checker.getTypeFromTypeNode.gen(asserted))) as Type[]
          const assignable = api.batch(...comparable.map((_, index) => {
            const source = sources[index]
            const target = targets[index]
            return source && target ? checker.isTypeAssignableTo.gen(source, target) : undefined
          }))
          comparable.forEach(({ assertion }, index) => {
            if (assignable[index]) {
              unsafe.delete(assertion)
            }
          })
        }
        for (const assertion of unsafe) {
          const position = isIgnored(assertion.node)
          if (position) {
            fileTotalCount++
            found.push({ order: assertion.order, info: { file, ...position, text: assertion.node.getText(sourceFile), kind: assertion.kind } })
          }
        }
      }

      // Like the TypeScript 6 engine, unused directives are listed ahead of the findings of the same file
      if (ignoreLines && lintOptions.reportUnusedIgnore !== false && (lintOptions.reportUnusedIgnore || strict)) {
        for (const line of ignoreLines) {
          if (!usedIgnoreLines.has(line)) {
            fileTotalCount++
            anys.push({ file, line, character: 0, text: unusedIgnoreText, kind: FileAnyInfoKind.unusedIgnore })
          }
        }
      }

      found.sort((a, b) => a.order - b.order)
      anys.push(...found.map(({ info }) => info))

      correctCount += fileCorrectCount
      totalCount += fileTotalCount
      if (lintOptions.fileCounts) {
        fileCounts.set(file, { correctCount: fileCorrectCount, totalCount: fileTotalCount })
      }
    }
    return { correctCount, totalCount, anys, program: undefined, fileCounts }
  } finally {
    try {
      api.close()
    } catch {
      // If the tsc --api process crashed, close can throw too and would hide the original error
    }
  }
}

function loadTypeScript7Api() {
  const load = createRequire(__filename)
  try {
    return {
      sync: load('typescript/sync') as SyncModule,
      ast: load('typescript/ast') as AstModule,
      scanner: load('typescript/ast/scanner') as ScannerModule,
    }
  } catch (error) {
    throw new Error(`type-coverage could not load the TypeScript 7 API from typescript/sync. It needs Node.js 20.19 or later, or 22.12 or later.
${error instanceof Error ? error.message : String(error)}`)
  }
}

// TypeScript 7 nodes carry no tokens, so this reads the leading and trailing comments around every node boundary
function collectIgnoreLines(sourceFile: SourceFile, scanner: ScannerModule, syntaxKind: AstModule['SyntaxKind']) {
  const ignoreLines = new Set<number>()
  const seen = new Set<number>()
  const collect = (pos: number, end: number) => {
    if (seen.has(pos)) {
      return
    }
    seen.add(pos)
    const comment = sourceFile.text.slice(pos, end)
    const { line } = sourceFile.getLineAndCharacterOfPosition(pos)
    if (comment.includes('type-coverage:ignore-next-line')) {
      ignoreLines.add(line + 1)
    } else if (comment.includes('type-coverage:ignore-line')) {
      ignoreLines.add(line)
    }
  }
  const positions: number[] = []
  // JSX text holds no comments, but the scanner would read text such as "// note" as one when it starts at the text's position
  const jsxTextPositions = new Set<number>()
  const visit = (node: Node) => {
    if (node.kind === syntaxKind.JsxText) {
      jsxTextPositions.add(node.pos)
      return
    }
    positions.push(node.pos, node.end)
    // An empty JSX expression such as {/* comment */} has no child node, so its comment starts right after the brace
    if (node.kind === syntaxKind.JsxExpression) {
      positions.push(node.getStart(sourceFile) + 1)
    }
    node.forEachChild(visit)
  }
  sourceFile.forEachChild(visit)
  for (const pos of positions) {
    if (!jsxTextPositions.has(pos)) {
      scanner.forEachLeadingCommentRange(sourceFile.text, pos, collect)
      scanner.forEachTrailingCommentRange(sourceFile.text, pos, collect)
    }
  }
  return ignoreLines
}
