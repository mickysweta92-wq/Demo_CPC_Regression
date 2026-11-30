# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: web\earnings_summary_roles.spec.ts >> TC012 - Earnings Summary for Admin @web @master @regression
- Location: tests\web\earnings_summary_roles.spec.ts:62:3

# Error details

```
Error: expect(page).toHaveURL(expected) failed

Expected pattern: /\/dashboard$/
Received string:  "https://cpc-portal-cloned.prm-uat.com/login"
Timeout: 5000ms

Call log:
  - Expect "toHaveURL" with timeout 5000ms
    14 × locator resolved to <html lang="en" data-beasties-container="" class="w-mod-ix w-mod-js wf-roboto-i4-active wf-roboto-i7-active wf-roboto-i8-active wf-roboto-n3-active wf-roboto-n6-active wf-roboto-n5-active wf-roboto-n7-active wf-roboto-n8-active wf-roboto-n4-active wf-roboto-i3-active wf-roboto-i5-active wf-roboto-i6-active wf-ubuntu-n3-active wf-ubuntu-i3-active wf-ubuntu-n4-active wf-ubuntu-i4-active wf-ubuntu-n5-active wf-ubuntu-i5-active wf-ubuntu-n7-active wf-ubuntu-i7-active wf-opensans-n3-active wf-opensans-n6…>…</html>
       - unexpected value "https://cpc-portal-cloned.prm-uat.com/login"

```

```yaml
- dialog:
  - text: Too many failed login attempts. Please try again after 60 seconds.
  - button "OK"
```

# Test source

```ts
  1   | import { expect } from "@playwright/test";
  2   | import path from "node:path";
  3   | import { DataProvider } from "../../utils/DataReader";
  4   | import { test } from "../../fixtures/cpcFixture";
  5   | 
  6   | type RoleCase = {
  7   |   testCase: string;
  8   |   role: string;
  9   |   accountTestCase: string;
  10  |   pageAccess: string;
  11  |   expectedSections: string[];
  12  | };
  13  | 
  14  | type LoginCase = {
  15  |   testCase: string;
  16  |   username: string;
  17  |   password: string;
  18  |   expected: string;
  19  | };
  20  | 
  21  | const appUrl =
  22  |   process.env.WEB_APP_URL ?? "https://cpc-portal-cloned.prm-uat.com/login";
  23  | const normalizeTestCase = (value: string): string =>
  24  |   value.replace(/[^a-z0-9]/gi, "").toUpperCase();
  25  | 
  26  | function readRows(filePath: string): Array<Record<string, string>> {
  27  |   const [headers = [], ...rows] = DataProvider.readExcel(
  28  |     path.resolve(filePath),
  29  |   ) as unknown[][];
  30  |   return rows.map((row) =>
  31  |     Object.fromEntries(
  32  |       headers.map((header, index) => [
  33  |         String(header).trim().toLowerCase().replace(/\s+/g, ""),
  34  |         String(row[index] ?? "").trim(),
  35  |       ]),
  36  |     ),
  37  |   );
  38  | }
  39  | 
  40  | const roleCases = readRows("testdata/CPC_earnings_roles.xlsx").map(
  41  |   (row): RoleCase => ({
  42  |     testCase: row.testcase,
  43  |     role: row.role,
  44  |     accountTestCase: row.accounttestcase,
  45  |     pageAccess: row.pageaccess.toLowerCase(),
  46  |     expectedSections: row.expectedsections
  47  |       .split("|")
  48  |       .map((section) => section.trim())
  49  |       .filter(Boolean),
  50  |   }),
  51  | );
  52  | const loginCases = readRows("testdata/CPC_logindata.xlsx").map(
  53  |   (row): LoginCase => ({
  54  |     testCase: row.testcases,
  55  |     username: row.username,
  56  |     password: row.password,
  57  |     expected: row.expected.toLowerCase(),
  58  |   }),
  59  | );
  60  | 
  61  | for (const roleCase of roleCases) {
  62  |   test(`${roleCase.testCase} - Earnings Summary for ${roleCase.role} @web @master @regression`, async ({
  63  |     cpcPage,
  64  |     earningsSummaryPage,
  65  |     page,
  66  |   }) => {
  67  |     if (!roleCase.accountTestCase) {
  68  |       test.skip(
  69  |         true,
  70  |         `Add a valid ${roleCase.role} account test-case ID to CPC_earnings_roles.xlsx.`,
  71  |       );
  72  |     }
  73  | 
  74  |     const loginCase = loginCases.find(
  75  |       (candidate) =>
  76  |         normalizeTestCase(candidate.testCase) ===
  77  |           normalizeTestCase(roleCase.accountTestCase) &&
  78  |         candidate.expected === "success",
  79  |     );
  80  |     if (!loginCase?.username || !loginCase.password) {
  81  |       test.skip(
  82  |         true,
  83  |         `No successful login credentials found for ${roleCase.role} in CPC_logindata.xlsx.`,
  84  |       );
  85  |     }
  86  | 
  87  |     await cpcPage.openLoginPage(appUrl);
  88  |     await cpcPage.login(loginCase!.username, loginCase!.password);
  89  | 
  90  |     if (roleCase.pageAccess === "denied") {
  91  |       await expect(page).toHaveURL(/\/accessdenied$/);
  92  |       await expect(
  93  |         page.getByRole("heading", {
  94  |           name: "You don't have permission to view this page",
  95  |         }),
  96  |       ).toBeVisible();
  97  |       return;
  98  |     }
  99  | 
> 100 |     await expect(page).toHaveURL(/\/dashboard$/);
      |                        ^ Error: expect(page).toHaveURL(expected) failed
  101 |     await earningsSummaryPage.openFromInfoMenu();
  102 |     await expect(page).toHaveURL(/\/earningsummary$/);
  103 | 
  104 |     for (const section of roleCase.expectedSections) {
  105 |       const actualHeading = section.replace(/\?s MORE/, "’s MORE");
  106 |       await expect(earningsSummaryPage.heading(actualHeading).first()).toBeVisible();
  107 |     }
  108 | 
  109 |     await cpcPage.logout();
  110 |     await expect(
  111 |       page.getByRole("heading", { name: /logged out|sign out/i }),
  112 |     ).toBeVisible();
  113 |   });
  114 | }
  115 | 
```