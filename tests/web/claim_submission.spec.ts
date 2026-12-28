import { expect } from "@playwright/test";
import path from "node:path";
import { test } from "../../fixtures/cpcFixture";
import { DataProvider } from "../../utils/DataReader";

type WorkbookRow = Record<string, string>;

const appUrl =
  process.env.WEB_APP_URL ?? "https://cpc-portal-cloned.prm-uat.com/login";

function readWorkbookRows(filePath: string): WorkbookRow[] {
  const [headers = [], ...rows] = DataProvider.readExcel(
    path.resolve(filePath),
  ) as unknown[][];
  return rows.map((row) =>
    Object.fromEntries(
      headers.map((header, index) => [
        String(header).replace(/[^a-z0-9]/gi, "").toLowerCase(),
        String(row[index] ?? "").trim(),
      ]),
    ),
  );
}

const loginCases = readWorkbookRows("testdata/CPC_logindata.xlsx");
const claimDataRows = readWorkbookRows("testdata/CPC_Submit claim.xlsx");

function requireRowValue(row: WorkbookRow | undefined, column: string): string {
  const value = row?.[column.replace(/[^a-z0-9]/gi, "").toLowerCase()];
  if (!value) {
    throw new Error(
      `The ${column} value is missing from the CPC test-data workbook.`,
    );
  }
  return value;
}

test("TC016 - Submit a sales claim as PRGCORD @web @master @regression", async ({
  cpcPage,
  claimSubmissionPage,
  claimsSubmittedPage,
  page,
}) => {
  const loginCase = loginCases.find(
    (row) =>
      row.testcases?.replace(/[^a-z0-9]/gi, "").toUpperCase() === "TC001",
  );
  if (loginCase?.expected.toLowerCase() !== "success") {
    throw new Error(
      "TC001 successful PRGCORD login data was not found in CPC_logindata.xlsx.",
    );
  }
  const claimData = claimDataRows[0];
  if (!claimData) {
    throw new Error("No claim submission row was found in CPC_Submit claim.xlsx.");
  }

  await cpcPage.openLoginPage(appUrl);
  await cpcPage.login(
    requireRowValue(loginCase, "username"),
    requireRowValue(loginCase, "password"),
  );
  await expect(page).toHaveURL(/\/dashboard$/);

  await claimSubmissionPage.openFromOperationsMenu();
  await expect(page).toHaveURL(/\/claim$/);
  await expect(claimSubmissionPage.heading("Claim Details")).toBeVisible();
  await expect(
    claimSubmissionPage.heading("Claim Details & Product Information"),
  ).toBeVisible();

  await claimSubmissionPage.selectWorkbookOption(
    1,
    requireRowValue(claimData, "Sales Representative"),
  );
  await claimSubmissionPage.selectWorkbookOption(
    4,
    requireRowValue(claimData, "Product Family"),
  );
  await claimSubmissionPage.selectWorkbookOption(
    5,
    requireRowValue(claimData, "Product Name"),
  );
  await claimSubmissionPage.selectWorkbookOption(
    6,
    requireRowValue(claimData, "Industry"),
  );
  await claimSubmissionPage.selectWorkbookOption(
    7,
    requireRowValue(claimData, "Placement Type"),
  );
  const baseSerial = requireRowValue(claimData, "Serial No").replace(/[^a-z0-9]/gi, "");
  const serialNumber = `${(baseSerial || "SN").slice(0, 2)}${Date.now().toString(36).slice(-6).toUpperCase()}`;
  await claimSubmissionPage.serialNumberField().fill(serialNumber);
  await claimSubmissionPage.poNumberField().fill(
    requireRowValue(claimData, "Po Number"),
  );

  const validationError = claimSubmissionPage.serialValidationErrorDialog();
  if (await validationError.isVisible()) {
    await expect(validationError).toContainText(
      "Unable to validate serial number. Please try again.",
    );
    await validationError
      .getByRole("button", { name: "OK", exact: true })
      .click();
    await expect(validationError).toBeHidden();
  }

  await claimSubmissionPage.submitButton().click();

  const successDialog = claimSubmissionPage.successDialog();
  await expect(successDialog).toBeVisible();
  await expect(successDialog).toContainText("Claim submitted successfully!");
  await successDialog.getByRole("button", { name: "OK", exact: true }).click();
  await expect(successDialog).toBeHidden();

  await claimsSubmittedPage.openFromReportsMenu();
  await expect(page).toHaveURL(/\/claim\/submittedclaims$/);
  await expect(claimsSubmittedPage.heading()).toBeVisible();
  await claimsSubmittedPage.filterField("Serial Number").fill(serialNumber);
  await claimsSubmittedPage.actionButton("Apply Filter").click();

  const submittedClaimRow = claimsSubmittedPage.claimRow(serialNumber);
  await expect(submittedClaimRow).toBeVisible();
  const claimNumber = (await claimsSubmittedPage
    .claimNumberCell(submittedClaimRow)
    .innerText()).trim();
  expect(claimNumber).not.toBe("");

  await claimsSubmittedPage.filterByClaimNumber(claimNumber);
  await expect(claimsSubmittedPage.claimRow(claimNumber)).toBeVisible();
});

