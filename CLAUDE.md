# Project rules

A small app that works beats a large one that does not. If there is a time limit, stop adding features before it ends and check everything.

- Follow the approved `PLAN.md` and the files in `docs/specs/`. If there is no approved plan yet, ask me for the main design decisions first, with options, then propose the smallest version that meets the requirements and wait for my OK.
- Build one thin path through the whole app first (screen, API, database), run it, then add features one at a time.
- Follow the design decisions in `PLAN.md`. If one has to change, or a new one comes up that affects the language, database, connections or environment, stop and ask me with options.
- Database: keep all queries in one module, and always use parameterized queries.
- External services and AI models: put each behind one small module with a timeout, error handling, and a fake version for tests and for running without a key.
- Treat AI model output as untrusted input: validate its shape before using or saving it.
- Never write a key in code. Secrets go in a file that is in `.gitignore` (`.env`, or `local.properties` on Android), with an example file kept current.
- Write tests for the core logic and for one failure case of each external service.
- When I ask a question, answer it and change no files.
- Never say something works without running it. Show me the command and its output.
- When you state a cause or an assumption, show the evidence for it.
- Before saying the work is done, list every requirement with its proof. Without proof, write "not verified".
- Never invent facts, names or numbers. Label sample data as sample data.
- Give the final reviewer only the requirements and the code, not your opinion of the work.
- Commit after every working step.
- Keep `README.md` current: how to run it, design decisions, known limits.
