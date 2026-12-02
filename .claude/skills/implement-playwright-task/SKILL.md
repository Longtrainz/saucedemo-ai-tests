---
name: implement-playwright-task
description: Write or extend automated Playwright UI tests from a Jira task and linked Confluence acceptance criteria. Use when asked to implement test coverage for a task, or plan that implementation. Not for manual task verification or failure diagnosis alone.
---

# Implement a Playwright task

Turn agreed requirements into a focused, verified test change. Follow the repository's `AGENTS.md` and the user's requested scope. For analysis-only requests, return findings and a plan without editing files or running tests. When implementation is requested, proceed with the local changes and relevant checks.

## Read the requirements

- Resolve the supplied issue key or URL and read the actual Jira task and relevant linked Confluence pages through the configured Atlassian MCP server. Discover available tools instead of assuming a client-specific tool prefix. Use product-specific Jira and Confluence operations; unified Rovo/Teamwork Graph search is outside this project's workflow.
- Record source links and extract preconditions, test data, acceptance criteria, and expected outcomes. User-provided requirements can also be a source; distinguish them from content retrieved through MCP and from earlier snapshots.
- If retrieval fails, report what is unavailable and which criteria are blocked. Continue useful independent investigation, but do not invent missing requirements or claim to have read a source. Ask for missing information only when it affects the implementation and cannot be resolved from available sources.
- Surface contradictions between sources. Use explicit user clarification to resolve them; current application behavior alone does not establish the correct expectation.

## Inspect and implement

1. Check Git status, staged and unstaged diffs, and relevant untracked files so the change preserves existing work. Read the affected tests, requested fixtures, hooks, page objects, components, test data, and applicable configuration.
2. Map acceptance criteria to existing assertions before adding coverage. Identify what is already covered, what needs extending, and what needs a new test. One coherent scenario may cover several criteria; independent scenarios should remain independently runnable tests.
3. Reuse the project's fixtures, page objects, components, and data factories. Add only the helpers needed for the task and keep the change within its scope.
4. Use Playwright MCP when live evidence is needed to resolve locators or understand a flow. Record the relevant DOM or observed behavior. If it conflicts with an acceptance criterion, report the discrepancy rather than changing the expectation to obtain a passing test. If the user requires MCP and its tools are unavailable, report that limit instead of silently replacing it with a shell-based browser script.
5. Make the automated test establish its own preconditions using the repository's fixtures and permitted setup. Do not rely on the login, cart contents, or other state of the MCP browser session.

Reading a task authorizes no remote edits by itself. Create or update Jira/Confluence content, change issue status, commit, or push only when included in the user's authorized scope.

## Validate

- Run the repository's required static checks, test discovery, and affected tests. If shared code changes, inspect its consumers and select proportionate additional coverage. Follow any full-suite requirement in `AGENTS.md`.
- Preserve relevant failure artifacts before a run that could overwrite them. Investigate failures and correct problems introduced by the change within the authorized scope. Distinguish setup or environment failures from failures in the test or application; report blocked checks without claiming a runtime pass.

## Report

Keep the result concise and include:

- **Sources:** the Jira task, requirement pages, and any live observations actually used.
- **Coverage:** how acceptance criteria map to existing or changed tests and assertions; identify anything uncovered or blocked.
- **Changes:** affected files, the focused diff, and the reason for any new helper; for analysis-only requests, describe proposed changes instead.
- **Validation:** commands actually run, their results, and remaining uncertainty.
