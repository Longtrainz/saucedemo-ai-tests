---
name: implement-and-review-playwright-task
description: Coordinate QA planning, Playwright implementation, validation, and independent review for an existing task using the project's separate agents. Use when asked to orchestrate implementation and review together.
---

# Implement and review a Playwright task

Act as the coordinator in the main conversation. Read `AGENTS.md`. Delegate to the existing project agents, which load their own skills; do not duplicate their workflows here or start a separate orchestrator agent.

## Establish the assignment

- Identify the Jira task or supplied agreed requirements, requested outcome, file or change scope, and any analysis-only restriction. Check Git status and relevant diffs to preserve existing work and distinguish task changes from unrelated changes.
- Pass each agent the source links, relevant prior output, precise assignment, and allowed actions. A child may not have the full conversation. Keep existing user authorization, but do not infer permission to publish, change issue status, commit, or push from a request to implement and review.
- Use the client's delegation tools with the configured agent names. Wait for each result before starting dependent work. If an agent is unavailable, report the failed stage instead of silently replacing its work with your own or claiming delegation succeeded.

## Plan — `qa-planner`

Ask for a short analysis of the actual requirements, existing assertion coverage, gaps, affected files, and material open questions. This stage is read-only unless the user requested document work. Treat stale task-progress text separately from requirements and current implementation evidence.

Resolve questions that change expected behavior before implementing the affected checks. Continue clear, authorized work where possible. If everything is already implemented, do not create duplicate tests; identify any remaining validation or review the user requested.

## Implement and validate — `playwright-implementer`

Pass the agreed scope, the planner's coverage analysis, source links, and existing work to preserve. Ask the implementer to make the needed test changes and perform validation required by `AGENTS.md`. Collect changed files, criterion-to-assertion mappings, commands, results, and artifact paths.

For an analysis-only request, ask for an implementation proposal without edits or test runs. Skip stages the user's narrower request does not need. Do not turn an analysis into a full implementation merely because this skill was selected.

## Review — `playwright-reviewer`

After implementation and checks finish, pass the requirement sources and exact review scope: the task-related diff, a supplied commit range, or existing implementation files if that is what the user requested. Give relevant validation facts as attributed evidence, not as proof the code is correct. Ask for an independent review without edits, test runs, or remote writes.

Assess actionable findings against the requirements. Return valid corrections to the implementer, then have the changed behavior checked and the corrected scope reviewed again. Keep this work sequential in the shared tree. Do not rerun completed checks unless a change, failure, or concrete uncertainty justifies it.

Stop automatic correction when a finding cannot be resolved from the requirements, an attempt repeats the same failure without new evidence, or the next fix needs out-of-scope changes. Report the remaining issue and the decision or evidence needed. A blocked run remains blocked.

## Finish

Confirm that the final reviewed code matches the reported validation. A later edit may invalidate an earlier pass; a clean review alone is not execution evidence. Read the relevant final diff or result before summarizing. Do not require a clean Git tree or discard unrelated work.

If the user also requested publishing results or updating Jira, delegate those specific operations to `qa-planner` with the final coverage, attributed run evidence, review result, and target links. Verify the returned remote changes. Close a task only when closure is authorized and its completion conditions are met. New requirement documents and Jira-task creation can be requested separately through the planning workflow; this workflow starts from an existing assignment.

Return one short summary: what was implemented or already covered, validation actually performed, the review outcome, and any remaining question or failed stage. Include useful file, report, and page links. Record only operations that actually completed; leave commits and pushes to the user unless explicitly requested.
