# CPC Playwright Framework

Playwright automation for the Canon Pinnacle Club portal.

## Setup

1. Install Node.js, then run `npm ci`.
2. Copy `.env.example` to `.env` and set only the environment values needed for your test environment.
3. Copy `testdata/CPC_logindata.template.xlsx` to `testdata/CPC_logindata.xlsx` and enter authorized test accounts locally.
4. For claim-submission tests, copy `testdata/CPC_Submit claim.template.xlsx` to `testdata/CPC_Submit claim.xlsx` and enter approved test data locally.
5. Run tests with `npm run test:master` or a targeted Playwright command.

Populated login/claim workbooks, lock files, environment files, and generated reports are excluded from Git. Never commit credentials or production data.
