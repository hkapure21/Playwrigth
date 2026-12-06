Write a Playwright test for: {feature I describe}.
1. Check `POM/`, `Fixtures/my-fixtures.ts`, and `test-data/` for existing page objects, fixtures, mothers/builders, and datasets to reuse.
2. If the request conflicts with `.agent/rules/Playwright.md` (e.g., sharing a `page` across tests instead of `storageState` independence), surface the tradeoff and confirm first.
3. Explore the flow on the target environment (`ENV=qa` by default via `.env.qa`) with `playwright-cli` (use `--filename` for multi-step `run-code`). Note accessible roles, labels, `data-test` IDs, and dynamic state transitions (timers, lazy-load stop counts, menu/route resets), then run `playwright-cli close-all`.
4. Write a short scenario list (happy path plus key negative/edge cases); wait for user confirmation if scope or tradeoffs are ambiguous, otherwise proceed.
5. Add or extend page objects in `POM/`, data in `test-data/`, and fixtures in `Fixtures/my-fixtures.ts`, then write the spec in `tests/` using them.
6. Run `npx cross-env ENV=qa playwright test <file> --repeat-each=10` (substitute `ENV=staging` if targeting staging). Fix any flakiness.
7. Summarize coverage, new page object/fixture/data additions, verification results, and anything skipped.
