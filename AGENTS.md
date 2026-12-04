# Project instructions

Learning project: SauceDemo UI tests with Playwright and TypeScript.
The goal is clear code that the author can explain and maintain.

This is the shared source of project instructions for AI tools.

## Working style

- Use the user's language for explanations. Write class, method, and test names in English.
- Make small changes focused on the current task. Explain them briefly in plain language.
- Keep the existing structure; add abstractions and dependencies only when needed.

## Writing documentation

- Write for the reader: plain English, short paragraphs, concrete wording, and only sections useful for the task. Templates may include brief instructions for filling them in.
- Keep AI instructions, tool permissions, publication logs, and temporary Git state in internal instructions or the local publication record, not in published QA pages. Published pages should describe the feature or testing process.
- Include source links and limitations when they affect a decision or test result. State each limitation once near the relevant information; preserve important facts when shortening text.
- Before publishing, remove draft-processing notes and repeated caveats. Never replace a missing source or run result with an invented one.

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

## Test planning and documentation

- Read `docs/testing/test-approach.md` when planning coverage or updating QA documentation. Use `docs/testing/feature-test-plan-template.md` when a feature needs a plan.
- Use `plan-feature-testing` for QA scenarios, risks, and coverage planning. Use `implement-playwright-task` for test-code changes and their implementation steps.
- Distinguish agreed learning-project requirements from browser observations, proposed checks, and actual execution evidence. Keep coverage and run status separate.
- Keep Confluence feature documents grouped by functional area. Preserve existing page IDs and requirements when organizing pages; follow `docs/testing/confluence-setup.md` for the initial structure.
- For documentation-only changes, validate formatting, local links, and source consistency; test-runner checks are needed only if code changes or a documented behavior needs investigation.

## AI skills

- Maintain shared skills in `.claude/skills/<skill-name>/SKILL.md`.
- Expose each skill to Codex through a relative directory symlink at `.agents/skills/<skill-name>` pointing to `../../.claude/skills/<skill-name>`. Edit the canonical file in `.claude/skills/` so both tools use the same instructions.

## Delegating work

- When delegating QA planning, use `qa-planner` with `plan-feature-testing`. For test implementation, use `playwright-implementer` with `implement-playwright-task`. Use `playwright-reviewer` for independent code review.
- When asked to coordinate implementation and independent review or a full QA cycle, use `implement-and-review-playwright-task` in the main conversation and follow `ORCHESTRATOR.md`. It assigns work to these agents and includes Jira/Confluence writes only when authorized by the user.
- Agent definitions live in `.claude/agents/<name>.md` and `.codex/agents/<name>.toml`. Skills hold the shared workflows; agent files define the role and its scope.
- Register Codex role names and instruction files explicitly in `.codex/config.toml` under `[agents.<name>]` using `description` and `config_file`. Keep the referenced TOML files as instruction configs for the installed client.
- Pass the task, source links, relevant plan, exact file or diff scope, and any authorized writes. Include analysis-only restrictions and existing work that must be preserved. Return unresolved decisions to the main conversation.
- Run implementation and review sequentially in the shared working tree. The main assistant coordinates; these agents do not start further agents. If delegation is unavailable, report it instead of presenting main-thread work as a subagent result.

## Independent review

- When an independent Playwright code review is requested, use the `playwright-reviewer` agent. Pass the task or requirement source and the exact review scope; a child agent may not have the full conversation history.
- Its shared workflow is `.claude/skills/review-playwright-change/SKILL.md`. Native agent definitions live in `.claude/agents/playwright-reviewer.md` and `.codex/agents/playwright-reviewer.toml`.
- The reviewer inspects and reports; implementation and test execution remain separate tasks. Invoke it when review is requested rather than spawning it for every change.
