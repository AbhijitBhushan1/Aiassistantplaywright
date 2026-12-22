# 🎭 Agentic Web UI Automation with Playwright

A Playwright + TypeScript web UI automation framework built as a personal project in 2026. It combines a Page Object Model framework with worker-scoped authentication, parallel/sharded execution merged into a single Allure report, Docker and GitHub Actions CI, and AI test agents (planner / generator / healer) that plan, generate and repair tests.

---

## 📋 Project Summary & Implemented Features

* **Page Object Model (`src/pages/`):**
  * `BasePage`, `LoginPage`, `DashboardPage` and `Registration` page objects keep locators and actions out of the tests.
* **Worker-Scoped Authentication Fixture (`src/fixtures/Authfixture.ts`):**
  * Each parallel worker logs in once with its own account, spread across shards and workers to avoid session collisions, and reuses the saved `storageState` for every test in that worker.
  * A `cleanup` fixture collects teardown tasks during a test and runs them in reverse order afterwards, so test data is cleaned up even when a test fails.
* **Environment Configuration (`src/config/`):**
  * dotenv-based `qa.env` / `staging.env` files, selected with `TEST_ENV`; base URL and accounts come from the environment, never hardcoded in tests.
* **Parallel & Sharded Execution:**
  * `fullyParallel` with 2 workers and retries in `playwright.config.ts`.
  * npm scripts run the suite as 2 shards with blob reports and merge them into one Allure report (`npm run test:shards`).
* **Reporting & Debugging:**
  * Allure reporting via `allure-playwright`, with screenshots and video captured for every run.
* **AI Test Agents (`.github/agents/`):**
  * Playwright **test planner**, **test generator** and **test healer** agent definitions, with the login test plan in `specs/login-test-plan.md` and generated specs under `tests/login/`.
* **Test Data:**
  * Faker-generated user data (`src/Utils/fake_data_createor.ts`) so registration/login tests do not depend on fixed accounts.
* **CI & Containers:**
  * GitHub Actions workflow (`.github/workflows/playwright.yml`) runs the suite on push/PR and uploads the report as an artifact.
  * `Dockerfile` (Node 22 + Chromium) for containerised runs.

---

## 🛠️ Tech Stack & Libraries Used

| Library / Tool | Role in This Project |
| :--- | :--- |
| **`@playwright/test`** | Test runner and browser automation: parallel workers, sharding, retries, fixtures, screenshots/video and blob-report merging. |
| **`typescript`** | Type-safe page objects, fixtures and specs across the framework. |
| **`allure-playwright` / `allure-commandline`** | Allure results generation and the merged HTML report served after sharded runs. |
| **`@faker-js/faker`** | Generates realistic, isolated test data (names, emails) for registration and login flows. |
| **`dotenv`** | Loads per-environment config (`qa.env` / `staging.env`) selected by `TEST_ENV`. |
| **`moment`** | Date handling in calendar/date-picker test scenarios. |
| **GitHub Actions** | CI pipeline that installs dependencies and browsers, runs the suite and uploads the report artifact. |
| **Docker** | Reproducible container image (Node 22 + Chromium) for running the suite anywhere. |

---

## 📁 Project Structure

```text
Aiassistantplaywright/
├── .github/
│   ├── agents/               # AI agents: test planner, generator, healer
│   └── workflows/            # GitHub Actions CI (playwright.yml)
├── specs/                    # Test plans (login-test-plan.md)
├── src/
│   ├── config/               # qa.env / staging.env (dotenv, TEST_ENV)
│   ├── fixtures/             # Authfixture.ts — worker auth + cleanup fixture
│   ├── pages/                # Page objects (Base, Login, Dashboard, Registration)
│   ├── test_data/            # Static test data (register_user.json)
│   └── Utils/                # Global setup, Faker data generator
├── tests/
│   ├── login/                # 13 focused login specs
│   └── *.test.ts             # Frames, windows, sliders, dropdowns, mocking, uploads…
├── playwright.config.ts      # Parallel workers, retries, Allure/blob reporter
├── Dockerfile                # Containerised test runs
└── package.json              # Shard + merged Allure report scripts
```

---

## ⚙️ Installation & Setup

### 1. Install Dependencies
```bash
npm ci
npx playwright install --with-deps chromium
```

### 2. Configure Environment
Pick an environment file in `src/config/` (`qa.env` by default, or `staging.env`) and set `BASE_URL` and test `ACCOUNTS` there.

---

## 🚀 Running the Tests

```bash
npx playwright test                 # full suite
npm run test:shards                 # 2 shards, merged Allure report
TEST_ENV=staging npx playwright test
docker build -t playwright-tests . && docker run --rm playwright-tests
```

---

## 👤 Author

**Abhijit Bhushan** 
