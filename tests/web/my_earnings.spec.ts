import { expect } from "@playwright/test";
import path from "node:path";
import { test } from "../../fixtures/cpcFixture";
import { DataProvider } from "../../utils/DataReader";

const appUrl =
  process.env.WEB_APP_URL ?? "https://cpc-portal-cloned.prm-uat.com/login";
const [headers = [], ...rows] = DataProvider.readExcel(
  path.resolve("testdata/CPC_logindata.xlsx"),
) as unknown[][];
const columnIndex = (name: string): number =>
  headers.findIndex(
    (header) => String(header).trim().toLowerCase() === name.toLowerCase(),
  );

function getLoginCredentials(testCase: string): {
  username: string;
  password: string;
} {
  const caseColumn = columnIndex("Testcases");
  const usernameColumn = columnIndex("username");
  const passwordColumn = columnIndex("password");
  const loginRow = rows.find(
    (row) =>
      String(row[caseColumn] ?? "").trim().toUpperCase() ===
      testCase.toUpperCase(),
  );

  if (!loginRow) {
    throw new Error(
      `${testCase} login data was not found in CPC_logindata.xlsx.`,
    );
  }

  const username = String(loginRow[usernameColumn] ?? "").trim();
  const password = String(loginRow[passwordColumn] ?? "").trim();
  if (!username || !password) {
    throw new Error(`${testCase} must include a username and password.`);
  }

  return { username, password };
}

test("TC016 - View My Earnings and log out @web @master @regression", async ({
  cpcPage,
  myEarningsPage,
  page,
}) => {
  const { username, password } = getLoginCredentials("TC016");

  await cpcPage.openLoginPage(appUrl);
  await cpcPage.login(username, password);
  await expect(page).toHaveURL(/\/dashboard$/);

  await myEarningsPage.openFromReportsMenu();
  await expect(page).toHaveURL(/\/report\/myearnings$/);
  await expect(myEarningsPage.heading()).toBeVisible();

  await cpcPage.logout();
  await expect(page).toHaveURL(/\/logout$/);
  await expect(
    page.getByRole("heading", { name: "You've Successfully Logged Out" }),
  ).toBeVisible();
});
