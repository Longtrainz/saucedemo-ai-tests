---
name: review-playwright-change
description: Review a Playwright test change against requirements and repository conventions, focusing on incorrect assertions, missing coverage, isolation, and regressions. Use when asked for a code review or independent assessment of a test implementation. Report findings without applying fixes.
---

# Review a Playwright change

Assess whether the change proves the requested behavior and can run reliably. Follow the repository's `AGENTS.md`. Work independently from the author's conclusions: use the actual diff, requirements, and relevant code as evidence.

## Review scope and sources

- Establish what is being reviewed: a working-tree change, supplied commit range, or pull request. For a working-tree review, inspect status, staged and unstaged diffs, and relevant untracked files. Separate task-related changes from unrelated existing work. Use the requested comparison base rather than assuming `main`.
- For a supplied Jira task, read the task and relevant linked Confluence requirements through the configured Atlassian MCP server. Discover available read tools; use product-specific Jira and Confluence operations rather than unified Rovo/Teamwork Graph search. User-provided requirements can also be a source; label snapshots and author summaries accurately.
- If a source or artifact is unavailable, state the resulting limit and review what is available. Do not invent missing criteria or claim that a source was inspected. Surface contradictions that affect the review.

## Assess the change

1. Read the changed tests and follow the relevant fixtures, hooks, page objects, components, data, and configuration. Check the actual calls instead of inferring behavior from method names.
2. Map acceptance criteria to assertions. Look for criteria that are untested or assertions that could pass while the required behavior is broken. Check initial state, transitions, and the final state where the requirement calls for them.
3. Assess isolation and repeatability: test-scoped state, dependence on other tests or the MCP browser, data assumptions, locator uniqueness, and assertions that may race the application.
4. Check for behavior regressions and affected consumers of shared code. Apply the actual repository conventions; distinguish a functional issue from a personal preference about helpers, naming, or formatting.
5. Assess the supplied validation evidence. A reported passing command is not a command you independently ran. Consider whether the chosen checks cover the changed behavior, and identify a focused additional check only when it resolves a concrete uncertainty.

Report only actionable problems supported by evidence or a clearly stated triggering condition. Explain the consequence for correctness, coverage, or reliability. Do not demand speculative abstractions or style-only rewrites, and do not invent findings to fill a quota. Passing tests do not by themselves prove adequate coverage.

## Inspection-only operation

- Do not edit files, update the Git index, commit, push, or change remote documents, comments, or issue status. Use shell commands only for inspection.
- Do not run tests, formatters, package installs, or browser actions as part of this review. Propose focused validation to the parent when runtime evidence is needed. Review existing logs or traces when relevant and available.
- Return findings to the requesting conversation; do not delegate further or turn the review into an implementation task.

These instructions define the reviewer's behavior. Actual sandbox and tool permissions are enforced by the client and may be inherited from the parent session.

## Report

Lead with findings, ordered by severity. For each finding include the file and line, the triggering condition, its concrete impact, and a minimal correction direction. Label uncertain findings and the evidence needed to resolve them.

Then briefly report acceptance-criteria coverage, sources actually inspected, and validation limits. If no actionable findings were found, say so explicitly while identifying any material review limits. A clean review is not proof of a runtime pass or authorization to merge.
