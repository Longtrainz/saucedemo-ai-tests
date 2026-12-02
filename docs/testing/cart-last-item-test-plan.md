# Cart — removing the last item: test plan

Requirement source: [Cart — removing the last item](https://vlbukach.atlassian.net/wiki/spaces/SAUCE/pages/950273/Cart+removing+the+last+item). Work item: [KAN-4](https://vlbukach.atlassian.net/browse/KAN-4).

## Test scope

A standard user removes the only Sauce Labs Backpack from the cart and returns to the inventory. Reload persistence, other products, and session changes are outside this task.

## Risks and open questions

| Risk                                          | Check                                                 |
| --------------------------------------------- | ----------------------------------------------------- |
| A product row remains after removal           | TC-01: verify zero cart rows                          |
| The badge or cart link shows the wrong state  | TC-01: verify badge and link after removal and return |
| Inventory retains the removed product's state | TC-01: verify Add to cart is visible and enabled      |

Open questions: none for the agreed scope.

## Scenario

**TC-01 — Remove the last cart item and continue shopping.** Automated UI regression check.

1. Log in as the standard user, add one Backpack, and open the cart.
2. Verify one Backpack row and badge `1`.
3. Remove it. Verify `/cart.html`, zero rows, a hidden badge, and a visible cart link.
4. Continue shopping. Verify the inventory page, the Backpack's visible and enabled Add to cart button, and a hidden badge.

The test uses isolated fixtures and establishes its own cart contents.

## Coverage matrix

AC-01–AC-08 correspond to the eight numbered criteria on the requirement page. All map to TC-01, implemented by `removing the last cart item leaves an empty cart and updates the inventory` in [cart.spec.ts](../../tests/ui/saucedemo/cart.spec.ts).

| Criterion | Check in the test                                               | Coverage  |
| --------- | --------------------------------------------------------------- | --------- |
| AC-01     | One row, Backpack name, and `header.expectCartCount(1)`         | Automated |
| AC-02     | Remove the Backpack, then verify zero rows                      | Automated |
| AC-03     | URL remains `/cart.html` after removal                          | Automated |
| AC-04     | `expect(cartPage.items).toHaveCount(0)`                         | Automated |
| AC-05     | `header.expectCartCount(0)` and visible `cartLink`              | Automated |
| AC-06     | `continueShopping()` followed by `inventoryPage.expectOpened()` | Automated |
| AC-07     | Visible and enabled `backpack.addToCartButton`                  | Automated |
| AC-08     | `header.expectCartCount(0)` after returning                     | Automated |

`Header.expectCartCount(0)` checks that the badge is hidden. All eight criteria are mapped; execution results are recorded separately.

Implementation inspected: [commit 3661104](https://github.com/Longtrainz/saucedemo-ai-tests/commit/3661104d7e57715f2889dabfb878a78fb3bcb083).

## Validation and results

For test changes, run `npm run check`, discovery, and the cart tests. Include other consumers if a shared page or component changes. The two-product removal test is adjacent regression coverage.

| Check                                                                 | Recorded result                        | Source                       |
| --------------------------------------------------------------------- | -------------------------------------- | ---------------------------- |
| TypeScript, ESLint, and `git diff --check`                            | Passed                                 | Implementation report        |
| Test discovery                                                        | 21 tests found                         | Implementation report        |
| `npx playwright test tests/ui/saucedemo/cart.spec.ts --reporter=list` | 3 passed, including setup              | Implementation report        |
| Independent code review                                               | No findings; all eight criteria mapped | `playwright-reviewer` report |

These results were supplied in the earlier implementation and review reports. The run date, exact tested revision, and durable run link were not recorded. No new tests were run for this documentation update.

## Related guidance

Use the [test approach](test-approach.md) and [feature test plan template](feature-test-plan-template.md) for later changes.
