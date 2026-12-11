// Strict mode on the TypeScript 7.1 engine reports the same findings as the TypeScript 6 engine.
//
// Run after building the CLI:
//   node --test packages/core/test/typescript7-strict.test.mjs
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

const source = `declare const a: any
export const b = a.x
export const p: Promise<any> = Promise.resolve(1 as any)
export const nested: Map<string, Promise<any[]>> = new Map()
export const o: Object = {}
export const e: {} = {}
export const s = ({ n: 1 } as unknown) as { n: number }
export const t = <string>(<unknown>'x')
export function f(x: string | undefined) { return x! }
export const c = 'x' as const
export const u = 1 as unknown
export const safe = 'x' as string
// type-coverage:ignore-next-line
export const ignored = a as number
// type-coverage:ignore-next-line
export const unusedIgnore = 1
export type T = Object
export function g(x: Object, y: Map<string, Object>) { return [x, y] }
`

async function makeProject() {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'type-coverage-ts7-strict-'))
  await fs.mkdir(path.join(dir, 'src'), { recursive: true })
  await fs.writeFile(path.join(dir, 'package.json'), JSON.stringify({ name: 'fixture', version: '0.0.0' }))
  await fs.writeFile(path.join(dir, 'tsconfig.json'), JSON.stringify({
    compilerOptions: { strict: true, noEmit: true, target: 'es2022', module: 'commonjs', lib: ['es2022'], types: [] },
    include: ['src'],
  }))
  await fs.writeFile(path.join(dir, 'src/a.ts'), source)
  return dir
}

async function run(dir, args, nodeArgs = []) {
  const { stdout } = await execFileAsync(process.execPath, [...nodeArgs, cli, '-p', 'tsconfig.json', ...args], { cwd: dir })
  return stdout.replaceAll(dir, '<dir>')
}

for (const args of [
  ['--strict', '--detail'],
  ['--strict', '--detail', '--ignore-nested'],
  ['--strict', '--detail', '--ignore-as-assertion', '--ignore-non-null-assertion'],
  ['--strict', '--detail', '--ignore-object', '--ignore-empty-type'],
  ['--strict', '--detail', '--ignore-type-assertion'],
]) {
  test(`TypeScript 7 matches TypeScript 6 for ${args.join(' ')}`, async (t) => {
    const dir = await makeProject()
    t.after(() => fs.rm(dir, { recursive: true, force: true }))

    const typescript6 = await run(dir, args)
    const typescript7 = await run(dir, args, ['--require', preload])
    assert.strictEqual(typescript7, typescript6)
  })
}
