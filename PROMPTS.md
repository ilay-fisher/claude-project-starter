# Prompts for after the build

For the user to paste, one at a time, when the app works and is committed. Claude does not need this file to build.

## 1. Criticize

Use the app yourself for a few minutes first, and write down one problem you found.

```
Do not change any files. Start a fresh subagent and give it only the task text and the code, not your opinion of the work. Have it use the app as a real user would, then criticize it.

Report at most five weaknesses, worst first. For each: what goes wrong for the user, how you know (you ran it, or you read it in a file and line), and the smallest fix. Cover missed requirements, confusing screens, wrong results and weak design choices. Skip style details. If something is good enough, say so.
```

## 2. Improve

Change the number of minutes to what you have left. Choose one improvement, and keep the last fifth of your time free of new features.

```
Suggest three improvements to this app. For each: what the user gains, minutes to build, what could break, and how we would test it. Recommend one that fits in 10 minutes. Do not build until I choose.
```

## 3. Challenge me

Use this before you present the project.

```
Act as a senior engineer reviewing my project. Ask me five questions about this code, one at a time: design choices, failures, data, security, and what I would change. Wait for my answer, then tell me what was wrong or missing, with the file that shows it. Change no files.
```
