# Feature test plan template

Use this template to document the test scope, risks, scenarios, coverage, and results for a feature. Replace the placeholders and keep only the sections relevant to the change.

## Context

| Field                   | Value                                               |
| ----------------------- | --------------------------------------------------- |
| Goal                    | `<user goal or change>`                             |
| Status                  | `<draft / agreed; owner and date>`                  |
| Jira work item          | `<link>`                                            |
| Requirements and design | `<source links; Figma if available>`                |
| Environment and data    | `<URL, browser, account, initial state, test data>` |

## Scope and acceptance criteria

Describe what is included and excluded. Keep criterion identifiers stable.

| Criterion | Expected behavior      | Source             |
| --------- | ---------------------- | ------------------ |
| AC-01     | `<observable outcome>` | `<source section>` |

## Risks and open questions

List relevant failure risks and decisions still needed. Write “None” if there are no open questions in scope.

| Item               | Impact             | Check or next action     |
| ------------------ | ------------------ | ------------------------ |
| R-01: `<risk>`     | `<consequence>`    | `<scenario>`             |
| Q-01: `<question>` | `<affected scope>` | `<clarification needed>` |

## Scenarios

| Scenario         | Criteria / risks     | Setup and steps            | Expected result         | Method / priority                              |
| ---------------- | -------------------- | -------------------------- | ----------------------- | ---------------------------------------------- |
| TC-01: `<title>` | `<AC/R identifiers>` | `<reproducible procedure>` | `<observable outcomes>` | `<automated / manual / exploratory; priority>` |

Identify existing tests to reuse or extend before adding new ones.

## Coverage

| Criterion | Scenario | Implementation                                                   | Coverage / gap                                                        |
| --------- | -------- | ---------------------------------------------------------------- | --------------------------------------------------------------------- |
| AC-01     | TC-01    | `<test path and title, relevant assertion, or manual procedure>` | `<automated / manual check defined / partial / gap / not applicable>` |

## Validation

List the checks to run, affected regression tests, and conditions for completing this task.

## Results and review

| Check                       | Result                                  | Revision / environment          | Evidence                         |
| --------------------------- | --------------------------------------- | ------------------------------- | -------------------------------- |
| `<command or manual check>` | `<not run / passed / failed / blocked>` | `<revision, environment, date>` | `<report link or result source>` |

Record review findings separately from runtime results. Link the commit or PR, defects, and remaining gaps.
