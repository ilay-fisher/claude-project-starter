# Start here (instructions for Claude)

The user gave you a task and pointed you to this folder. Do these steps in order. Write no app code before the user approves the plan in step 7. The user decides the design with you in step 3; do not decide it alone.

**Order of authority:** the user's words, then this file and `specs/`, then the installed skills. When a skill asks for other file names, more documents, more approval rounds or a different library, follow this folder. The specs hold recommendations for step 3, not decisions already made. Decide small details yourself (names, folders, styling, libraries that are easy to replace).

If the user gave a time limit, run `date +%H:%M` now and keep the start time.

## 1. Classify the task

Pick only the rows the task needs. Core always applies.

| Applies when | Install | Read from this folder |
|---|---|---|
| Core: always | `claude plugin install agent-skills --marketplace addyosmani/agent-skills` | `CLAUDE.md` |
| Web interface | `claude plugin install frontend-design --marketplace anthropics/claude-plugins-official` | `specs/web.md` |
| Android app | `claude plugin install android-skills --marketplace rcosteira79/android-skills` | `specs/android.md` |
| You build an API or a server, or a web app stores data | nothing more | `specs/backend.md` |
| Firebase is named | `claude plugin install firebase --marketplace anthropics/claude-plugins-official` | `specs/backend.md` |
| It calls an outside service or an AI model | nothing more | `specs/services-and-ai.md` |
| Always, before planning the steps | nothing more | `specs/time-and-sessions.md` |
| The project already has code (fix, debug, extend) | nothing more | `specs/existing-code.md` and `skills/project-overview/SKILL.md` |

For existing code, its own stack and rules win over the defaults in `specs/`. Unless the user already knows the project, run the project overview skill after step 2, and plan the fix only when the user has picked a problem. If the user asked only for an overview, install nothing and stop when it is done.

If the task does not name a platform, wait for the answer in step 3 before you choose that row.

## 2. Check the computer

Check Git, internet access, and the tools for each platform the task could use (Node for web; Java, Android SDK, and an emulator or phone for Android). Put the result in one or two lines at the top of the message in step 3, with anything missing first, because setup can use up the available time.

If the task needs a key (an AI model, a map), check now whether one is set, without printing it. If it is not, say so in step 3 so the user can look for one. The work goes on with the fake version until a key arrives.

## 3. Agree on the design

Skip this step if the user asked only for an overview. For existing code, ask only about choices the project has not already made.

Read the specs for the likely rows first, so your recommendations fit them; if no platform is named, that is web. Then ask the user, in one message, to decide what matters in this task. Ask each of the first five separately, unless the task or the existing code already decides it:

- **Environment:** web, mobile, desktop or command line; where it runs, and what this computer has ready
- **Language and framework**
- **Database:** which kind, and the main tables with how they relate
- **Connections:** how the screen talks to the server (the main API calls), and whether anything must be live
- **Outside services and AI:** which one (a map counts too), whether a key exists, and what the user sees when it fails
- **Rules in the task that can be read in two ways,** with an example of each. Also who may do what, if the task has more than one kind of user

For each decision, use this form, and keep it short:

> **1. Database: where is the data kept?**
> a) SQLite, one file (recommended: one computer and nothing to set up; you lose many users writing at once)
> b) Postgres, for many users writing at once, but it needs a server
> Depends on: how many people use it at the same time.

Rules for this message:

- At most eight decisions, two or three real options each. Mark one as recommended, with the reason and what is lost by choosing it. Add "Depends on" only when it helps the user choose.
- If there is a time limit, start with the time used and left. The clock keeps running while the user decides.
- Leave out what the task already decides, and list it in one line: "Already decided by the task: ...".
- Use facts from this task and this computer, not general advice. Leave out options that cannot work here.
- End with: "Answer like `1a 2b 3a`, write `recommended` for all of them, or ask me about any of them."

Then stop and wait. Install nothing yet. If the user asks about an option, explain it in a few sentences with an example from this task, and wait again. If an answer makes the work much longer or clashes with another answer, say so once, then follow the user. For a decision the user left out, ask again in one line; do not fill it in silently.

