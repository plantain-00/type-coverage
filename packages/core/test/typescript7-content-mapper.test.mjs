// Content mappers on the TypeScript 7.1 engine: they run only on request, and an import they type counts like any other typed value.
//
// Run after building the CLI:
//   node --test packages/core/test/typescript7-content-mapper.test.mjs
import assert from 'node:assert'
import { execFile } from 'node:child_process'
import * as fs from 'node:fs/promises'
import * as os from 'node:os'
import * as path from 'node:path'
import process from 'node:process'
import { test } from 'node:test'
import { promisify } from 'node:util'

const execFileAsync = promisify(execFile)
const cli = path.resolve(import.meta.dirname, '../../cli/dist/index.js')
const preload = path.resolve(import.meta.dirname, 'typescript7-preload.cjs')
const nodeModules = path.resolve(import.meta.dirname, '../../../node_modules')

const mappedSource = `import { signInButton } from './button.module.css'
declare const loose: any
export const className = signInButton
export const value = loose
`
// The same file with the stylesheet import replaced by the type the mapper gives it
const declaredSource = `declare const signInButton: string
declare const loose: any
export const className = signInButton
export const value = loose
`

const cssMapper = { package: 'css-modules-content-mapper', options: { localsConvention: 'camelCaseOnly' } }

async function makeProject({ source = mappedSource, typeCoverage, contentMapper = cssMapper, files = {} } = {}) {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'type-coverage-ts7-content-mapper-'))
  await fs.mkdir(path.join(dir, 'src'), { recursive: true })
  const mapperLink = path.join(dir, 'node_modules', contentMapper.package)
  await fs.mkdir(path.dirname(mapperLink), { recursive: true })
  await fs.symlink(path.join(nodeModules, contentMapper.package), mapperLink, 'dir')
  await fs.writeFile(path.join(dir, 'package.json'), JSON.stringify({ name: 'fixture', version: '0.0.0', typeCoverage }))
  await fs.writeFile(path.join(dir, 'tsconfig.json'), JSON.stringify({
    compilerOptions: { strict: true, noEmit: true, target: 'es2022', module: 'esnext', moduleResolution: 'bundler', lib: ['es2022'], types: [] },
    include: ['src'],
    contentMappers: [contentMapper],
  }))
  await fs.writeFile(path.join(dir, 'src/button.module.css'), '.sign-in-button { color: red; }\n')
  await fs.writeFile(path.join(dir, 'src/a.ts'), source)
  for (const [name, text] of Object.entries(files)) {
    await fs.writeFile(path.join(dir, 'src', name), text)
  }
  return dir
}

async function run(dir, args, nodeArgs = ['-r', preload]) {
  try {
    const { stdout } = await execFileAsync(process.execPath, [...nodeArgs, cli, '-p', 'tsconfig.json', ...args], { cwd: dir })
    return { exitCode: 0, output: stdout.replaceAll(dir, '<dir>') }
  } catch (error) {
    return { exitCode: error.code, output: `${error.stdout}${error.stderr}`.replaceAll(dir, '<dir>') }
  }
}

test('stops when the tsconfig declares content mappers and runExternalCode is off', async () => {
  const dir = await makeProject()
  try {
    const { exitCode, output } = await run(dir, ['--detail'])
    assert.notStrictEqual(exitCode, 0)
    assert.match(output, /uses content mappers/)
    assert.match(output, /--run-external-code/)
  } finally {
    await fs.rm(dir, { recursive: true, force: true })
  }
})

test('a mapped import counts the same as the type the mapper gives it', async () => {
  const mapped = await makeProject()
  const declared = await makeProject({ source: declaredSource })
  try {
    const mappedRun = await run(mapped, ['--strict', '--detail', '--run-external-code'])
    const declaredRun = await run(declared, ['--strict', '--detail', '--run-external-code'])
    assert.strictEqual(mappedRun.output, declaredRun.output)
    assert.match(mappedRun.output, /a\.ts:4:\d+: value/)
  } finally {
    await fs.rm(mapped, { recursive: true, force: true })
    await fs.rm(declared, { recursive: true, force: true })
  }
})

test('an import the mapper types as any is reported', async () => {
  const dir = await makeProject({
    source: "import { data } from './doc.mdx'\nexport const copy = data\n",
    contentMapper: { package: '@mdx-js/content-mapper' },
    files: { 'doc.mdx': 'export const data = JSON.parse("1")\n\n# Hello\n' },
  })
  try {
    const { output } = await run(dir, ['--strict', '--detail', '--run-external-code'])
    assert.match(output, /a\.ts:1:\d+: data/)
    assert.match(output, /\(0 \/ 3\) 0\.00%/)
  } finally {
    await fs.rm(dir, { recursive: true, force: true })
  }
})

test('mapped files are not counted', async () => {
  const dir = await makeProject({
    source: "import { title } from './doc.mdx'\nexport const heading = title\n",
    contentMapper: { package: '@mdx-js/content-mapper' },
    files: { 'doc.mdx': 'export const title = "Hello"\n\n# {title}\n' },
  })
  try {
    const { exitCode, output } = await run(dir, ['--strict', '--detail', '--run-external-code'])
    assert.strictEqual(exitCode, 0)
    // The three identifiers in a.ts, and none from the code generated for doc.mdx
    assert.match(output, /\(3 \/ 3\) 100\.00%/)
    assert.doesNotMatch(output, /doc\.mdx/)
  } finally {
    await fs.rm(dir, { recursive: true, force: true })
  }
})

test('runExternalCode can be set under "typeCoverage" in package.json', async () => {
  const fromConfig = await makeProject({ typeCoverage: { runExternalCode: true } })
  const fromFlag = await makeProject()
  try {
    const configRun = await run(fromConfig, ['--detail'])
    const flagRun = await run(fromFlag, ['--detail', '--run-external-code'])
    assert.strictEqual(configRun.output, flagRun.output)
  } finally {
    await fs.rm(fromConfig, { recursive: true, force: true })
    await fs.rm(fromFlag, { recursive: true, force: true })
  }
})

test('the TypeScript 6 engine rejects runExternalCode', async () => {
  const dir = await makeProject({ source: declaredSource })
  try {
    const { exitCode, output } = await run(dir, ['--run-external-code'], [])
    assert.notStrictEqual(exitCode, 0)
    assert.match(output, /TypeScript 7\.1 or later/)
  } finally {
    await fs.rm(dir, { recursive: true, force: true })
  }
})
