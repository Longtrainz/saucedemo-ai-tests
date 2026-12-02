# Project instructions

Learning project: SauceDemo UI tests with Playwright and TypeScript.
The goal is clear code that the author can explain and maintain.

This is the shared source of project instructions for AI tools.

## Working style

- Use the user's language for explanations. Write class, method, and test names in English.
- Make small changes focused on the current task. Explain them briefly in plain language.
- Keep the existing structure; add abstractions and dependencies only when needed.

## Code and tests

- Scenarios live in `tests/ui/saucedemo/`, pages in `src/pages/saucedemo/`, and components in `src/components/saucedemo/`.
- Import `test` and `expect` from `@fixtures`; use the existing page fixtures.
- Put shared actions and locators in page objects and components, and test data in `src/data/`.
- Prefer `getByTestId` (`data-test`), `getByRole`, and other stable locators.
- Await actions with `await` and check state with Playwright `expect`. Do not use `waitForTimeout`.
- Keep tests isolated. Use an empty `storageState` when testing the login form.
- Read settings from `src/config/env.ts`. Keep secrets, saved sessions, and reports out of Git.

## Validation

- `npm run check` — TypeScript and ESLint.
- `npx playwright test --list --reporter=list` — verify test discovery.
- Run the affected tests; run `npm test` after changes to shared configuration.
- Report the changes, checks actually performed, and any limits on what could be verified.

## AI skills

- Maintain shared skills in `.claude/skills/<skill-name>/SKILL.md`.
- Expose each skill to Codex through a relative directory symlink at `.agents/skills/<skill-name>` pointing to `../../.claude/skills/<skill-name>`. Edit the canonical file in `.claude/skills/` so both tools use the same instructions.

## Independent review

- When an independent Playwright code review is requested, use the `playwright-reviewer` agent. Pass the task or requirement source and the exact review scope; a child agent may not have the full conversation history.
- Its shared workflow is `.claude/skills/review-playwright-change/SKILL.md`. Native agent definitions live in `.claude/agents/playwright-reviewer.md` and `.codex/agents/playwright-reviewer.toml`.
- The reviewer inspects and reports; implementation and test execution remain separate tasks. Invoke it when review is requested rather than spawning it for every change.
