# SauceDemo — Test approach

## Purpose and scope

Practice the QA workflow from agreed requirements to test results: plan checks, add useful automation, review changes, and record remaining gaps.

The current suite covers login, inventory and sorting, cart operations, and checkout in Playwright's Chromium browser. SauceDemo is an external demo application; we maintain its tests, not its application code or deployment. Our agreed scenarios are learning-project requirements, not an official Sauce Labs specification.

The separate Shop API suite checks one order through HTTP, zod response validation, and PostgreSQL. Its requirements come from the neighboring Shop API OpenAPI contract and README. Performance, security, mobile, and comprehensive accessibility tests remain outside the current scope.

## Workflow

| Step       | Result                                                                                                   |
| ---------- | -------------------------------------------------------------------------------------------------------- |
| Understand | Read requirements, designs if available, and existing tests. Record missing or conflicting expectations. |
| Plan       | Select scenarios, data, risks, and regression checks. Reuse existing coverage where it fits.             |
| Agree      | Resolve questions that affect expected behavior before implementing those checks.                        |
| Implement  | Add focused tests using the existing fixtures, pages, and components.                                    |
| Verify     | Run the required checks and affected tests. Investigate failures.                                        |
| Review     | When requested, use the independent reviewer to assess the change against requirements.                  |
| Complete   | Link code and results, resolve findings, and record remaining gaps.                                      |

A short checklist is enough for a small change. Use the [feature test plan template](feature-test-plan-template.md) for changes with several states, risks, or dependencies. A test plan describes what to check; an implementation plan describes how to change the code.

## Sources and documentation

- Keep feature requirements, scenarios, and coverage together in Confluence. Link them from the Jira work item.
- Maintain this shared approach and the reusable template in the repository.
- Link tests, commits or PRs, defects, and run reports where they support the feature's status.
- Use Figma when a design is supplied. Clarify business rules and missing states separately.

Browser observations show what the application does. Agreed requirements define what it should do. Confirm a conflicting expectation before treating it as a product defect.

Create a Jira item for a distinct piece of work, rather than for every criterion. Use separate automation or defect tasks when they help organize the work.

## Scenarios and coverage

Choose checks for meaningful user rules, risks, boundaries, transitions, or previous defects. Automate repeatable checks with stable expectations. Use exploratory testing to investigate behavior and find additional risks.

Give criteria and scenarios stable identifiers, such as `AC-01` and `TC-01`. One test may cover several related criteria. Keep existing criterion numbers when extending a page.

| Record    | What it shows                                                                                                 |
| --------- | ------------------------------------------------------------------------------------------------------------- |
| Coverage  | Which criterion is checked by which scenario and assertion; any partial or missing coverage                   |
| Execution | Whether a specific check passed, failed, was blocked, or was not run; the revision, environment, and evidence |

Keep coverage and execution separate. Mapping eight criteria does not establish full coverage of the cart, and a clean code review does not establish a runtime pass. Record the source of reported results and reassess them after relevant changes.

## Environment and validation

Use Node.js 24 from `.nvmrc`. Tests target `SAUCEDEMO_URL`, which defaults to the public demo. Settings and data are in `src/config/env.ts` and `src/data/`.

`npm run test:api` uses `playwright.api.config.ts`, `SHOP_API_URL`, and `SHOP_DB_*` settings. Run it against a started Shop API stack with `SHOP_DB_PASSWORD` set. Its order is removed after the test; the regular UI run does not include API tests.

Each test has its own browser context. The setup project saves authentication; login-form tests start with an empty session. Cart tests establish their own contents. Playwright MCP browser state is separate from runner state.

For test-code changes, follow `AGENTS.md`:

- Run `npm run check`, test discovery, and affected tests.
- Check other consumers when shared code changes; run `npm test` for shared configuration changes.
- Preserve useful failure artifacts before rerunning a test that may overwrite them.

For documentation changes, check formatting, links, and source consistency. GitHub Actions currently runs on push or manual dispatch and retains its HTML report for 14 days.

## Completion

The selected scope is ready when its expected outcomes, setup, and sources are clear. Mark checks affected by unresolved questions as blocked.

The task is complete when agreed criteria have coverage, required checks have recorded results, relevant review findings are resolved, and remaining limitations are stated. Keep a short summary on the feature page and detailed output in run reports.

## Confluence structure

| Section         | Contents                                                          |
| --------------- | ----------------------------------------------------------------- |
| Test approach   | Shared QA workflow and scope                                      |
| Features        | Functional areas, starting with Cart                              |
| Features → Cart | Requirements, scenarios, coverage, and results for cart behaviors |
| Templates       | Reusable feature test plan template                               |

Add other functional areas when there is documentation to organize. Keep a feature's content on one page until its size warrants splitting.
