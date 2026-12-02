---
name: plan-feature-testing
description: Prepare a QA test plan from feature requirements and existing Playwright coverage. Use when asked to design scenarios, assess risks, identify coverage gaps, or plan feature testing. Implementation plans and failure diagnosis belong to their own workflows.
---

# Plan feature testing

Read `AGENTS.md`, `docs/testing/test-approach.md`, and `docs/testing/feature-test-plan-template.md`. Prepare a short plan appropriate to the change. Explain it in the user's language; write project documents in English unless requested otherwise.

## Understand the scope

- Use the supplied feature description, Jira task, Confluence requirements, and designs if available. Read linked requirements through the configured Atlassian MCP server, using product-specific Jira and Confluence tools. Discover tools as needed rather than assuming a client-specific prefix.
- Record expected behavior, preconditions, data, and exclusions. Keep agreed requirements separate from observations and proposed learning requirements. Current application behavior alone is not an expected result.
- If sources conflict or are unavailable, identify the affected checks and the question to resolve. Continue planning the clear parts; do not invent an answer or claim a source was read.

## Inspect existing coverage

- Check Git status and relevant staged, unstaged, and untracked changes. Read the affected tests and the fixtures, page objects, components, data, and settings needed to understand their assertions.
- Map each criterion to actual assertions, not just test titles. Identify covered, partially covered, and missing behavior before proposing changes.
- Reuse or extend existing scenarios where appropriate. One coherent test may cover several criteria. Preserve existing criterion and scenario identifiers.

## Draft the plan

Use the template selectively. Include the scope and setup, relevant risks or open questions, scenarios with expected results, existing coverage and gaps, and proposed validation.

Choose automated, manual, or exploratory checks for a stated reason. Consider boundaries and affected regression where relevant; do not invent extra requirements or a fixed quota of risks or tests. Mark proposed new requirements as needing agreement before implementation.

Keep coverage and execution status separate. Existing code can demonstrate coverage; a run result needs execution evidence. Propose validation commands from the repository and record any supplied historical results accurately. Planning alone does not run tests, change test code, or perform browser exploration. Follow explicit instructions if exploration is also requested.

Return the draft in chat by default. Save it when requested, using the supplied path or a suitable feature-specific path under `docs/testing/`; preserve existing work. For an analysis-only request, do not write files. Follow the documentation style in `AGENTS.md`; keep publication logs and temporary Git state out of the plan.

## Publish or create work items when requested

- Read the current page hierarchy and search for an existing feature page or matching Jira item before creating one. Follow the functional-area structure in `docs/testing/test-approach.md`.
- Publish or update only the requested documents and work items. Reuse existing page IDs, criteria, and links; use the current version and the available tool's editing guidance. Create tasks for distinct work, not automatically for every scenario.
- Keep a feature's requirements, plan, and coverage together where practical. An unresolved expectation remains an open question, not a confirmed defect.
- Read back remote changes and return their links. If a capability is unavailable, report the incomplete operation and retain the useful draft instead of copying or overwriting existing content as a workaround.

Reading or drafting does not itself authorize publication, Jira status changes, commits, or pushes. Use the scope already authorized by the user.

## Report

Return the plan or its link, the main coverage gaps and open questions, and the next useful action. Briefly state what was inspected and what was actually saved or published. State material limits once near the affected result.
