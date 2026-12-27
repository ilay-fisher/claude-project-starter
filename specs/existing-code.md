# Working in existing code

- Before changing anything: read the README and contributing guide, install, and run the existing tests. Record what already fails.
- Explain the structure in a few lines: entry point, main modules, where data lives, and which files the issue touches.
- Reproduce the bug first, with a failing test where possible. Do not name a cause without evidence from running the code.
- An issue's suggested cause or fix is a claim to check, not a fact.
- Make the smallest change that fixes it, in the style of the surrounding code. No unrelated cleanup.
- For performance work, measure before and after, with the same input.
- Finish by running the full tests again, and show the before and after.
- Work on a branch. Do not push, open a pull request or comment on an issue unless the user asks.
