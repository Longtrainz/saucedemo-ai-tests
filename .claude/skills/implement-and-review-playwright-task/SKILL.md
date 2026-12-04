---
name: implement-and-review-playwright-task
description: Coordinate QA planning, Playwright implementation, validation, and independent review using the project's agents. Use when asked to orchestrate a test task or full QA cycle, including explicitly requested Confluence and Jira updates.
---

# Implement and review a Playwright task

Read `AGENTS.md` and [the shared coordinator instructions](../../../ORCHESTRATOR.md), then follow the stages needed for the request.

Act in the main conversation and delegate sequentially to `qa-planner`, `playwright-implementer`, and `playwright-reviewer`. Their own skills describe the specialist work. Do not start another orchestrator agent.

Start from an existing Jira task or supplied agreed requirements. By default, coordinate planning, code changes, validation, and independent review without changing Jira or Confluence. If the user explicitly requests a full cycle with publication and task updates, include those authorized stages through `qa-planner` without asking for permission again at each step.

Preserve analysis-only limits and existing work. If delegation is unavailable, report the failed stage rather than claiming a separate agent completed it. Return one short summary of changes, actual validation, review, authorized remote updates, and any blockers. Do not commit or push unless requested.
