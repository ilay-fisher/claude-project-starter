# Web defaults

Recommend these when agreeing on the design, unless the task points elsewhere. The user's choice wins.

- TypeScript and Next.js (App Router), one project for screen and API.
- Tailwind for styling. Vitest for logic tests. One browser check of the main flow, with `@playwright/test` as a dev dependency.
- An operator or admin tool needs a clear, quiet layout first. Use the `frontend-design` skill for type, spacing and colour, not for a marketing page.
- Every screen that loads data has loading, empty and error states.
- Forms: validate on the server with Zod, and show the error beside the field.
- Works at phone width, and by keyboard. Labels on all inputs.
- For Hebrew text, set `lang="he"` and `dir="rtl"`.

## Creating the Next.js project

`create-next-app` refuses a folder that already holds `CLAUDE.md` or `PLAN.md`. Create the app in a subfolder, then move it up. Run this from the project root (on Windows without Bash, do the same steps with the commands you have):

```bash
npx -y create-next-app@latest app-new --yes --disable-git --skip-install &&
rm -f app-new/CLAUDE.md &&
cat app-new/.gitignore >> .gitignore && rm app-new/.gitignore &&
echo '!.env.example' >> .gitignore &&
cp -R app-new/. . && rm -r app-new &&
echo '@AGENTS.md' >> CLAUDE.md &&
npm install --no-audit --no-fund &&
npm install -D vitest @types/node@24 --no-audit --no-fund &&
npm pkg set name=my-app scripts.check="node scripts/check.mjs" scripts.check:full="node scripts/check.mjs --full"
```

Keep the `&&` chain, so a failed step stops the rest. Never run `npm install` in a folder without its own `package.json`: npm then uses the nearest parent folder that has one, which can be the user's home folder.

`AGENTS.md` comes from Next.js and points to the docs for the installed version. Follow it instead of memory. `@types/node` is raised because the version Next.js pins makes the Vitest install fail. The two check scripts need `scripts/check.mjs`, copied in step 6 of `START.md`.

## Checks

- `npm run check`: types and tests, a few seconds. Run it after every step and before every commit.
- `npm run check:full`: tests, lint and a production build. Run it after joining parallel work and at the end.
- Everything runs on this computer. Add a CI service only if the user asks.
- Test what would hurt: the core rules, input checks, and one failure of each outside service. Do not test styling or simple pass-through code.
- Keep the quick check under 15 seconds. If it grows, find the slow test first; no test calls a real service or waits for real time.
- Near the end, go through the main flow once in a real browser, and save one screenshot to `docs/overview/`.
