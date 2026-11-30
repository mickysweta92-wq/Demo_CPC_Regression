# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: web\claims_submitted.spec.ts >> TC015 - View claim details and log out as ITA Admin @web @master @smoke
- Location: tests\web\claims_submitted.spec.ts:83:1

# Error details

```
Error: expect(page).toHaveURL(expected) failed

Expected pattern: /\/dashboard$/
Received string:  "https://cpc-portal-cloned.prm-uat.com/login"
Timeout: 5000ms

Call log:
  - Expect "toHaveURL" with timeout 5000ms
    14 × locator resolved to <html lang="en" data-beasties-container="" class="w-mod-ix w-mod-js wf-roboto-i4-active wf-roboto-i7-active wf-roboto-i8-active wf-roboto-n8-active wf-roboto-n5-active wf-roboto-n6-active wf-roboto-n4-active wf-roboto-n3-active wf-roboto-n7-active wf-roboto-i5-active wf-roboto-i3-active wf-roboto-i6-active wf-ubuntu-n3-active wf-ubuntu-i3-active wf-ubuntu-n4-active wf-ubuntu-i4-active wf-ubuntu-n5-active wf-ubuntu-i5-active wf-ubuntu-n7-active wf-ubuntu-i7-active wf-opensans-n7-active wf-opensans-n8…>…</html>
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
  15  | const loginRow = rows.find(
  16  |   (row) =>
  17  |     String(row[columnIndex("Testcases")] ?? "").trim() === "TC003" &&
  18  |     String(row[columnIndex("expected")] ?? "").trim().toLowerCase() ===
  19  |       "success",
  20  | );
  21  | 
  22  | function getAdminCredentials(): { username: string; password: string } {
  23  |   if (!loginRow) {
  24  |     throw new Error(
  25  |       "TC003 successful login data was not found in CPC_logindata.xlsx.",
  26  |     );
  27  |   }
  28  | 
  29  |   const username = String(loginRow[columnIndex("username")] ?? "");
  30  |   const password = String(loginRow[columnIndex("password")] ?? "");
  31  |   if (!username || !password) {
  32  |     throw new Error("TC003 must include a username and password.");
  33  |   }
  34  | 
  35  |   return { username, password };
  36  | }
  37  | 
  38  | test("TC014 - View the Claims Submitted report as ITA Admin @web @master @smoke", async ({
  39  |   cpcPage,
  40  |   claimsSubmittedPage,
  41  |   page,
  42  | }) => {
  43  |   const { username, password } = getAdminCredentials();
  44  |   await cpcPage.openLoginPage(appUrl);
  45  |   await cpcPage.login(username, password);
  46  |   await expect(page).toHaveURL(/\/dashboard$/);
  47  | 
  48  |   await claimsSubmittedPage.openFromReportsMenu();
  49  |   await expect(page).toHaveURL(/\/claim\/submittedclaims$/);
  50  |   await expect(claimsSubmittedPage.heading()).toBeVisible();
  51  | 
  52  |   await expect(page.getByText("From Date", { exact: true })).toBeVisible();
  53  |   await expect(page.getByText("To Date", { exact: true })).toBeVisible();
  54  |   await expect(claimsSubmittedPage.dateField(0)).toBeVisible();
  55  |   await expect(claimsSubmittedPage.dateField(1)).toBeVisible();
  56  |   await expect(claimsSubmittedPage.filterLabel("Product Group")).toBeVisible();
  57  |   await expect(claimsSubmittedPage.filterLabel("Claim Status")).toBeVisible();
  58  |   await expect(claimsSubmittedPage.filterLabel("Product")).toBeVisible();
  59  |   await expect(claimsSubmittedPage.filterSelect(0)).toBeVisible();
  60  |   await expect(claimsSubmittedPage.filterSelect(1)).toBeVisible();
  61  |   await expect(claimsSubmittedPage.filterSelect(2)).toBeVisible();
  62  |   await expect(claimsSubmittedPage.filterField("Serial Number")).toBeVisible();
  63  |   await expect(claimsSubmittedPage.filterField("Claim Number")).toBeVisible();
  64  |   await expect(claimsSubmittedPage.actionButton("Clear Filter")).toBeVisible();
  65  |   await expect(claimsSubmittedPage.actionButton("Apply Filter")).toBeVisible();
  66  |   await expect(claimsSubmittedPage.actionButton("Export Excel")).toBeVisible();
  67  | 
  68  |   for (const column of [
  69  |     "Submitted Date",
  70  |     "Claim Number",
  71  |     "Product Group",
  72  |     "Product",
  73  |     "Serial Number",
  74  |     "Status",
  75  |     "Denial Code",
  76  |     "Month",
  77  |     "Claim Details",
  78  |   ]) {
  79  |     await expect(claimsSubmittedPage.tableHeader(column)).toBeVisible();
  80  |   }
  81  | });
  82  | 
  83  | test("TC015 - View claim details and log out as ITA Admin @web @master @smoke", async ({
  84  |   cpcPage,
  85  |   claimsSubmittedPage,
  86  |   page,
  87  | }) => {
  88  |   const { username, password } = getAdminCredentials();
  89  |   await cpcPage.openLoginPage(appUrl);
  90  |   await cpcPage.login(username, password);
> 91  |   await expect(page).toHaveURL(/\/dashboard$/);
      |                      ^ Error: expect(page).toHaveURL(expected) failed
  92  | 
  93  |   await claimsSubmittedPage.openFromReportsMenu();
  94  |   await expect(page).toHaveURL(/\/claim\/submittedclaims$/);
  95  |   await expect(claimsSubmittedPage.heading()).toBeVisible();
  96  | 
  97  |   const claimRow = claimsSubmittedPage.firstClaimRow();
  98  |   const claimNumber = (await claimRow.getByRole("cell").nth(1).innerText()).trim();
  99  |   expect(claimNumber).not.toBe("");
  100 |   await expect(claimsSubmittedPage.viewDetailsLink(claimRow)).toBeVisible();
  101 |   await claimsSubmittedPage.viewDetailsLink(claimRow).click();
  102 | 
  103 |   await expect(page).toHaveURL(/\/claim\/claimdetails\?ClaimId=/);
  104 |   await expect(claimsSubmittedPage.detailHeading()).toBeVisible();
  105 |   await expect(claimsSubmittedPage.detailField("Claim Number")).toHaveValue(
  106 |     claimNumber,
  107 |   );
  108 |   await expect(claimsSubmittedPage.detailField("Serial Number")).toBeVisible();
  109 |   await expect(
  110 |     claimsSubmittedPage.detailField("Product Family"),
  111 |   ).toBeVisible();
  112 |   await expect(claimsSubmittedPage.detailField("Status")).toBeVisible();
  113 | 
  114 |   await cpcPage.logout();
  115 |   await expect(page).toHaveURL(/\/logout$/);
  116 |   await expect(
  117 |     page.getByRole("heading", { name: "You've Successfully Logged Out" }),
  118 |   ).toBeVisible();
  119 | });
  120 | 
```