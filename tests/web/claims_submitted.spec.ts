import { expect } from "@playwright/test";
import path from "node:path";
import { DataProvider } from "../../utils/DataReader";
import { test } from "../../fixtures/cpcFixture";

const appUrl =
  process.env.WEB_APP_URL ?? "https://cpc-portal-cloned.prm-uat.com/login";
const [headers = [], ...rows] = DataProvider.readExcel(
  path.resolve("testdata/CPC_logindata.xlsx"),
) as unknown[][];
const columnIndex = (name: string): number =>
  headers.findIndex(
    (header) => String(header).trim().toLowerCase() === name.toLowerCase(),
  );
function getAdminCredentials(testCase: string): {
  username: string;
  password: string;
} {
  const loginRow = rows.find(
    (row) =>
      String(row[columnIndex("Testcases")] ?? "").trim().toUpperCase() ===
      testCase.toUpperCase(),
  );
  if (!loginRow) {
    throw new Error(
      `${testCase} login data was not found in CPC_logindata.xlsx.`,
    );
  }

  const username = String(loginRow[columnIndex("username")] ?? "").trim();
  const password = String(loginRow[columnIndex("password")] ?? "").trim();
  if (!username || !password) {
    throw new Error(`${testCase} must include a username and password.`);
  }

  return { username, password };
}

test("TC014 - View the Claims Submitted report as ITA Admin @web @master @smoke", async ({
  cpcPage,
  claimsSubmittedPage,
  page,
}) => {
  const { username, password } = getAdminCredentials("TC003");
  await cpcPage.openLoginPage(appUrl);
  await cpcPage.login(username, password);
  await expect(page).toHaveURL(/\/dashboard$/);

  await claimsSubmittedPage.openFromReportsMenu();
  await expect(page).toHaveURL(/\/claim\/submittedclaims$/);
  await expect(claimsSubmittedPage.heading()).toBeVisible();

  await expect(page.getByText("From Date", { exact: true })).toBeVisible();
  await expect(page.getByText("To Date", { exact: true })).toBeVisible();
  await expect(claimsSubmittedPage.dateField(0)).toBeVisible();
  await expect(claimsSubmittedPage.dateField(1)).toBeVisible();
  await expect(claimsSubmittedPage.filterLabel("Product Group")).toBeVisible();
  await expect(claimsSubmittedPage.filterLabel("Claim Status")).toBeVisible();
  await expect(claimsSubmittedPage.filterLabel("Product")).toBeVisible();
  await expect(claimsSubmittedPage.filterSelect(0)).toBeVisible();
  await expect(claimsSubmittedPage.filterSelect(1)).toBeVisible();
  await expect(claimsSubmittedPage.filterSelect(2)).toBeVisible();
  await expect(claimsSubmittedPage.filterField("Serial Number")).toBeVisible();
  await expect(claimsSubmittedPage.filterField("Claim Number")).toBeVisible();
  await expect(claimsSubmittedPage.actionButton("Clear Filter")).toBeVisible();
  await expect(claimsSubmittedPage.actionButton("Apply Filter")).toBeVisible();
  await expect(claimsSubmittedPage.actionButton("Export Excel")).toBeVisible();

  for (const column of [
    "Submitted Date",
    "Claim Number",
    "Product Group",
    "Product",
    "Serial Number",
    "Status",
    "Denial Code",
    "Month",
    "Claim Details",
  ]) {
    await expect(claimsSubmittedPage.tableHeader(column)).toBeVisible();
  }
});

test("TC015 - View claim details and log out as Canon Admin @web @master @regression", async ({
  cpcPage,
  claimsSubmittedPage,
  page,
}) => {
  const { username, password } = getAdminCredentials("TC015");
  await cpcPage.openLoginPage(appUrl);
  await cpcPage.login(username, password);
  await expect(page).toHaveURL(/\/dashboard$/);

  await claimsSubmittedPage.openFromReportsMenu();
  await expect(page).toHaveURL(/\/claim\/submittedclaims$/);
  await expect(claimsSubmittedPage.heading()).toBeVisible();

  const claimRow = claimsSubmittedPage.firstClaimRow();
  const claimNumber = (await claimRow.getByRole("cell").nth(1).innerText()).trim();
  expect(claimNumber).not.toBe("");
  await expect(claimsSubmittedPage.viewDetailsLink(claimRow)).toBeVisible();
  await claimsSubmittedPage.viewDetailsLink(claimRow).click();

  await expect(page).toHaveURL(/\/claim\/claimdetails\?ClaimId=/);
  await expect(claimsSubmittedPage.detailHeading()).toBeVisible();
  await expect(claimsSubmittedPage.detailField("Claim Number")).toHaveValue(
    claimNumber,
  );
  await expect(claimsSubmittedPage.detailField("Serial Number")).toBeVisible();
  await expect(
    claimsSubmittedPage.detailField("Product Family"),
  ).toBeVisible();
  await expect(claimsSubmittedPage.detailField("Status")).toBeVisible();

  await cpcPage.logout();
  await expect(page).toHaveURL(/\/logout$/);
  await expect(
    page.getByRole("heading", { name: "You've Successfully Logged Out" }),
  ).toBeVisible();
});
