# CPC Playwright TypeScript Automation Framework

End-to-end web test automation framework for the **Canon Pinnacle Club (CPC)** portal built with **Playwright**, **TypeScript**, **Page Object Model (POM)**, **Excel/CSV/JSON data-driven testing**, **Allure reporting**, **Docker**, **Jenkins**, and **GitHub Actions**.

---

## 1. Prerequisites

Before setting up the project locally, install:

1. **Node.js** (LTS, `>= 22.12.0` recommended) — [nodejs.org](https://nodejs.org/)
2. **Git** — [git-scm.com](https://git-scm.com/)
3. **Google Chrome** (tests use the `"Smoke"` project configured with `channel: "chrome"`)
4. **Java (JDK 11+)** — required only if generating/opening Allure HTML reports locally via `allure-commandline`
5. **VS Code** (recommended) with the **Playwright Test for VSCode** extension

---

## 2. Getting Started (First-Time Setup)

### Step 1: Clone the Repository and Switch to `development`
```powershell
git clone https://github.com/mickysweta92-wq/Demo_CPC_Regression.git
cd Demo_CPC_Regression
git checkout development
```

### Step 2: Install Dependencies & Browser
```powershell
npm ci
npx playwright install chrome
```
> **Note:** An `env_setup.bat` script is also included in the root if you are setting up packages from scratch on Windows.

### Step 3: Create Your `.env` File
Copy `.env.example` to `.env` (`.env` is gitignored and should never be committed):
```powershell
Copy-Item .env.example .env
```

Default values in `.env.example`:
```env
TEST_ENVIRONMENT=Clone UAT
WEB_APP_URL=https://cpc-portal-cloned.prm-uat.com/login
```

### Step 4: Verify Setup by Listing Tests
```powershell
npx playwright test --list --grep "@master"
```
You should see **14 tests across 6 files**.

---

## 3. Project Structure

```text
Playwright_Framework_CPC_Draft/
├── .github/workflows/
│   └── playwright.yml            # GitHub Actions CI/CD pipeline (triggers on development)
├── docs/
│   └── Framework-Step-By-Step.md # Step-by-step framework creation & prompt reference
├── fixtures/
│   └── cpcFixture.ts             # Custom Playwright fixtures (Page Objects + auto Allure suite label)
├── pages/                        # Page Object Model (POM) classes
│   ├── CpcPage.ts                # Login (with 60s rate-limit retry), logout, navigation, eligible products
│   ├── ClaimSubmissionPage.ts    # Claim submission form, dropdown helpers, validation/success dialogs
│   ├── ClaimsSubmittedPage.ts    # Claims Submitted report filters, table lookups, claim details
│   ├── EarningsSummaryPage.ts    # Earning Summary navigation, headings, awards tables
│   └── MyEarningsPage.ts         # My Earnings report navigation & headings
├── testdata/                     # External test data workbooks and files
│   ├── CPC_logindata.xlsx        # Login credentials and expected outcomes per test case
│   ├── CPC_Submit claim.xlsx     # Claim submission test data (Sales Rep, Product, Industry, etc.)
│   ├── CPC_earnings_roles.xlsx   # Role-based Earning Summary access & expected headings
│   ├── CPC_logindata.csv
│   └── CPC_logindata.json
├── tests/
│   ├── web/                      # Web UI test specs
│   │   ├── claim_submission.spec.ts
│   │   ├── claims_submitted.spec.ts
│   │   ├── cpc_web.spec.ts
│   │   ├── earnings_summary.spec.ts
│   │   ├── earnings_summary_roles.spec.ts
│   │   └── my_earnings.spec.ts
│   ├── api/                      # Placeholder directory for API tests
│   ├── db/                       # Placeholder directory for DB tests
│   └── example.spec.ts
├── utils/
│   ├── DataReader.ts             # DataProvider for reading Excel (.xlsx), CSV, and JSON
│   ├── CustomReporter.ts         # Console summary reporter (Passed/Failed/Skipped/Duration)
│   ├── cleanOldAllureResults.js  # Keeps latest-day Allure results & normalizes suite labels
│   ├── prepareAllureHistory.js   # Copies allure-report/history into allure-results/history for trends
│   └── helper.ts                 # Helper utilities
├── .env.example                  # Sample environment variables
├── .gitignore
├── docker-compose.yml            # Docker Compose setup for containerized execution
├── docker-entrypoint.sh          # Container test suite entrypoint
├── Dockerfile                    # Playwright container image (v1.65.1-noble)
├── env_setup.bat                 # Windows dependency installer script
├── Jenkinsfile                   # Parameterized Jenkins declarative pipeline
├── package.json                  # npm scripts & dependencies
├── playwright.config.ts          # Playwright configuration (timeouts, reporters, Smoke project)
└── tsconfig.json                 # TypeScript configuration
```

---

## 4. Framework Architecture & Key Patterns

### Configuration (`playwright.config.ts`)
- **Project**: `Smoke` (Desktop Chrome with `channel: "chrome"`)
- **Default tag filter**: `grep: /@master/`
- **Execution**: `workers: 1`, `fullyParallel: true`, `retries: process.env.CI ? 2 : 0`
- **Timeouts**: Test timeout `180 * 1000` ms (180s), `expect` timeout `15 * 1000` ms (15s)
- **Artifacts on failure**: `trace: "on-first-retry"`, `screenshot: "only-on-failure"`, `video: "retain-on-failure"`
- **Reporters**:
  - `list` (console)
  - `html` → `reports/`
  - `junit` → `reports/results.xml`
  - `./utils/CustomReporter.ts` (console summary)
  - `allure-playwright` → `allure-results/`

### Fixtures (`fixtures/cpcFixture.ts`)
All web tests import `test` from `fixtures/cpcFixture.ts`, which provides:
- Page object fixtures: `cpcPage`, `claimSubmissionPage`, `claimsSubmittedPage`, `earningsSummaryPage`, `myEarningsPage`
- `allureSuite` (auto-fixture): automatically assigns Allure `parentSuite` (`Regression`, `Sanity`, or `Smoke`) based on test tags.

### UAT Login Rate-Limit Handling (`pages/CpcPage.ts`)
The UAT environment enforces a **60-second lockout** (`"Too many failed login attempts. Please try again after 60 seconds."`) when multiple rapid logins occur. `CpcPage.login()` automatically detects this dialog, clicks `OK`, waits 62 seconds, and retries login (up to 2 times), so full-suite runs complete without manual intervention.

### Dynamic Serial Generation (`tests/web/claim_submission.spec.ts`)
To prevent duplicate-claim rejections from the UAT backend, `TC016` generates a unique **8-character alphanumeric** serial number per run (matching the form's `AAAAAAAA (Len: 8)` format) using the prefix from `testdata/CPC_Submit claim.xlsx` plus a base-36 timestamp, then verifies that exact serial number in `Claims Submitted`.

---

## 5. Test Suite Inventory (`@master`)

| Test Case | File | Tags | Description |
| --- | --- | --- | --- |
| `TC001` | `tests/web/cpc_web.spec.ts` | `@TC001 @master @sanity` | Login with valid credentials |
| `TC002` | `tests/web/cpc_web.spec.ts` | `@TC002 @master @sanity` | Login with invalid credentials |
| `TC003` | `tests/web/cpc_web.spec.ts` | `@TC003 @master @sanity` | Logout functionality across valid users |
| `TC004` | `tests/web/cpc_web.spec.ts` | `@TC004 @master @regression` | Search eligible products |
| `TC008` | `tests/web/cpc_web.spec.ts` | `@TC008 @datadriven @master @regression` | Data-driven login test from Excel |
| `TC009` | `tests/web/earnings_summary.spec.ts` | `@web @master @smoke` | View the Earning Summary page & links |
| `TC010` | `tests/web/earnings_summary_roles.spec.ts` | `@web @master @regression` | Earnings Summary for `SREP` role |
| `TC011` | `tests/web/earnings_summary_roles.spec.ts` | `@web @master @regression` | Earnings Summary for `PRGCORD` role |
| `TC012` | `tests/web/earnings_summary_roles.spec.ts` | `@web @master @regression` | Earnings Summary for `Admin` role |
| `TC013` | `tests/web/earnings_summary_roles.spec.ts` | `@web @master @regression` | Earnings Summary for `SMGR` role |
| `TC014` | `tests/web/claims_submitted.spec.ts` | `@web @master @smoke` | View Claims Submitted report filters & columns as ITA Admin |
| `TC015` | `tests/web/claims_submitted.spec.ts` | `@web @master @regression` | View claim details and log out as Canon Admin |
| `TC016` | `tests/web/claim_submission.spec.ts` | `@web @master @regression` | Submit a sales claim as PRGCORD & verify in Claims Submitted |
| `TC016` | `tests/web/my_earnings.spec.ts` | `@web @master @regression` | View My Earnings and log out |

---

## 6. Running Tests Locally

### Using npm Scripts (`package.json`)
```powershell
npm run test:master       # All 14 tests tagged @master (headless by default; headed if CI is unset)
npm run test:sanity       # Sanity tests (@sanity)
npm run test:regression   # Regression tests (@regression)
npm run test:smoke        # Smoke tests (@smoke)
npm run test:web          # Web tests (@web)
npm run test:datadriven   # Data-driven tests (@datadriven)
npm run test:sanity:debug # Debug @sanity tests with Playwright Inspector
```

### Running in CI-Equivalent Headless Mode (Windows PowerShell)
```powershell
$env:CI = "1"
npx playwright test --grep "@master" --project=Smoke --output=test-results
```

### Running a Single Test File or Test Case
```powershell
npx playwright test tests/web/cpc_web.spec.ts --grep "@TC001" --project=Smoke
```

---

## 7. Viewing Reports Locally

### Playwright HTML Report
```powershell
npx playwright show-report reports
```

### Allure Report
```powershell
npm run allure:generate   # Cleans old results, copies history, generates ./allure-report
npm run allure:open       # Opens ./allure-report in your browser
```

---

## 8. Running with Docker

Ensure `.env` exists in the project root, then run:
```powershell
docker compose up --build
```
Or override the suite via `docker-entrypoint.sh`:
```powershell
docker compose run --rm playwright-tests sanity
```
Supported suite arguments: `all`, `sanity`, `regression`, `web`, `api`, `master`, `e2e`, `datadriven`, `smoke`.

---

## 9. CI/CD Pipelines

### GitHub Actions (`.github/workflows/playwright.yml`)
- **Automatic triggers**: `push` and `pull_request` on the `development` branch.
- **Manual trigger**: GitHub → **Actions** → **Playwright Tests** → **Run workflow** (select `test_suite`, `browser` [`Smoke`], and `mode` [`headless` / `headed`]).
- **Reports after a run completes (no local commands needed)**:
  1. Open the finished run under **Actions** in GitHub.
  2. Scroll to **Artifacts** and download:
     - **`allure-report`** — standalone single-file Allure HTML report (`index.html`, with trend history preserved across runs via `actions/cache`). Unzip and open `index.html` directly in your browser.
     - **`playwright-report`** — Playwright HTML & JUnit report (`reports/`).
     - **`allure-results`** — raw Allure result files.

### Jenkins (`Jenkinsfile`)
- Supports parameterized builds (`TEST_SUITE`, `MODE`, `NOTIFICATION_EMAIL`).
- Runs `npm ci`, `npx playwright install chrome`, executes the selected suite, and publishes **JUnit**, **Allure Report**, **Playwright HTML Report**, and archived artifacts.

---

## 10. Guide for Adding New Tests

1. **Add test data** (if needed) to the appropriate workbook in `testdata/` and close Excel before committing (so temporary `~$*.xlsx` lock files are not left behind).
2. **Create or update a Page Object** in `pages/` using Playwright role/label locators (`getByRole`, `getByPlaceholder`, `getByText`).
3. **Register any new Page Object** in `fixtures/cpcFixture.ts`.
4. **Create a spec in `tests/web/`**, importing `test` from `../../fixtures/cpcFixture` and tagging the test title with `@master` plus `@sanity`, `@regression`, or `@smoke`.
5. **Verify locally** before pushing to `development`:
   ```powershell
   npx playwright test --list --grep "@master"
   $env:CI = "1"; npx playwright test tests/web/<your-spec>.spec.ts --project=Smoke
   ```
