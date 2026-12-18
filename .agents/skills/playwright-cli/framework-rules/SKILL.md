---
name: "framework-rules"
description: "Mandatory Page Object Model conventions, BasePage inheritance, custom fixtures, and security guardrails for generating or healing tests in this repository."
---

# 1. Framework Architecture (Follow Strictly)
- **Test Plans (Planner):** Save all Markdown test plans in `specs/` using kebab-case (e.g., `specs/checkout-test-plan.md`). Follow the structure in `specs/login-test-plan.md`.
- **Page Objects:**
  - Place all page classes in `src/pages/` using `PascalCase` (e.g., `CheckoutPage.ts`).
  - Every Page Object MUST `extend BasePage` (`import BasePage from './BasePage'`), call `super(page)` in `constructor(public page: Page)`, and use `export default class <Name>Page extends BasePage`.
- **Tests:**
  - Place all new spec files in `tests/` using `.spec.ts` suffix (e.g., `tests/checkout.spec.ts`). Never create `.test.ts` files.
- **Fixtures (Authenticated vs. Unauthenticated):**
  - For **logged-in / authenticated flows**, NEVER import `test` from `@playwright/test`. Import `{ test, expect }` from your worker-scoped auth fixture in `src/fixtures/` (which manages `auth-state/auth-${workerInfo.workerIndex}.json`).
  - For **unauthenticated flows** (like Login or Register), use feature-level fixtures (such as `tests/login/fixtures.ts`) so the browser starts logged out.
- **Test Data & Utilities:** Reuse existing data generators in `src/Utils/` (such as `src/Utils/fake_data_createor.ts`) and static data in `src/test_data/` instead of hardcoding fake user strings.

# 2. Locator & Coding Standards
- **Strict Locator Priority (For All New Code):** Use ONLY in this order:
  1. `getByRole()`
  2. `getByTestId()`
  3. `getByLabel()` / `getByPlaceholder()` / `getByText()`
- **Do Not Copy Legacy XPath:** Existing files like `src/pages/RegisterPage.ts` contain legacy XPath (`//...`). Do NOT copy XPath patterns into new or healed Page Objects.
- **Banned Patterns:** NEVER use XPath, brittle CSS chains, or `page.waitForTimeout()`. Always run headless.
- **Reporting:** Wrap major user flows in `test.step('...', async () => {})` for clean Allure and HTML reports.

# 3. Hard Guardrails (Never Violate)
- **No Blind Locators:** Never write a locator unless you have first verified that element against a live page snapshot.
- **No Assertion Weakening (Healer Rule):** Never delete an `expect()` statement or weaken a check just to make a failing test pass. If the app behavior changed, report it as an App Bug.
- **Retry Cap:** Stop healing after **3 failed attempts** and leave the trace for human review.
- **Security & Secrets:**
  - NEVER read `.env`, `.user.json`, `auth-state/**`, or `playwright/.auth/**` files. Reference credentials only via `process.env.USERNAME` and `process.env.PASSWORD` (or other `process.env.*` keys).
  - NEVER run tests or open URLs pointing to Production domains. Only `localhost`, `dev`, or `staging` are allowed.
  - NEVER click destructive buttons (Delete Account, Refund, Submit Real Payment).

# 4. Mandatory Verification Before Finishing
Before marking any task complete, you MUST run both commands in the terminal and confirm exit code `0`:
1. `npx tsc --noEmit`
2. `npx playwright test <path-to-modified-spec> --repeat-each=2`