## 4. Install

Run the install commands for the chosen rows, one after another. They install for this user account, so say so. For a plugin that is already installed, the command changes nothing. Install no plugin that is not listed here, and do not search for more skills.

If the `claude` command is missing or an install fails, clone the repository with `git clone --depth 1` into a temporary folder outside the project and read the skills there. If that fails too, say so and continue with this folder only.

## 5. Load what planning needs

Read the specs you chose, in full, if you have not yet. Where the user chose another language, database or service in step 3, their choice wins: use the general rules in the spec and skip the setup commands that do not fit.

New plugins load only after a restart, so do not wait for them. Read the files directly. Find the plugin folder with `claude plugin list --json` (field `installPath`; look only at the plugins you chose).

| For | File inside the plugin folder | Path in a clone, if different |
|---|---|---|
| Core | `skills/planning-and-task-breakdown/SKILL.md` | same |
| Android | `skills/android-dev/SKILL.md` | search the clone for `android-dev/SKILL.md` |

The list is short on purpose, because every extra file costs time and tokens:

- **Building screens:** `frontend-design` (web) or `compose` (Android).
- **Writing the call to Claude:** the built-in `claude-api` skill. It is long, so do not load it to plan; the plan says "current Claude model, confirmed in step N".
- **Near the end:** one read-only review by the `code-reviewer` agent from `agent-skills`. If it is not available, give a normal subagent the file `agents/code-reviewer.md` from the plugin folder.
- **Only after a first fix has failed:** `debugging-and-error-recovery`.

Read no other skill unless the user asks. `CLAUDE.md` and the specs cover tests, the API and the checks.

## 6. Set up the project

- New project: run `git init` if needed, and add a `.gitignore` that covers secrets and build output.
- Copy this folder's `CLAUDE.md` into the project root. If one exists, leave it and tell the user.
- Copy the specs you chose into `docs/specs/`, so they are still there after this session.
- Copy `templates/overview/` into `docs/overview/`. For a web project, also copy `templates/check.mjs` to `scripts/check.mjs`.
- Commit these files in a new project, so the first app commit is clean.
- In a repository that belongs to someone else, add none of these files to its commits.

## 7. Plan

If the task uses an outside service, call it once now and look at the real response before designing around it. If it needs a key and there is none, skip this and mark the response format as unconfirmed. If the task does not name a service, prefer one that needs no key.

Keep the plan under 700 words, not counting the decisions and their reasons. If the user gave a time limit, fit the plan to it, with a budget for each step and a total. Count the time already used and the user's review. Write a single file, `PLAN.md`, with:

1. Requirements, each with a check that proves it is done
2. The decisions from step 3, each with who chose it, and any assumption that is left. Ask a new question only if something came up after step 3
3. Stack, with a one-line reason for each choice and the alternative that was turned down
4. Data model, and the API if you build one
5. What happens when each outside service or AI model fails
6. Steps in order, each small enough to run and commit; the first is one thin path through the whole app. For each step list the files it owns and the steps it depends on, then mark which steps can run in parallel after the first, if any
7. What is left out

The user will explain this project to other people. In `PLAN.md` and in the `decisions` list of the overview page, write each decision from step 3 in plain words: what was chosen, why it fits this task, and what it was chosen over. Use the user's own reason when they gave one, and do not invent one for them.

Fill `docs/overview/data.js` from the plan, then open the page in the user's browser: `open docs/overview/index.html` on a Mac, `start` on Windows, `xdg-open` on Linux. It shows what will be built and refreshes itself, so open it only once. Give the full path in the plan summary and again in the final report.

Show the user a short summary: the tables, the API calls, the path of one request from the screen to the database and back, what happens when each service fails, and the total time if there is a limit. Add any open question. Then stop and wait for approval. Ask the user to answer every question and approve in one message, for example `1 no, 2 yes, go`. An answer to one question is not approval: ask for the rest before building. If you installed new plugins, say that restarting Claude Code now loads them, and give the prompt to continue with: `Read PLAN.md, CLAUDE.md and docs/specs/, then build step 1.`
