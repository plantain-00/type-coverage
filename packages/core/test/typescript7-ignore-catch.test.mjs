// --ignore-catch on the TypeScript 7.1 engine reports the same findings as the TypeScript 6 engine.
//
// Run after building the CLI:
//   node --test packages/core/test/typescript7-ignore-catch.test.mjs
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

const source = `declare const loose: any
type Caught = unknown
export const outside = loose
try { outside.a } catch (caught) { (caught as Error).message; loose.inBlock }
try { outside.b } catch ({ message }) { message }
try { outside.c } catch (typed: Caught) { typed }
try { outside.d } catch { loose.noVariable }
try { outside.e } catch (outer) { try { outer } catch (inner) { inner } }
try { outside.f } catch (final) { final } finally { loose.inFinally }
try {
  outside.g
} catch (ignored) {
  // type-coverage:ignore-next-line
  ignored
}
`

// Without useUnknownInCatchVariables a caught value is any, which is the case the option was made for
async function makeProject(useUnknownInCatchVariables) {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'type-coverage-ts7-ignore-catch-'))
  await fs.mkdir(path.join(dir, 'src'), { recursive: true })
  await fs.writeFile(path.join(dir, 'package.json'), JSON.stringify({ name: 'fixture', version: '0.0.0' }))
  await fs.writeFile(path.join(dir, 'tsconfig.json'), JSON.stringify({
    compilerOptions: { strict: true, useUnknownInCatchVariables, noEmit: true, target: 'es2022', module: 'commonjs', lib: ['es2022'], types: [] },
    include: ['src'],
  }))
  await fs.writeFile(path.join(dir, 'src/a.ts'), source)
  return dir
}

async function run(dir, args, nodeArgs = []) {
  const { stdout } = await execFileAsync(process.execPath, [...nodeArgs, cli, '-p', 'tsconfig.json', '--detail', ...args], { cwd: dir })
  return stdout.replaceAll(dir, '<dir>')
}

for (const useUnknownInCatchVariables of [true, false]) {
  for (const args of [['--ignore-catch'], ['--ignore-catch', '--strict'], ['--ignore-catch', '--report-unused-ignore']]) {
    test(`TypeScript 7 matches TypeScript 6 for ${args.join(' ')} with useUnknownInCatchVariables ${useUnknownInCatchVariables}`, async (t) => {
      const dir = await makeProject(useUnknownInCatchVariables)
      t.after(() => fs.rm(dir, { recursive: true, force: true }))

      const [typescript6, typescript7] = await Promise.all([run(dir, args), run(dir, args, ['--require', preload])])
      assert.strictEqual(typescript7, typescript6)
      assert.match(typescript7, /a\.ts:3:\d+: outside/)
      assert.doesNotMatch(typescript7, /inBlock|noVariable/)
    })
  }
}
