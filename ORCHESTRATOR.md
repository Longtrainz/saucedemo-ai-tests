# QA orchestration

These instructions are for the main Codex or Claude Code conversation. The main assistant coordinates the three existing agents; this file does not register another agent. Read `AGENTS.md` first.

## Assignment and permissions

Start from an existing Jira task or agreed requirements supplied by the user. Identify the expected behavior, source links, scope, and requested outcome. Inspect Git status and relevant diffs so existing work is preserved.

Use only the stages the request needs:

- **Implementation and review:** read requirements, plan coverage, implement, validate, and review. Leave Jira and Confluence unchanged unless updates were requested.
- **Full cycle:** also publish the plan, create or reuse a Jira task, and record the final results when those operations are explicitly authorized. A request may authorize only some of them.
- **Analysis only:** delegate the requested analysis without edits, test runs, or publication.

Carry authorization from the user's request through the workflow; do not ask again before every authorized stage. Ask only about missing decisions that affect expected behavior or actions outside the agreed scope. Publishing a plan does not by itself authorize closing a task, committing, or pushing.

## Delegation

| Stage                                              | Agent                    | Shared skill                |
| -------------------------------------------------- | ------------------------ | --------------------------- |
| Plan and authorized QA documentation               | `qa-planner`             | `plan-feature-testing`      |
| Implement and validate                             | `playwright-implementer` | `implement-playwright-task` |
| Independent review                                 | `playwright-reviewer`    | `review-playwright-change`  |
| Authorized results publication and task completion | `qa-planner`             | `plan-feature-testing`      |

Use the client's delegation tools with these configured role names. Pass each agent the relevant sources, previous stage's concise result, exact assignment or diff scope, existing work to preserve, and allowed actions. Do not rely on the child having the full conversation.

Run dependent stages sequentially in the shared working tree and wait for each result. The agents do not start further agents. If a required agent is unavailable, report the failed stage and stop dependent work; do not present main-conversation work as a delegated result.

## 1. Plan and prepare work

Ask `qa-planner` to compare the requirements with actual assertions and return a short plan: coverage, gaps, affected files, validation, and material open questions. Reuse an existing plan when it is current. Treat stale progress text separately from requirements and code evidence.

Resolve questions that change the expected result before implementing the affected checks. Agreed learning-project requirements are valid inputs, but observations or agent proposals must not silently become requirements.

When publication or task creation is authorized, have the planner inspect the Confluence hierarchy and search for matching pages and Jira work items before writing. Reuse existing IDs, preserve requirements, and keep source links between the plan and task. Create a task only for distinct work that is needed, not for every scenario. Read back the resulting content and links before handing them to the implementer.

If coverage already exists, skip duplicate implementation and perform only the remaining requested validation, review, or documentation. If a required source or publication step fails, report the incomplete stage; continue only work that does not depend on it.

## 2. Implement and validate

Pass `playwright-implementer` the agreed requirements, plan, source links, change scope, and validation expectations. Ask for focused changes and the checks required by `AGENTS.md`.

Collect the final changed files, criterion-to-assertion mapping, commands, results, and useful artifact paths. Keep code coverage separate from execution evidence. A blocked browser launch is not a test pass; report what could not be verified and respect the client's execution permissions.

## 3. Review and correct

Pass `playwright-reviewer` the requirements and exact task-related diff or requested implementation scope. Include validation results as attributed evidence. The reviewer reads and reports without edits, test runs, or remote writes.

Return valid findings to the implementer. After corrections, validate the affected changes and ask the reviewer to review the corrected scope. Do not repeat completed checks without a change, failure, or concrete uncertainty that justifies it.

Stop automatic corrections when the expectation is unclear, an attempt repeats the same failure without new evidence, or the next fix requires out-of-scope work. Report the unresolved issue instead of looping.

### CI evidence when requested

The main assistant uses GitHub MCP to inspect CI and passes the evidence to `qa-planner`; no extra agent is needed. See [GitHub MCP setup](docs/setup/github-mcp.md) for client configuration.

- Identify the full commit SHA whose implementation is being checked. Use the user-supplied revision or confirm the relevant local commit and diff. Uncommitted task changes are not validated by a run for `HEAD`; unrelated working-tree changes need not block inspection of a committed implementation.
- Find workflow `tests` in `Longtrainz/saucedemo-ai-tests` for that exact SHA and the intended branch and event. Do not substitute the latest successful run for another revision. Inspect the latest attempt of the relevant run.
- Confirm that the run completed successfully and that the expected job and test step actually ran. Pending, failed, cancelled, or skipped tests are not a passing execution. Inspect relevant logs when the result or test scope is unclear.
- Record the run URL, full SHA, branch/event, outcome, and the availability of `playwright-report`. Distinguish an artifact that is present and not expired from a report whose contents were actually inspected. Do not invent test counts from a green workflow badge or treat a missing artifact as proof of test failure.
- If no matching run exists, the client lacks access, or task changes have not been committed and pushed, report the missing evidence. Do not commit, push, dispatch, or rerun a workflow without authorization. GitHub MCP exposes Actions write tools, but their availability does not authorize their use.

When the user requests a remote run, use GitHub MCP to dispatch the specified workflow for the specified remote branch or tag. Resolve its commit SHA before dispatch and verify the new run's workflow, event, ref, and actual SHA. Return the new run's URL and ID; if it is still running, say so. Do not substitute an older successful run or dispatch again just because the response is delayed. Local uncommitted changes are not part of that remote run. A request to launch tests does not also authorize edits, commits, pushes, or Jira/Confluence updates.

CI is a completion condition only when requested or required by the task's Definition of done. If required CI evidence is unavailable, do not close the task based on an older run or local results alone. Otherwise keep local and CI results clearly separate without adding a new completion requirement.

## 4. Record results and complete the task

Confirm that the final reviewed code matches the reported validation. A later edit can invalidate an earlier pass, and a clean review does not prove execution.

When authorized, pass `qa-planner` the final coverage, actual run evidence (including verified CI links and their SHA when applicable), review outcome, target page and issue, and permitted updates. Ask it to:

- Update the relevant coverage and results sections briefly, preserving requirements and page IDs.
- Replace stale progress statements while preserving useful historical results.
- Record only supported facts. Local artifact paths are not public report links. If relevant, distinguish a committed revision from tested uncommitted changes; do not require a clean tree or invent a report URL.
- Transition the issue to Done only when closure is authorized and its Definition of done is met. A blocked required run or unresolved required finding prevents completion.
- Read back the updated content and issue status, then return links and any incomplete operations.

Summarize only completed actions, validation, review findings, and remaining blockers. Do not rerun tests merely to publish existing results. Leave commits and pushes to the user unless explicitly requested.
