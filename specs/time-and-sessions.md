# Time and sessions

Use the clock rules when the user gives a time limit. The session and parallel rules always apply.

## Clock

- Run `date +%H:%M` at the start and write the start and end time at the top of `PLAN.md`.
- Give each step a time budget in minutes. It covers the user reading, deciding and testing, not only writing code. Keep a fifth of the total unassigned.
- After each step, check the clock and write the actual time beside the budget. Tell the user in one line: time used, time left, on track or not.
- These budgets are guesses until there are real times to compare. Do not present them as a promise.

## When time runs short

- A step that passes twice its budget: stop, say why, and offer the smaller version.
- Mark each requirement "must" or "extra" in the plan. Cut extras first.
- At 80% of the time, add no more features. Run everything from a clean start, fix what is broken, finish the README, commit.
- Always keep the last commit working, so there is something to show at any moment.

## Sessions

- One session leads from start to finish: it owns the plan, the shared files, the joining and the commits. Parallel work goes to its subagents, so the user does not have to carry prompts and results between windows.
- After the plan is approved, the user may restart Claude Code in the same folder. This loads the new skills and starts clean. The first prompt is: `Read PLAN.md, CLAUDE.md and docs/specs/, then build step 1.`
- Near the end, a second session or a read-only subagent reviews the code against `PLAN.md`. It reports only what breaks a requirement or is incorrect, and changes no files.
- After two failed attempts at the same problem, do not try a third in the same way. Write down what was learned, clear the conversation, and start from that.

## Building in parallel

Parallel work is faster only when the parts do not depend on each other. Use three phases:

1. **Alone: the base.** The lead session builds the thin path, and with it everything the parts share: database schema, types, API shapes, the interface of each outside service, dependencies, and layout. Run it and commit.
2. **Together: the parts.** Split only if at least two parts are left that are real work, touch different files, and need nothing from each other but the committed base. Use two or three subagents, started in one message. Otherwise continue alone.
3. **Alone: the joining.** The lead reads each result, connects the parts, runs all tests and the app, fixes, and commits.

Good parts: the AI module with its tests; a separate screen; a separate outside service. Bad parts: a screen and the API it is still defining; two features in the same file; "frontend" and "backend" with no agreed API shapes.

Give each subagent: its goal and how to check it, the files it owns, the files it may read but not change, the exact types and interfaces to use, and the test command. It must not install packages, change shared files, commit, or start a server on a port another one uses. If it needs a shared file changed, it stops and reports.

While they work, the lead does not touch their files. It can write the README or prepare the joining.

## The overview page

`docs/overview/index.html` shows the user, and anyone they present to, what is being built. `PLAN.md` and the shared types stay the source for the work; the page only shows them.

- Only the lead session edits it, and only `data.js`. Subagents neither read nor change it.
- The page reads `data.js` again every five seconds, so the user can keep it open beside the session.
- Update it at four moments: after the plan, after the base, after joining, and at the end. It should take a minute, not more.
- Every status and check result comes from a real run. Write "not run" when it was not run.
- In the subagent phase, a subagent runs only its own tests. The lead runs the checks after joining.
