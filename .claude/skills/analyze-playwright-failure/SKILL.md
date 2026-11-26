---
name: analyze-playwright-failure
description: Investigate failing, timed-out, or flaky Playwright tests using their source, fixtures, page objects, diffs, and available run artifacts. Use when asked to diagnose a Playwright failure or explain its cause and propose a fix.
---

# Analyze a Playwright failure

Produce an evidence-based diagnosis and the smallest useful verification or fix. Follow the repository's `AGENTS.md` and the user's requested scope.

## Establish the failing run

- Identify the test, browser project, failed command, error, and relevant environment from the request and available artifacts.
- Resolve missing inputs from the repository when possible. Match local artifacts to the test, project, and run; report the paths used. Ask for clarification when multiple runs fit or essential evidence is missing.
- Check whether the current code differs from the failed run. Use recorded source or revision information when available, and distinguish historical evidence from the current working tree.

## Investigate

1. Read the failing test, the fixtures it requests, relevant hooks, page objects or API clients, and the applicable Playwright configuration. Follow the calls involved in the failure rather than reading the entire repository.
2. Inspect both staged and unstaged diffs. Identify relevant changes without treating a recent change alone as proof of the cause.
3. Locate the exact failed action or assertion and determine which earlier steps completed. Separate a browser or setup failure from a failure in the test scenario.
4. Inspect available errors, trace events, DOM snapshots, screenshots, network evidence, and logs. Use a local trace viewer or read events and snapshots from the trace archive with available tools. State what was actually inspected; do not claim access to unavailable artifacts.
5. Compare the code with the recorded behavior. For locator failures, check the configured test-id attribute, matching elements, visibility, and ambiguity. For assertion failures, compare the expected behavior with its requirement or test-data source; the current application response alone does not establish the correct expectation.
6. Consider test code, application behavior, data, and environment as competing explanations when the evidence permits them. Label a cause as confirmed only when the evidence supports that causal link. Otherwise give the leading hypothesis and a focused check that distinguishes it from the alternatives.
7. For flaky tests, compare available passing and failing runs, including test data, parallel execution, and shared state. If comparable runs are unavailable, state that limit. A single passing rerun does not establish that the cause is fixed.

## Propose or apply a fix

- For analysis-only requests, provide a diagnosis and proposed verification or patch without editing files or rerunning tests.
- Apply a fix or rerun tests when requested. Preserve the user's other changes and the scenario's intended assertion. Choose commands from the actual repository configuration and target the affected test and project.
- When changing a shared component, page object, fixture, or configuration, identify other affected scenarios and select verification proportional to the change. Follow the repository's required checks; do not default to the full suite without a reason.
- Preserve relevant failure artifacts before a rerun that could replace them.
- Do not delete or weaken assertions, replace expected values with observed values, or add fixed sleeps, retries, or larger timeouts merely to obtain a passing run. Any change to an expectation or wait must have a reason supported by the requirement or evidence.
- If execution is blocked, identify the blocked stage and the remaining uncertainty. Do not report a runtime pass based on static checks, or infer an application defect from an environment failure.

## Report

Keep the result concise and include:

1. **Failure:** the exact action or assertion and its source location.
2. **Evidence:** observed facts with file, trace, log, or DOM references.
3. **Diagnosis:** the confirmed cause, or the leading hypothesis and how to verify it.
4. **Minimal fix:** the proposed change, or the actual diff if implementation was requested.
5. **Validation:** commands actually run and their results, checks only proposed, and unavailable evidence or remaining uncertainty.

Distinguish what the failed run proves, what the current code shows, and what a new run has verified.
