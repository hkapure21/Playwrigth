Review the current git diff of test files against `.agent/rules/Playwright.md`.
Flag:
- Specs calling `page.locator()` directly or instantiating `new PageObject()`
- Assertions inside page objects (`POM/`)
- Specs importing from `@playwright/test` instead of `../Fixtures/my-fixtures`
- Duplicated page objects, fixtures, or test-data definitions
- Hardcoded sleeps (`waitForTimeout`)
- Brittle selectors (XPath, CSS chains, or `[attr^="..."]` / `[attr$="..."]` attribute-substring selectors) instead of `getByRole`, `getByLabel`, `getByText`, or `getByTestId`
- Weak, non-retrying, or removed assertions
- Shared mutable state (`test.describe.serial`, worker-scoped `Page`) instead of independent `storageState` tests
- Hardcoded test data, UI strings/counts, or secrets instead of `test-data/` and `.env.<ENV>`
Output findings with file and line, ordered by severity.
