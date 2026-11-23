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

## Documentation languages

The main documentation is in English. [README.uk.md](README.uk.md) provides a Ukrainian translation.
Shared AI instructions are maintained in `AGENTS.md`; Claude Code imports them through `CLAUDE.md`.
