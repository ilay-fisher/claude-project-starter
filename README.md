# Project starter for Claude Code

Give Claude a task and this folder. It chooses the skills and specs that fit the task, installs them, and plans the system before writing code.

## Use

Open Claude Code in an empty folder, or in a repository you want to fix, and paste:

```
Clone https://github.com/ilay-fisher/claude-project-starter into a temporary folder, read START.md there and follow it for this task:

<paste the task here>

Time limit: 60 minutes, including planning and my own review.
```

First it asks you to choose the main design decisions: environment, language, database, connections, services and unclear rules, each with options and a recommendation. Answer in one line, such as `1a 2b 3a`, or ask about any of them. Then it stops again with a plan for you to approve.

For a project you do not know, open Claude Code inside it and paste:

```
Clone https://github.com/ilay-fisher/claude-project-starter into a temporary folder and follow skills/project-overview/SKILL.md there for this project.

I want to understand: <the question, or "the whole system">
Time limit: 10 minutes. Write only OVERVIEW.md, and change no other file.
```

To have the overview skill in every project on a computer, copy the folder `skills/project-overview` into `~/.claude/skills/`.

When the app works, [PROMPTS.md](PROMPTS.md) has three prompts to paste: criticize it, improve it, and test how well you can explain it.

## What is inside

- `PROMPTS.md`: prompts for after the build
- `templates/`: a fast local check for web projects, and an overview page that shows the design and progress
- `START.md`: the steps Claude follows, and which skills fit which task
- `CLAUDE.md`: working rules copied into the new project
- `skills/project-overview/`: explains an unfamiliar project and its pipelines, then maps problems worth noticing
- `specs/`: default choices for web, Android, backend, services with AI, and working in existing code

The skills are not stored here. They are installed from their own public repositories: `addyosmani/agent-skills`, `anthropics/claude-plugins-official` and `rcosteira79/android-skills`.
