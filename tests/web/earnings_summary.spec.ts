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
const loginRow = rows.find(
  (row) =>
    String(row[columnIndex("Testcases")] ?? "").trim().toUpperCase() ===
    "TC009",
);

test("TC009 - View the earnings summary page @web @master @smoke", async ({
  cpcPage,
  earningsSummaryPage,
  page,
}) => {
  if (!loginRow) {
    throw new Error("TC009 login data was not found in CPC_logindata.xlsx.");
  }

  const username = String(loginRow[columnIndex("username")] ?? "").trim();
  const password = String(loginRow[columnIndex("password")] ?? "").trim();
  if (!username || !password) {
    throw new Error("TC009 must include a username and password.");
  }

  await cpcPage.openLoginPage(appUrl);
  await cpcPage.login(username, password);
  await expect(page).toHaveURL(/\/dashboard$/);

  await earningsSummaryPage.openFromInfoMenu();
  await expect(page).toHaveURL(/\/earningsummary$/);
  await expect(earningsSummaryPage.heading("Earning Summary")).toBeVisible();
  await expect(
    earningsSummaryPage.heading("Important Dates"),
  ).toBeVisible();
  await expect(
    earningsSummaryPage.heading("Option For Weekly Payouts").first(),
  ).toBeVisible();
  await expect(
    earningsSummaryPage.heading("YOUR Rewards. YOUR Way."),
  ).toBeVisible();
  await expect(
    earningsSummaryPage.text("Monthly Claim Entry Deadline"),
  ).toBeVisible();
  await expect(
    earningsSummaryPage.text("Prepaid Mastercard Load"),
  ).toBeVisible();
  await expect(earningsSummaryPage.programGuideLink()).toBeVisible();
});
