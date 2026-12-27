// The only file to edit for the overview page. Keep it true: status and results come from real runs.
// step status: "todo" | "doing" | "done" | "cut"     check result: "pass" | "fail" | "not run"
window.OVERVIEW = {
  title: 'Project name',
  summary: 'One sentence: who uses this and what it does for them.',
  updated: '00:00',
  // Read top to bottom. "to" describes what passes down to the next layer.
  layers: [
    { name: 'Screen', parts: [{ name: 'Main page', file: 'app/page.tsx', note: 'What the user does here' }], to: 'sends a request' },
    { name: 'Server', parts: [{ name: 'API', file: 'app/api/', note: 'Checks the input' }], to: 'saves and asks' },
    { name: 'Data and services', parts: [
      { name: 'Database', file: 'lib/db.ts', note: 'SQLite' },
      { name: 'AI model', file: 'lib/ai.ts', note: 'Real or fake version' },
    ] },
  ],
  flow: { name: 'The main flow', steps: ['The user does this', 'The server does that', 'The result is saved and shown'] },
  steps: [{ name: 'One simple path through the whole app', by: 'main session', status: 'todo' }],
  checks: [{ name: 'Types', result: 'not run', detail: '' }, { name: 'Tests', result: 'not run', detail: '' }],
  decisions: [{ choice: 'What was chosen', why: 'Why, in one line', instead: 'What was not chosen' }],
  failures: [{ when: 'The AI model does not answer', then: 'What the user sees, and what is still saved' }],
  leftOut: ['What was left out on purpose, and why'],
  images: [], // { src: 'main.png', caption: 'What this shows' }
}
