// Local checks, run in parallel. Quick: node scripts/check.mjs   Full: node scripts/check.mjs --full
// Quick: types and tests, for every step. Full: tests, lint and a production build (which checks types too),
// for after joining work and at the end. Written for Next.js: `next typegen` creates the types that tsc needs.
import { spawn } from 'node:child_process'

const tests = ['tests', 'npx --no-install vitest run --passWithNoTests']
const quick = [['types', 'npx --no-install next typegen && npx --no-install tsc --noEmit'], tests]
const full = [tests, ['lint', 'npx --no-install eslint .'], ['build', 'npm run build']]

/** Runs one command and resolves with its result; output is kept and shown only on failure. */
function run([name, command]) {
  const start = Date.now()
  return new Promise((resolve) => {
    const child = spawn(command, { shell: true, env: { ...process.env, CI: '1' } })
    let output = ''
    child.stdout.on('data', (d) => (output += d))
    child.stderr.on('data', (d) => (output += d))
    child.on('error', (e) => resolve({ name, ok: false, output: String(e), seconds: 0 }))
    child.on('close', (code) => {
      const seconds = ((Date.now() - start) / 1000).toFixed(1)
      console.log(`${code === 0 ? 'PASS' : 'FAIL'}  ${name}  ${seconds}s`)
      resolve({ name, ok: code === 0, output })
    })
  })
}

const start = Date.now()
const results = await Promise.all((process.argv.includes('--full') ? full : quick).map(run))
const failed = results.filter((r) => !r.ok)
for (const r of failed) console.log(`\n--- ${r.name} ---\n${r.output.trim().split('\n').slice(-40).join('\n')}`)
console.log(`\n${failed.length ? `${failed.length} failed` : 'All passed'} in ${((Date.now() - start) / 1000).toFixed(1)}s`)
process.exit(failed.length ? 1 : 0)
