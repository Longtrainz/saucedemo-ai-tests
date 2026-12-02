# Confluence setup for the SauceDemo test documentation

Status: published through Atlassian MCP on 2026-12-02, with home-page navigation still blocked by a draft-read error. The verified destinations and remaining operation are recorded below.

## Destination and page hierarchy

Site: `https://vlbukach.atlassian.net`. Space: `SAUCE` (SauceDemo). Discover the actual space home page and current hierarchy through Atlassian MCP; do not assume a home page ID.

| Parent     | Page title                    | Content / action                                                                                                                                 |
| ---------- | ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| Space home | Test approach                 | Publish [test-approach.md](test-approach.md); link its Git revision when available                                                               |
| Space home | Features                      | Short index: feature documentation groups agreed requirements, checks, coverage, and evidence                                                    |
| Features   | Cart                          | Short index linking the existing cart behavior page and KAN-4                                                                                    |
| Cart       | Cart — removing the last item | Move existing page ID `950273` here and append or update the planning supplement from [cart-last-item-test-plan.md](cart-last-item-test-plan.md) |
| Space home | Templates                     | Short index explaining that child pages are starting points, not actual plans or execution results                                               |
| Templates  | Feature test plan template    | Publish [feature-test-plan-template.md](feature-test-plan-template.md), keeping its template label                                               |

These are ordinary parent and child pages. Do not require a particular Confluence folder feature or paid app. Create up to five new pages only if equivalent pages do not already exist. Add links to these sections on the space home only if they are missing, preserving other home-page content.

Do not create empty Login, Inventory, Checkout, Reports, or Archive sections yet. Leave the three onboarding template pages visible in the screenshot unchanged; their cleanup is a separate decision.

## Existing page preservation

