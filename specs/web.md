# Web defaults

Use these unless the task says otherwise.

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
npx -y create-next-app@latest app-new --yes --disable-git --skip-install
rm -f app-new/CLAUDE.md
cat app-new/.gitignore >> .gitignore && rm app-new/.gitignore
echo '!.env.example' >> .gitignore
mv app-new/* app-new/.[!.]* . 2>/dev/null; rmdir app-new
echo '@AGENTS.md' >> CLAUDE.md
npm install --no-audit --no-fund
```

`AGENTS.md` comes from Next.js and points to the docs for the installed version. Follow it instead of memory. Change the name in `package.json` from `app-new`.
