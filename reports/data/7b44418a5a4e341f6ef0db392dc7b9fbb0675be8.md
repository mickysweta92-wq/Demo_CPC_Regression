# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: web\earnings_summary_roles.spec.ts >> TC012 - Earnings Summary for Admin @web @master @regression
- Location: tests\web\earnings_summary_roles.spec.ts:59:3

# Error details

```
Error: expect(page).toHaveURL(expected) failed

Expected pattern: /\/dashboard$/
Received string:  "https://cpc-portal-cloned.prm-uat.com/login"
Timeout: 5000ms

Call log:
  - Expect "toHaveURL" with timeout 5000ms
    14 × locator resolved to <html lang="en" data-beasties-container="" class="w-mod-ix w-mod-js wf-roboto-n4-active wf-roboto-n6-active wf-roboto-n8-active wf-roboto-n5-active wf-roboto-n3-active wf-roboto-n7-active wf-ubuntu-n3-active wf-ubuntu-i3-active wf-ubuntu-n4-active wf-ubuntu-i4-active wf-ubuntu-n5-active wf-ubuntu-i5-active wf-ubuntu-n7-active wf-opensans-n4-active wf-opensans-n3-active wf-opensans-n7-active wf-opensans-n6-active wf-opensans-n8-active wf-ubuntu-i7-active wf-opensans-i4-active wf-opensans-i6-active wf…>…</html>
       - unexpected value "https://cpc-portal-cloned.prm-uat.com/login"

```

```yaml
- img "Loading..."
- img "Logo"
- banner:
  - img "Canon"
- heading "Welcome to Canon Pinnacle Club" [level=3]
- paragraph: Please sign in to your account
- text: Username *
- textbox "Enter username": Ingrid_ITAAdmin@test.com
- text: Password *
- textbox "Enter password": Welcome@123456
- button "Sign In"
- contentinfo:
  - heading "Headquarters" [level=6]
  - paragraph: Monday–Friday, 7 a.m.–7 p.m. (CT)
  - img
  - text: 1-800-828-2840
  - paragraph: Powered by ITA Group
  - paragraph: © 2026 Canon Pinnacle Club
  - link "Privacy":
    - /url: "#"
  - text: "|"
  - link "Terms":
    - /url: "#"
- link:
  - /url: javascript:void(0);
```

# Test source

```ts
  1   | 
  2   | import { expect } from "@playwright/test";
  3   | import path from "node:path";
  4   | import { DataProvider } from "../../utils/DataReader";
  5   | import { test } from "../../fixtures/cpcFixture";
  6   | 
  7   | type RoleCase = {
  8   |   testCase: string;
  9   |   role: string;
  10  |   pageAccess: string;
  11  |   expectedSections: string[];
  12  | };
  13  | 
  14  | type LoginCase = {
  15  |   testCase: string;
  16  |   username: string;
  17  |   password: string;
  18  | };
  19  | 
  20  | const appUrl =
  21  |   process.env.WEB_APP_URL ?? "https://cpc-portal-cloned.prm-uat.com/login";
  22  | const normalizeTestCase = (value: string): string =>
  23  |   value.replace(/[^a-z0-9]/gi, "").toUpperCase();
  24  | 
  25  | function readRows(filePath: string): Array<Record<string, string>> {
  26  |   const [headers = [], ...rows] = DataProvider.readExcel(
  27  |     path.resolve(filePath),
  28  |   ) as unknown[][];
  29  |   return rows.map((row) =>
  30  |     Object.fromEntries(
  31  |       headers.map((header, index) => [
  32  |         String(header).trim().toLowerCase().replace(/\s+/g, ""),
  33  |         String(row[index] ?? "").trim(),
  34  |       ]),
  35  |     ),
  36  |   );
  37  | }
  38  | 
  39  | const roleCases = readRows("testdata/CPC_earnings_roles.xlsx").map(
  40  |   (row): RoleCase => ({
  41  |     testCase: row.testcase,
  42  |     role: row.role,
  43  |     pageAccess: row.pageaccess.toLowerCase(),
  44  |     expectedSections: row.expectedsections
  45  |       .split("|")
  46  |       .map((section) => section.trim())
  47  |       .filter(Boolean),
  48  |   }),
  49  | );
  50  | const loginCases = readRows("testdata/CPC_logindata.xlsx").map(
  51  |   (row): LoginCase => ({
  52  |     testCase: row.testcases,
  53  |     username: row.username,
  54  |     password: row.password,
  55  |   }),
  56  | );
  57  | 
  58  | for (const roleCase of roleCases) {
  59  |   test(`${roleCase.testCase} - Earnings Summary for ${roleCase.role} @web @master @regression`, async ({
  60  |     cpcPage,
  61  |     earningsSummaryPage,
  62  |     page,
  63  |   }) => {
  64  |     const loginCase = loginCases.find(
  65  |       (candidate) =>
  66  |         normalizeTestCase(candidate.testCase) ===
  67  |         normalizeTestCase(roleCase.testCase),
  68  |     );
  69  |     if (!loginCase?.username || !loginCase.password) {
  70  |       test.skip(
  71  |         true,
  72  |         `No successful login credentials found for ${roleCase.role} in CPC_logindata.xlsx.`,
  73  |       );
  74  |     }
  75  | 
  76  |     await cpcPage.openLoginPage(appUrl);
  77  |     await cpcPage.login(loginCase!.username, loginCase!.password);
  78  | 
  79  |     if (roleCase.pageAccess === "denied") {
  80  |       await expect(page).toHaveURL(/\/accessdenied$/);
  81  |       await expect(
  82  |         page.getByRole("heading", {
  83  |           name: "You don't have permission to view this page",
  84  |         }),
  85  |       ).toBeVisible();
  86  |       return;
  87  |     }
  88  | 
> 89  |     await expect(page).toHaveURL(/\/dashboard$/);
      |                        ^ Error: expect(page).toHaveURL(expected) failed
  90  |     await earningsSummaryPage.openFromInfoMenu();
  91  |     await expect(page).toHaveURL(/\/earningsummary$/);
  92  | 
  93  |     for (const section of roleCase.expectedSections) {
  94  |       const actualHeading = section.replace(/\?s MORE/, "’s MORE");
  95  |       await expect(earningsSummaryPage.heading(actualHeading).first()).toBeVisible();
  96  |     }
  97  | 
  98  |     await cpcPage.logout();
  99  |     await expect(
  100 |       page.getByRole("heading", { name: /logged out|sign out/i }),
  101 |     ).toBeVisible();
  102 |   });
  103 | }
  104 | 
```