The existing page is [Cart — removing the last item](https://vlbukach.atlassian.net/wiki/spaces/SAUCE/pages/950273/Cart+removing+the+last+item). Keep ID `950273`, its title, Purpose, Scope, Preconditions, and all eight Acceptance criteria. Change its parent rather than deleting or recreating it.

Read the live page and current version before modifying it. Treat the screenshot-based cart supplement as a draft, not authority over newer edits. Append planning, risks, the scenario, coverage, and evidence as normal sections; do not paste a second page title or duplicate the original requirements. If sections already exist, update only the relevant material instead of appending another copy.

Use version-aware updates supported by the available MCP tools. On a conflict, reread and reconcile instead of forcing an overwrite. If the tool cannot move an existing page, preserve it and report that specific limitation with the intended parent; do not substitute a copy. Check both the returned parent ID and the existing page link after a successful move.

## Source ownership and link conversion

The test approach and reusable template are maintained in Git. Link to the correct published revision when useful and available. Keep temporary source details, including uncommitted state and publication mechanics, in the local publication record rather than the published page. Do not attach an older commit that does not contain the files or commit/push just to obtain a source link unless requested.

Feature requirements and the current feature coverage summary live on the feature page. The local cart plan is supporting material. Record publication destinations and versions below, not as a running history in the feature's main text.

Convert repository-relative Markdown links before publication. Use Confluence links for documentation and GitHub links to the appropriate committed files for code references. If a file is uncommitted, use a plain repository-relative path where needed and record the source limitation locally. Never publish local `/Users/...` or `sandbox:` links.

Follow the documentation style in `AGENTS.md`. Keep real source links and test-result limits, but state them once. Do not copy publisher instructions, screenshot-processing history, AI permissions, or temporary Git diagnostics into page content. Keep operation details in the publication record. Do not publish unrelated pdfFiller internal material or account credentials.

## Prompt for Codex or Claude Code with Atlassian MCP

Run this from the `saucedemo-ai-tests` project in a client where Atlassian MCP is authenticated. The prompt requests the remote publication work; preparing these files alone does not perform it.

```text
Read AGENTS.md and these files:
- docs/testing/test-approach.md
- docs/testing/feature-test-plan-template.md
- docs/testing/cart-last-item-test-plan.md
- docs/testing/confluence-setup.md

Use Atlassian MCP to organize the SAUCE space at
https://vlbukach.atlassian.net and publish the prepared documentation.
Use product-specific Jira and Confluence tools, not unified Rovo search.

Read the space home, its current page hierarchy, existing page 950273,
and Jira KAN-4. Check for equivalent pages before creating anything.

Create or reuse this hierarchy:
- home > Test approach
- home > Features > Cart > existing page 950273
- home > Templates > Feature test plan template

Publish the approach and template from the local files. Create short
index pages and add missing navigation links to the home page.
Preserve unrelated existing content. Follow the setup document's rules
for links, versions, and source ownership.
Write short, reader-facing text using the documentation rules in AGENTS.md.
Keep publication mechanics and temporary Git state in the local record.

Move page 950273 under Cart while keeping its title, page ID, original
requirements, and the existing Jira link. Add the relevant planning and
coverage sections from the cart supplement, without duplicating content.
Reconcile the draft with the live requirements before publishing.
If a changed requirement affects the mapping, report the discrepancy;
do not overwrite it with the snapshot or claim unverified coverage.

If a required capability is unavailable, preserve the existing content
and report exactly what remains. Do not recreate the existing page as
a workaround for a missing move operation.

Do not change Jira content or status, delete pages, modify test code,
run browser tests, commit, or push. Do not claim a new test run passed.

After publication, read back the pages to verify content and parents,
and verify the existing feature URL still resolves. Record the
publication page IDs/versions and links in the local setup document;
label the cart supplement with the destination and published version.
Report created, reused, updated, moved, and blocked items separately.
```

## Publication record

The following record describes the initial publication. Later editorial changes are recorded at the end of this file.

Publication performed through Atlassian MCP on 2026-12-02. The actual SAUCE space ID is `720900`; its discovered home page is `721072`. Five new ordinary pages were created. No pages were deleted or copied, and no test code was changed, committed, pushed, or executed.

| Page                          | ID        | Parent ID  | Read-back version | Operation / verified URL                                                                                                                            |
| ----------------------------- | --------- | ---------- | ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| SauceDemo                     | `721072`  | Space home | `1`               | Reused; [home](https://vlbukach.atlassian.net/wiki/spaces/SAUCE/overview); body navigation update blocked                                           |
| Test approach                 | `1671169` | `721072`   | `1`               | Created and published; [page](https://vlbukach.atlassian.net/wiki/spaces/SAUCE/pages/1671169/Test+approach)                                         |
| Features                      | `1540098` | `721072`   | `1`               | Created; [page](https://vlbukach.atlassian.net/wiki/spaces/SAUCE/pages/1540098/Features)                                                            |
| Cart                          | `1638401` | `1540098`  | `1`               | Created; [page](https://vlbukach.atlassian.net/wiki/spaces/SAUCE/pages/1638401/Cart)                                                                |
| Cart — removing the last item | `950273`  | `1638401`  | `2`               | Reused, moved, and updated; [existing URL](https://vlbukach.atlassian.net/wiki/spaces/SAUCE/pages/950273/Cart+removing+the+last+item)               |
| Templates                     | `1572865` | `721072`   | `1`               | Created; [page](https://vlbukach.atlassian.net/wiki/spaces/SAUCE/pages/1572865/Templates)                                                           |
| Feature test plan template    | `1605633` | `1572865`  | `1`               | Created and published with “Template only” label; [page](https://vlbukach.atlassian.net/wiki/spaces/SAUCE/pages/1605633/Feature+test+plan+template) |

### Created, reused, updated, and moved

- Created: Test approach, Features, Cart, Templates, and Feature test plan template. No equivalent pages existed in the initial page search and page/live-document listings.
- Reused: the discovered space home and existing feature page `950273`.
- Updated: feature page `950273`, from published version `1` to `2`, using its full HTML draft and snapshot token. Added planning sources, risks, scenario TC-01, coverage AC-01–AC-08, attributed evidence, future candidates, and related guidance. No duplicate page title or requirements section was added.
- Moved: `950273` from parent `721072` to `1638401`. The move response returned that parent ID, and a subsequent ancestor lookup confirmed `721072 > 1540098 > 1638401 > 950273`.
- Unchanged: onboarding pages `721086`, `721099`, and `721112` remain live documents at version `1`. Final ancestor lookups confirm that all three remain under home page `721072`; no move or update was requested for them.

### Verification and source ownership

- Read back all five new pages and feature page `950273` as full published HTML. Read back the ancestor chain of each new page and the moved feature page; every parent matches the destination hierarchy above.
- The original HTML prefix of `950273` is exactly preserved, including Purpose, Scope, Preconditions, and all eight Acceptance criteria. Its title and ID are unchanged. Its original full URL resolves through `getConfluenceContent` after the move and update.
- Read Jira KAN-4 before and after publication. Its description, requirement URL, and status (`To Do`) are unchanged; no Jira write operation was invoked. The Jira `updated` timestamp did advance during publication, so this record does not claim that all issue metadata remained unchanged.
- Reconciled the local mapping with live requirements version `1`; no discrepancies were found. Inspected the test and relevant fixtures, pages, and components. All eight criteria have assertion/action mappings; this is source coverage, not a new runtime pass.
- Compared saved text to the publication payloads, checked heading/table structure, and confirmed that published hyperlinks use HTTPS, not local or repository-relative destinations. Documentation links lead to the published pages. Uncommitted source references are plain repository paths with an explicit limitation.
- Test approach and the reusable template were untracked working-tree drafts at publication. Their Confluence copies explicitly say so; no older commit is presented as their source. Source SHA-256 values: approach `8fdbea8e21aa7387f3873b271219614cd89aa45d9090b553429eb44bccce5741`; template `c0686d5fb82131651248cd1d25d8483bc3ecc0ddd7ad53516eb737442fdf80a9`.
- Implementation links use published commit [`3661104d7e57715f2889dabfb878a78fb3bcb083`](https://github.com/Longtrainz/saucedemo-ai-tests/commit/3661104d7e57715f2889dabfb878a78fb3bcb083). Confirmed it is the remote `main` revision and that the inspected feature implementation has no local diff. This is not a verified historical test-run revision.
- The Features and Templates indexes store native child-page navigation macros. Their children are confirmed by ancestor lookups. The MCP macro resolver returns no rendered output for these macros, so their visual rendering was not independently checked in a browser.
- Historical run-report and source-review limits remain on the feature page. No tests, test discovery, TypeScript, ESLint, or CI run were executed or verified in this publication task.
- Local documentation validation: Prettier formatting check for all four prepared Markdown documents; 12 local links/anchors checked against existing files and headings; `git diff --check` passed for tracked changes. The publication record's table was formatted before the final check. The documentation is still untracked, and the previously modified AGENTS.md and README files were not edited by this publication task.

### Blocked item

The missing body links from home page `721072` to Test approach, Features, and Templates were **not added**. Reading its full HTML draft returned HTTP `500 INTERNAL_SERVER_ERROR` twice, first by ID and then by page URL. Without a current draft snapshot, a safe version-aware home-page update was unavailable. No home-page write was attempted; its published version remains `1`. Read-back text and macro definitions match the original after ignoring the serializer's transient `_parentId` macro metadata.

The pages are correctly parented under home and accessible by the URLs above. To complete body navigation later, read the home draft successfully and append only those three missing links while preserving its existing panels and macros. Do not recreate the home or feature page.

## Editorial cleanup — 2026-12-02

Simplified the local documents and published their reader-facing content. Added documentation style rules to `AGENTS.md` and removed the instruction to publish temporary Git-state notices. Existing skills already read `AGENTS.md`; no dedicated documentation-writing skill was added or used.

| Page                          | ID        | Published version | Verification                                                                                  |
| ----------------------------- | --------- | ----------------- | --------------------------------------------------------------------------------------------- |
| Feature test plan template    | `1605633` | `2`               | Short introduction and filling instructions; no publication-source or uncommitted-state notes |
| Test approach                 | `1671169` | `2`               | Shorter workflow, scope, coverage, validation, and completion guidance                        |
| Cart — removing the last item | `950273`  | `3`               | Shorter plan and results; original requirement HTML prefix preserved exactly                  |

Read back all three pages as full published HTML. Their IDs and titles are unchanged; no parent changes were requested. All returned links use HTTPS. The original Purpose, Scope, Preconditions, and eight Acceptance criteria on `950273` remain byte-for-byte unchanged. The cart's results still identify the earlier implementation/review reports and the missing historical run details; no new test execution is claimed.

Local checks: Markdown formatting, local links, code fences, and `git diff --check`. No tests, Jira changes, home-page updates, commits, or pushes were performed. The home-navigation issue recorded above remains outside this cleanup.
