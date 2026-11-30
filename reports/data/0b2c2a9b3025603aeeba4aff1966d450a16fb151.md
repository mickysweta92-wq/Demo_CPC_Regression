# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: web\claims_submitted.spec.ts >> TC014 - View the Claims Submitted report as ITA Admin @web @master @smoke
- Location: tests\web\claims_submitted.spec.ts:39:1

# Error details

```
Error: expect(page).toHaveURL(expected) failed

Expected pattern: /\/dashboard$/
Received string:  "https://cpc-portal-cloned.prm-uat.com/login"
Timeout: 5000ms

Call log:
  - Expect "toHaveURL" with timeout 5000ms
    14 × locator resolved to <html lang="en" data-beasties-container="" class="w-mod-ix w-mod-js wf-roboto-i4-active wf-roboto-i7-active wf-roboto-i8-active wf-roboto-n3-active wf-roboto-n4-active wf-roboto-n8-active wf-roboto-n7-active wf-roboto-n5-active wf-roboto-n6-active wf-roboto-i5-active wf-roboto-i3-active wf-roboto-i6-active wf-ubuntu-n3-active wf-ubuntu-i3-active wf-ubuntu-n4-active wf-ubuntu-i4-active wf-ubuntu-n5-active wf-ubuntu-i5-active wf-ubuntu-n7-active wf-ubuntu-i7-active wf-opensans-n8-active wf-opensans-n4…>…</html>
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
  6   | const appUrl =
  7   |   process.env.WEB_APP_URL ?? "https://cpc-portal-cloned.prm-uat.com/login";
  8   | const [headers = [], ...rows] = DataProvider.readExcel(
  9   |   path.resolve("testdata/CPC_logindata.xlsx"),
  10  | ) as unknown[][];
  11  | const columnIndex = (name: string): number =>
  12  |   headers.findIndex(
  13  |     (header) => String(header).trim().toLowerCase() === name.toLowerCase(),
  14  |   );
  15  | function getAdminCredentials(testCase: string): {
  16  |   username: string;
  17  |   password: string;
  18  | } {
  19  |   const loginRow = rows.find(
  20  |     (row) =>
  21  |       String(row[columnIndex("Testcases")] ?? "").trim().toUpperCase() ===
  22  |       testCase.toUpperCase(),
  23  |   );
  24  |   if (!loginRow) {
  25  |     throw new Error(
  26  |       `${testCase} login data was not found in CPC_logindata.xlsx.`,
  27  |     );
  28  |   }
  29  | 
  30  |   const username = String(loginRow[columnIndex("username")] ?? "").trim();
  31  |   const password = String(loginRow[columnIndex("password")] ?? "").trim();
  32  |   if (!username || !password) {
  33  |     throw new Error(`${testCase} must include a username and password.`);
  34  |   }
  35  | 
  36  |   return { username, password };
  37  | }
  38  | 
  39  | test("TC014 - View the Claims Submitted report as ITA Admin @web @master @smoke", async ({
  40  |   cpcPage,
  41  |   claimsSubmittedPage,
  42  |   page,
  43  | }) => {
  44  |   const { username, password } = getAdminCredentials("TC003");
  45  |   await cpcPage.openLoginPage(appUrl);
  46  |   await cpcPage.login(username, password);
> 47  |   await expect(page).toHaveURL(/\/dashboard$/);
      |                      ^ Error: expect(page).toHaveURL(expected) failed
  48  | 
  49  |   await claimsSubmittedPage.openFromReportsMenu();
  50  |   await expect(page).toHaveURL(/\/claim\/submittedclaims$/);
  51  |   await expect(claimsSubmittedPage.heading()).toBeVisible();
  52  | 
  53  |   await expect(page.getByText("From Date", { exact: true })).toBeVisible();
  54  |   await expect(page.getByText("To Date", { exact: true })).toBeVisible();
  55  |   await expect(claimsSubmittedPage.dateField(0)).toBeVisible();
  56  |   await expect(claimsSubmittedPage.dateField(1)).toBeVisible();
  57  |   await expect(claimsSubmittedPage.filterLabel("Product Group")).toBeVisible();
  58  |   await expect(claimsSubmittedPage.filterLabel("Claim Status")).toBeVisible();
  59  |   await expect(claimsSubmittedPage.filterLabel("Product")).toBeVisible();
  60  |   await expect(claimsSubmittedPage.filterSelect(0)).toBeVisible();
  61  |   await expect(claimsSubmittedPage.filterSelect(1)).toBeVisible();
  62  |   await expect(claimsSubmittedPage.filterSelect(2)).toBeVisible();
  63  |   await expect(claimsSubmittedPage.filterField("Serial Number")).toBeVisible();
  64  |   await expect(claimsSubmittedPage.filterField("Claim Number")).toBeVisible();
  65  |   await expect(claimsSubmittedPage.actionButton("Clear Filter")).toBeVisible();
  66  |   await expect(claimsSubmittedPage.actionButton("Apply Filter")).toBeVisible();
  67  |   await expect(claimsSubmittedPage.actionButton("Export Excel")).toBeVisible();
  68  | 
  69  |   for (const column of [
  70  |     "Submitted Date",
  71  |     "Claim Number",
  72  |     "Product Group",
  73  |     "Product",
  74  |     "Serial Number",
  75  |     "Status",
  76  |     "Denial Code",
  77  |     "Month",
  78  |     "Claim Details",
  79  |   ]) {
  80  |     await expect(claimsSubmittedPage.tableHeader(column)).toBeVisible();
  81  |   }
  82  | });
  83  | 
  84  | test("TC015 - View claim details and log out as Canon Admin @web @master @regression", async ({
  85  |   cpcPage,
  86  |   claimsSubmittedPage,
  87  |   page,
  88  | }) => {
  89  |   const { username, password } = getAdminCredentials("TC015");
  90  |   await cpcPage.openLoginPage(appUrl);
  91  |   await cpcPage.login(username, password);
  92  |   await expect(page).toHaveURL(/\/dashboard$/);
  93  | 
  94  |   await claimsSubmittedPage.openFromReportsMenu();
  95  |   await expect(page).toHaveURL(/\/claim\/submittedclaims$/);
  96  |   await expect(claimsSubmittedPage.heading()).toBeVisible();
  97  | 
  98  |   const claimRow = claimsSubmittedPage.firstClaimRow();
  99  |   const claimNumber = (await claimRow.getByRole("cell").nth(1).innerText()).trim();
  100 |   expect(claimNumber).not.toBe("");
  101 |   await expect(claimsSubmittedPage.viewDetailsLink(claimRow)).toBeVisible();
  102 |   await claimsSubmittedPage.viewDetailsLink(claimRow).click();
  103 | 
  104 |   await expect(page).toHaveURL(/\/claim\/claimdetails\?ClaimId=/);
  105 |   await expect(claimsSubmittedPage.detailHeading()).toBeVisible();
  106 |   await expect(claimsSubmittedPage.detailField("Claim Number")).toHaveValue(
  107 |     claimNumber,
  108 |   );
  109 |   await expect(claimsSubmittedPage.detailField("Serial Number")).toBeVisible();
  110 |   await expect(
  111 |     claimsSubmittedPage.detailField("Product Family"),
  112 |   ).toBeVisible();
  113 |   await expect(claimsSubmittedPage.detailField("Status")).toBeVisible();
  114 | 
  115 |   await cpcPage.logout();
  116 |   await expect(page).toHaveURL(/\/logout$/);
  117 |   await expect(
  118 |     page.getByRole("heading", { name: "You've Successfully Logged Out" }),
  119 |   ).toBeVisible();
  120 | });
  121 | 
```