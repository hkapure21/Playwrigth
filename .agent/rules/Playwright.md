# Playwright (TypeScript) conventions

## Browser exploration
- Explore the app with `playwright-cli` in the terminal (run `playwright-cli --help` first).
  Use it to find roles, labels and `data-test` IDs. Never copy raw selectors from its output into specs.
- For multi-step `playwright-cli run-code` flows on Windows PowerShell, pass a temporary script via `--filename` rather than inline multiline strings.
- Inspect real state transitions (not just initial snapshots): check timers/auto-advance, lazy-load stop conditions, and whether navigation closes menus or remounts components.
- Use a named session per task, run `playwright-cli close-all` when done, and clean up temporary `.playwright-cli/` artifacts.
- QA/staging and test accounts only (via `.env.<ENV>` / `ConfigManager`). Never production or real credentials.

## Architecture
- Every page or component has a class in `POM/` (extending `BasePage`). Specs never call `page.locator()` directly.
- Page objects expose intent methods (`login()`, `addProductToCart()`) and locators as `readonly` properties.
  Assertions live in specs, not in page objects.
- Page objects, config, mothers, builders, and datasets are provided through `Fixtures/my-fixtures.ts`.
  Specs import `{ test, expect, ... }` from `../Fixtures/my-fixtures`, never from `@playwright/test`.
- Before creating a page object, fixture, or dataset, check whether one exists in `POM/`, `Fixtures/`, or `test-data/`. Extend, don't duplicate.
- Setup (auth, seed data) goes in fixtures / `tests/auth.setup.ts`. Use `storageState` for auth (override with empty `storageState` only for unauthenticated tests like `tests/login.spec.ts`).
- Test data (titles, product details, error strings, counts, DDT matrices) lives in `test-data/` (using Builders/Mothers where appropriate), never hardcoded in specs.

## Locators and assertions
- Prefer `getByRole`, `getByLabel`, `getByText`, and `getByTestId` (`testIdAttribute: 'data-test'` is configured in `playwright.config.ts`). No XPath, no CSS chains, and no brittle attribute-substring selectors (`[attr^="..."]`, `[attr$="..."]`).
- No `page.waitForTimeout`. Use web-first assertions (`toHaveText`, `toHaveCount`, `toBeVisible`) or `expect(...).toPass()` for multi-step polling (e.g., scroll-triggered lazy loading).
- Assertions must verify outcomes (text, URL, state, count), not just element presence or `not.toBeEmpty()`.
- Never delete or weaken an assertion to make a test pass. Stop and explain.

## Tests
- One behavior per test, independent, any order (avoid `test.describe.serial` and shared worker-scoped `Page` state). If a user request conflicts with test independence or `storageState`, flag the tradeoff upfront before writing shared-state code.
- Tag suites or tests with `@smoke` / `@regression`.
- Follow `tests/e2e.spec.ts`, `tests/login.spec.ts`, and `tests/checkout-ddt.spec.ts` for style.
