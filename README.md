# SauceDemo AI Tests

**English** | [Українська](README.uk.md)

A learning project for UI testing [SauceDemo](https://www.saucedemo.com) with Playwright and TypeScript.

The tests cover login, authentication errors, the product catalog, sorting, the cart, and checkout.
Shared instructions for AI tools live in [AGENTS.md](AGENTS.md). Claude Code imports them through [CLAUDE.md](CLAUDE.md).

## Getting started

Use Node.js 24 (the version is specified in `.nvmrc`).

```bash
npm ci
npx playwright install chromium
npm run check
npm test
```

| Command               | Purpose                                       |
| --------------------- | --------------------------------------------- |
| `npm test`            | Run all tests, including authentication setup |
| `npm run test:api`    | Run the separate Shop API and PostgreSQL test |
| `npm run test:smoke`  | Run core scenarios tagged `@smoke`            |
| `npm run test:headed` | Run tests with a visible browser window       |
| `npm run test:debug`  | Debug with Playwright Inspector               |
| `npm run ui-mode`     | Open Playwright UI Mode                       |
| `npm run report`      | Open the HTML report from the last run        |
| `npm run check`       | Run TypeScript and ESLint checks              |
| `npm run format`      | Format files with Prettier                    |

Run one file or select tests by title:

```bash
npx playwright test tests/ui/saucedemo/checkout.spec.ts
npx playwright test -g "sorts by"
```

For optional AI access to GitHub runs and reports, follow the [GitHub MCP setup](docs/setup/github-mcp.md).
It covers Codex and Claude Code, token permissions, and launching the client with the token environment variable.
For read-only access to the local Grafana monitoring stack, follow the [Grafana MCP setup](docs/setup/grafana-mcp.md).

## Project structure

| Path                          | Purpose                                      |
| ----------------------------- | -------------------------------------------- |
| `tests/ui/saucedemo/`         | Login, inventory, and checkout scenarios     |
| `tests/setup/auth.setup.ts`   | Log in before the tests and save the session |
| `tests/fixtures.ts`           | Page object fixtures                         |
| `src/pages/saucedemo/`        | Pages: locators, actions, and state checks   |
| `src/components/saucedemo/`   | Shared components: header and product card   |
| `src/data/`                   | Users, products, and customer data factory   |
| `src/config/env.ts`           | Environment settings validated with zod      |
| `src/utils/step.ts`           | The `@step` decorator for report steps       |
| `.github/workflows/tests.yml` | Checks and Chromium tests in GitHub Actions  |

The `setup` project logs in and saves the session to `.auth/saucedemo-user.json`.
The `saucedemo` project depends on `setup` and creates a separate browser context for each test.
Login form tests explicitly use an empty session.

Default settings allow tests to run without a `.env` file. To override them, copy
`.env.example` to `.env`. The default credentials are public SauceDemo demo credentials.
Sessions, `.env`, dependencies, and reports are excluded from Git through `.gitignore`.

In GitHub Actions, `npm ci` is followed by `npm run check`, Chromium installation, and the test run.
The HTML report is available as a workflow artifact.

## Shop API test

Start the local Shop API stack, set `SHOP_DB_PASSWORD` (and any other connection overrides from `.env.example`), then run `npm run test:api`. The test uses Playwright's request client and PostgreSQL; it needs no browser or SauceDemo session. It checks order creation, retrieval, prices, and stored rows against the neighboring Shop API `docs/openapi.yaml` and README examples. It deletes only the order it created and its items. The normal `npm test` and GitHub Actions UI run do not discover this separate API suite.

The separate `api-tests` GitHub Actions workflow runs on push or manual dispatch. It checks out a fixed Shop API commit into the runner's temporary directory, starts its Docker Compose stack, waits for `/health`, and runs the API test. The run's `shop-api-test-results` artifact contains the HTML report and container logs, including when the test fails. The workflow removes its containers and volume afterward.

## Test planning and documentation

The [test approach](docs/testing/test-approach.md) defines the QA workflow, scope, evidence rules, and Confluence structure.
Use the [feature test plan template](docs/testing/feature-test-plan-template.md) when a change needs more than a short checklist.
The [cart example](docs/testing/cart-last-item-test-plan.md) maps the existing KAN-4 criteria to actual assertions and distinguishes coverage from run results.
The [Confluence setup instructions](docs/testing/confluence-setup.md) include a publication prompt that preserves the existing feature page.
These documents are maintained in English.

## AI skills

Shared skills are maintained in `.claude/skills/` for Claude Code.
Codex discovers them through relative directory symlinks in `.agents/skills/`.
Both paths lead to the same files.

| Path                                                           | Purpose                                                              |
| -------------------------------------------------------------- | -------------------------------------------------------------------- |
| `.claude/skills/analyze-playwright-failure/SKILL.md`           | Canonical failure-analysis instructions                              |
| `.agents/skills/analyze-playwright-failure`                    | Codex symlink to the canonical skill directory                       |
| `.claude/skills/plan-feature-testing/SKILL.md`                 | Shared feature test-planning workflow                                |
| `.agents/skills/plan-feature-testing`                          | Codex symlink to the planning skill directory                        |
| `.claude/skills/implement-playwright-task/SKILL.md`            | Canonical task-to-test implementation workflow                       |
| `.agents/skills/implement-playwright-task`                     | Codex symlink to the implementation skill directory                  |
| `.claude/skills/review-playwright-change/SKILL.md`             | Shared independent-review workflow                                   |
| `.agents/skills/review-playwright-change`                      | Codex symlink to the review skill directory                          |
| `ORCHESTRATOR.md`                                              | Shared instructions for the main assistant coordinating the QA cycle |
| `.claude/skills/implement-and-review-playwright-task/SKILL.md` | Skill entry point for the shared coordinator instructions            |
| `.agents/skills/implement-and-review-playwright-task`          | Codex symlink to the coordination skill directory                    |

Edit skill content in `.claude/skills/`. Keep the symlinks in Git and use a checkout with symlink support.
The `CLAUDE.md` entry point imports the shared project rules from `AGENTS.md`.

To select the failure-analysis skill, use `/analyze-playwright-failure` in Claude Code or
`$analyze-playwright-failure` in Codex. Include the test name, error, and relevant artifact paths.

To implement tests from a Jira task and linked Confluence requirements, use `/implement-playwright-task`
in Claude Code or `$implement-playwright-task` in Codex, followed by the issue URL and desired scope.
The skill covers source retrieval, coverage analysis, implementation, and validation. Use an explicit
analysis-only request when you want a plan without edits or test runs.

To plan feature testing, use `/plan-feature-testing` in Claude Code or `$plan-feature-testing` in Codex,
with a requirement source or feature description. It inspects existing assertions and prepares a short QA plan.
By default the draft stays in chat. Request saving, Confluence publication, or Jira task creation when needed.

## Agents

| Agent                    | Work                                                                                     | Shared skill                |
| ------------------------ | ---------------------------------------------------------------------------------------- | --------------------------- |
| `qa-planner`             | Plan checks and coverage; save or publish documents and create Jira tasks when requested | `plan-feature-testing`      |
| `playwright-implementer` | Implement tests and run relevant checks                                                  | `implement-playwright-task` |
| `playwright-reviewer`    | Independently review code without edits or test runs                                     | `review-playwright-change`  |

Definitions are in `.claude/agents/<name>.md` for Claude Code and `.codex/agents/<name>.toml` for Codex.
Codex role names are explicitly registered in `.codex/config.toml` with `description` and `config_file`.
The new planning and implementation roles inherit the main conversation's model. Client permissions still apply.
After adding or changing Codex roles in VS Code, run `Developer: Reload Window` and open a new Codex chat.
Then ask the main assistant to delegate to the named agent and supply the task, sources, and scope.
The main assistant collects the result; invoking a skill directly does not start a separate agent.
Run work that changes shared files before its independent review.

## Coordinated QA workflow

Use `$implement-and-review-playwright-task` in Codex or `/implement-and-review-playwright-task` in Claude Code,
followed by an existing Jira task or agreed requirements. The main assistant follows [ORCHESTRATOR.md](ORCHESTRATOR.md),
coordinates the three agents sequentially, and returns one summary. This file is shared by both clients;
it does not register a fourth agent.

The workflow handles review corrections and skips duplicate implementation. Jira and Confluence stay unchanged
unless writes are requested. A full-cycle request can authorize plan publication, task creation, results updates,
and task completion together; permission does not need to be repeated at each stage. Analysis-only limits still apply.
Commits and pushes require a separate request.

When CI verification is requested, the coordinator uses GitHub MCP to check workflow `tests` for the exact
commit SHA and passes the run link and result to the planner. A run for older code does not validate new changes.
See [using CI evidence](docs/setup/github-mcp.md#using-ci-evidence-in-the-qa-workflow).

For an existing task, replace the issue URL:

```text
$implement-and-review-playwright-task
Implement and review https://your-site.atlassian.net/browse/PROJECT-123.
Read its linked requirements and run the relevant checks.
Do not change Jira or Confluence. Do not commit or push.
```

For a full cycle, supply the agreed requirements:

```text
$implement-and-review-playwright-task
Run the full QA cycle for these agreed learning-project requirements:
<paste the expected behavior, preconditions, and scope>

You may publish the plan under the appropriate feature area in SAUCE,
create or reuse a task in KAN, implement and validate the tests,
obtain independent review, and update Confluence with the results.
You may move the task to Done when its Definition of done is met.
Search for duplicates first. Do not commit or push.
```

In Claude Code, replace `$implement-and-review-playwright-task` with `/implement-and-review-playwright-task`.
Both clients need the configured agents and access to the required MCP servers.

## Independent reviewer

The `playwright-reviewer` agent compares a test change with requirements and reports actionable
correctness, coverage, and reliability findings. It does not edit files, run tests, or update Jira/Confluence.
The shared workflow is the `review-playwright-change` skill; the native agent files contain client-specific setup.

| Client      | Agent definition                         |
| ----------- | ---------------------------------------- |
| Claude Code | `.claude/agents/playwright-reviewer.md`  |
| Codex       | `.codex/agents/playwright-reviewer.toml` |

In a fresh session, explicitly ask the assistant to delegate a review to `playwright-reviewer`, supplying
the Jira task or other requirement source and the review scope (such as the current diff in one test file).
Ask it to wait for the result and return findings without applying fixes. If delegation is unavailable,
it should report that instead of presenting its own review as a subagent's result.

In Codex the agent inherits the parent's permissions and MCP servers; its inspection-only instructions
are not a separate sandbox. In Claude Code its tool list includes file inspection, Bash, and named Atlassian
read tools; Bash is limited to inspection by instructions. Both inherit the parent model.
The review skill can also be invoked directly with `/review-playwright-change` in Claude Code or
`$review-playwright-change` in Codex; that alone does not create an independent subagent.

## Playwright MCP

Playwright MCP gives an AI assistant browser tools for exploring the application. It is separate from
the test runner and does not automatically load `playwright.config.ts`, fixtures, or saved test sessions.

Use Node.js 24, `npx` on your PATH, and an installed Google Chrome browser.
Both clients run `@playwright/mcp@0.0.86` through `npx`; the first start downloads the package.

| Client      | Project configuration | Activation                                                                                                       |
| ----------- | --------------------- | ---------------------------------------------------------------------------------------------------------------- |
| Codex       | `.codex/config.toml`  | Open this repository as a trusted project in VS Code, reload the window, and start a new Codex chat.             |
| Claude Code | `.mcp.json`           | Open Claude Code in the project, approve the project MCP server when prompted, and check its status with `/mcp`. |

The server opens a visible Chrome window with an isolated browser profile and uses `data-test` for
test IDs. Browser state is discarded when the MCP browser is closed. Automatically named output files
go to `.playwright-mcp/`, which is excluded from Git.

For a first exercise, ask the assistant to use Playwright MCP to open SauceDemo, log in with the public
demo credentials from `src/data/saucedemo.ts`, and identify the cart link's actual DOM attributes.
Ask it to report the browser tools used and its observations without modifying project files or running tests.
If browser tools are unavailable, have it report the connection error instead of substituting a shell script.

## Atlassian MCP

Both MCP configurations also include the official remote Atlassian server at
`https://mcp.atlassian.com/v2/mcp`. It connects over HTTP and uses browser-based OAuth;
there is no local server package or API token in the repository.

- In Codex, ask the agent to run `codex mcp login atlassian` from the project directory and show
  the authorization link. If `codex` is not on PATH, it can use the CLI bundled with the installed
  Codex extension. Complete the sign-in in your browser. You can also run the command yourself.
- In Claude Code, open `/mcp`, select `atlassian`, and authenticate.
- Sign in with the account that owns the learning site and select `vlbukach.atlassian.net`
  if prompted. Each client requires its own authorization.

The learning resources are Jira project `KAN` (SauceDemo AI Tests) and Confluence space `SAUCE`
(SauceDemo). First ask the assistant to verify read access to both through MCP and report their
names and keys without creating or updating anything. Use product-specific Jira and Confluence
tools; unified Rovo/Teamwork Graph search is outside this exercise and can consume Rovo credits.

After access is verified, ask the assistant to create the agreed requirements page and linked Jira
task. Check for existing content first to avoid duplicates, and return links to the created resources.

## GitHub MCP

Both client configurations include the official hosted GitHub MCP server with `repos,actions` tools.
The token keeps repository contents read-only and grants Actions read/write access for explicitly requested workflow runs.
Supply the token through `GITHUB_MCP_TOKEN`; the configuration files contain only its variable reference.
See [GitHub MCP setup](docs/setup/github-mcp.md) for the macOS launch commands and a read-access check.
GitHub Actions runs the tests independently of MCP.

## Documentation languages

The main documentation is in English. [README.uk.md](README.uk.md) provides a Ukrainian translation.
Shared AI instructions are maintained in `AGENTS.md`; Claude Code imports them through `CLAUDE.md`.
