# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: web\earnings_summary_roles.spec.ts >> TC011 - Earnings Summary for PRGCORD @web @master @regression
- Location: tests\web\earnings_summary_roles.spec.ts:64:3

# Error details

```
TypeError: Cannot read properties of undefined (reading 'toLowerCase')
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
  19  |   role: string;
  20  | };
  21  | 
  22  | const appUrl =
  23  |   process.env.WEB_APP_URL ?? "https://cpc-portal-cloned.prm-uat.com/login";
  24  | const normalizeTestCase = (value: string): string =>
  25  |   value.replace(/[^a-z0-9]/gi, "").toUpperCase();
  26  | 
  27  | function readRows(filePath: string): Array<Record<string, string>> {
  28  |   const [headers = [], ...rows] = DataProvider.readExcel(
  29  |     path.resolve(filePath),
  30  |   ) as unknown[][];
  31  |   return rows.map((row) =>
  32  |     Object.fromEntries(
  33  |       headers.map((header, index) => [
  34  |         String(header).trim().toLowerCase().replace(/\s+/g, ""),
  35  |         String(row[index] ?? "").trim(),
  36  |       ]),
  37  |     ),
  38  |   );
  39  | }
  40  | 
  41  | const roleCases = readRows("testdata/CPC_earnings_roles.xlsx").map(
  42  |   (row): RoleCase => ({
  43  |     testCase: row.testcase,
  44  |     role: row.role,
  45  |     accountTestCase: row.accounttestcase,
  46  |     pageAccess: row.pageaccess.toLowerCase(),
  47  |     expectedSections: row.expectedsections
  48  |       .split("|")
  49  |       .map((section) => section.trim())
  50  |       .filter(Boolean),
  51  |   }),
  52  | );
  53  | const loginCases = readRows("testdata/CPC_logindata.xlsx").map(
  54  |   (row): LoginCase => ({
  55  |     testCase: row.testcases,
  56  |     username: row.username,
  57  |     password: row.password,
  58  |     expected: row.expected.toLowerCase(),
  59  |     role: row.userrole,
  60  |   }),
  61  | );
  62  | 
  63  | for (const roleCase of roleCases) {
  64  |   test(`${roleCase.testCase} - Earnings Summary for ${roleCase.role} @web @master @regression`, async ({
  65  |     cpcPage,
  66  |     earningsSummaryPage,
  67  |     page,
  68  |   }) => {
  69  |     if (!roleCase.accountTestCase) {
  70  |       test.skip(
  71  |         true,
  72  |         `Add a valid ${roleCase.role} account test-case ID to CPC_earnings_roles.xlsx.`,
  73  |       );
  74  |     }
  75  | 
  76  |     const loginCase = loginCases.find(
  77  |       (candidate) =>
  78  |         normalizeTestCase(candidate.testCase) ===
  79  |           normalizeTestCase(roleCase.accountTestCase) &&
  80  |         candidate.expected === "success" &&
> 81  |         candidate.role.toLowerCase() === roleCase.role.toLowerCase(),
      |                        ^ TypeError: Cannot read properties of undefined (reading 'toLowerCase')
  82  |     );
  83  |     if (!loginCase?.username || !loginCase.password) {
  84  |       test.skip(
  85  |         true,
  86  |         `No successful login credentials found for ${roleCase.role} in CPC_logindata.xlsx.`,
  87  |       );
  88  |     }
  89  | 
  90  |     await cpcPage.openLoginPage(appUrl);
  91  |     await cpcPage.login(loginCase!.username, loginCase!.password);
  92  | 
  93  |     if (roleCase.pageAccess === "denied") {
  94  |       await expect(page).toHaveURL(/\/accessdenied$/);
  95  |       await expect(
  96  |         page.getByRole("heading", {
  97  |           name: "You don't have permission to view this page",
  98  |         }),
  99  |       ).toBeVisible();
  100 |       return;
  101 |     }
  102 | 
  103 |     await expect(page).toHaveURL(/\/dashboard$/);
  104 |     await earningsSummaryPage.openFromInfoMenu();
  105 |     await expect(page).toHaveURL(/\/earningsummary$/);
  106 | 
  107 |     for (const section of roleCase.expectedSections) {
  108 |       const actualHeading = section.replace(/\?s MORE/, "’s MORE");
  109 |       await expect(earningsSummaryPage.heading(actualHeading).first()).toBeVisible();
  110 |     }
  111 | 
  112 |     await cpcPage.logout();
  113 |     await expect(
  114 |       page.getByRole("heading", { name: /logged out|sign out/i }),
  115 |     ).toBeVisible();
  116 |   });
  117 | }
  118 | 
```