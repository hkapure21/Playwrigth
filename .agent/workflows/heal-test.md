Fix the failing test I name.
1. Run it with `--trace on` using `npx cross-env ENV=qa playwright test <file> --trace on` (or target `ENV`). Read the error, `error-context.md`, and trace.
2. Reproduce the failing step with `playwright-cli` on the target environment (`--filename` for `run-code`) to inspect the real UI state and transitions, then run `playwright-cli close-all`.
3. Decide: locator/timing/expectation problem, or real app bug? If an app bug, stop and report. Do not edit the test.
4. Fix in `POM/` or `test-data/` where possible, not in the spec. Do not remove or loosen assertions.
5. Re-run with `npx cross-env ENV=qa playwright test <file> --repeat-each=10` and show the diff.
