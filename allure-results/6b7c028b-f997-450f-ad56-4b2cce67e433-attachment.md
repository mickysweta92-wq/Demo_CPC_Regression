# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: web\earnings_summary.spec.ts >> TC009 - View the earnings summary page @web @master @smoke
- Location: tests\web\earnings_summary.spec.ts:21:1

# Error details

```
Error: expect(page).toHaveURL(expected) failed

Expected pattern: /\/dashboard$/
Received string:  "https://cpc-portal-cloned.prm-uat.com/login"
Timeout: 5000ms

Call log:
  - Expect "toHaveURL" with timeout 5000ms
    14 × locator resolved to <html lang="en" data-beasties-container="" class="w-mod-ix w-mod-js wf-roboto-n4-active wf-roboto-n5-active wf-roboto-n3-active wf-roboto-n7-active wf-roboto-n8-active wf-roboto-n6-active wf-ubuntu-n3-active wf-ubuntu-i3-active wf-ubuntu-n4-active wf-ubuntu-i4-active wf-ubuntu-n5-active wf-ubuntu-i5-active wf-ubuntu-n7-active wf-ubuntu-i7-active wf-opensans-n3-active wf-opensans-n6-active wf-opensans-n4-active wf-opensans-n7-active wf-opensans-n8-active wf-opensans-i3-active wf-opensans-i4-active wf…>…</html>
       - unexpected value "https://cpc-portal-cloned.prm-uat.com/login"

```

```yaml
- dialog:
  - text: Too many failed login attempts. Please try again after 60 seconds.
  - button "OK"
```

# Test source

```ts
  1  | import { expect } from "@playwright/test";
  2  | import path from "node:path";
  3  | import { DataProvider } from "../../utils/DataReader";
  4  | import { test } from "../../fixtures/cpcFixture";
  5  | 
  6  | const appUrl =
  7  |   process.env.WEB_APP_URL ?? "https://cpc-portal-cloned.prm-uat.com/login";
  8  | const [headers = [], ...rows] = DataProvider.readExcel(
  9  |   path.resolve("testdata/CPC_logindata.xlsx"),
  10 | ) as unknown[][];
  11 | const columnIndex = (name: string): number =>
  12 |   headers.findIndex(
  13 |     (header) => String(header).trim().toLowerCase() === name.toLowerCase(),
  14 |   );
  15 | const loginRow = rows.find(
  16 |   (row) =>
  17 |     String(row[columnIndex("Testcases")] ?? "").trim() === "TC003" &&
  18 |     String(row[columnIndex("expected")] ?? "").trim().toLowerCase() === "success",
  19 | );
  20 | 
  21 | test("TC009 - View the earnings summary page @web @master @smoke", async ({
  22 |   cpcPage,
  23 |   earningsSummaryPage,
  24 |   page,
  25 | }) => {
  26 |   if (!loginRow) {
  27 |     throw new Error("TC003 successful login data was not found in CPC_logindata.xlsx.");
  28 |   }
  29 | 
  30 |   const username = String(loginRow[columnIndex("username")] ?? "");
  31 |   const password = String(loginRow[columnIndex("password")] ?? "");
  32 |   if (!username || !password) {
  33 |     throw new Error("TC003 must include a username and password.");
  34 |   }
  35 | 
  36 |   await cpcPage.openLoginPage(appUrl);
  37 |   await cpcPage.login(username, password);
> 38 |   await expect(page).toHaveURL(/\/dashboard$/);
     |                      ^ Error: expect(page).toHaveURL(expected) failed
  39 | 
  40 |   await earningsSummaryPage.openFromInfoMenu();
  41 |   await expect(page).toHaveURL(/\/earningsummary$/);
  42 |   await expect(earningsSummaryPage.heading("Earning Summary")).toBeVisible();
  43 |   await expect(
  44 |     earningsSummaryPage.heading("Important Dates"),
  45 |   ).toBeVisible();
  46 |   await expect(
  47 |     earningsSummaryPage.heading("Option For Weekly Payouts").first(),
  48 |   ).toBeVisible();
  49 |   await expect(
  50 |     earningsSummaryPage.heading("YOUR Rewards. YOUR Way."),
  51 |   ).toBeVisible();
  52 |   await expect(
  53 |     earningsSummaryPage.text("Monthly Claim Entry Deadline"),
  54 |   ).toBeVisible();
  55 |   await expect(
  56 |     earningsSummaryPage.text("Prepaid Mastercard Load"),
  57 |   ).toBeVisible();
  58 |   await expect(earningsSummaryPage.programGuideLink()).toBeVisible();
  59 | });
  60 | 
```