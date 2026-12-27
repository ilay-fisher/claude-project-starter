# Time and sessions

Use this when the user gives a time limit. Without one, use only the session rules.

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

- One session builds. Do not split a small app between parallel builders: the parts depend on each other, and joining them costs time.
- After the plan is approved, the user may restart Claude Code in the same folder. This loads the new skills and starts clean. The first prompt is: `Read PLAN.md, CLAUDE.md and docs/specs/, then build step 1.`
- Near the end, a second session or a read-only subagent reviews the code against `PLAN.md`. It reports only what breaks a requirement or is incorrect, and changes no files.
- After two failed attempts at the same problem, do not try a third in the same way. Write down what was learned, clear the conversation, and start from that.
