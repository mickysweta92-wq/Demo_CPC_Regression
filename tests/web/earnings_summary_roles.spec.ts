
import { expect } from "@playwright/test";
import path from "node:path";
import { DataProvider } from "../../utils/DataReader";
import { test } from "../../fixtures/cpcFixture";

type RoleCase = {
  testCase: string;
  role: string;
  pageAccess: string;
  expectedSections: string[];
};

type LoginCase = {
  testCase: string;
  username: string;
  password: string;
};

const appUrl =
  process.env.WEB_APP_URL ?? "https://cpc-portal-cloned.prm-uat.com/login";
const normalizeTestCase = (value: string): string =>
  value.replace(/[^a-z0-9]/gi, "").toUpperCase();

function readRows(filePath: string): Array<Record<string, string>> {
  const [headers = [], ...rows] = DataProvider.readExcel(
    path.resolve(filePath),
  ) as unknown[][];
  return rows.map((row) =>
    Object.fromEntries(
      headers.map((header, index) => [
        String(header).trim().toLowerCase().replace(/\s+/g, ""),
        String(row[index] ?? "").trim(),
      ]),
    ),
  );
}

const roleCases = readRows("testdata/CPC_earnings_roles.xlsx").map(
  (row): RoleCase => ({
    testCase: row.testcase,
    role: row.role,
    pageAccess: row.pageaccess.toLowerCase(),
    expectedSections: row.expectedsections
      .split("|")
      .map((section) => section.trim())
      .filter(Boolean),
  }),
);
const loginCases = readRows("testdata/CPC_logindata.xlsx").map(
  (row): LoginCase => ({
    testCase: row.testcases,
    username: row.username,
    password: row.password,
  }),
);

for (const roleCase of roleCases) {
  test(`${roleCase.testCase} - Earnings Summary for ${roleCase.role} @web @master @regression`, async ({
    cpcPage,
    earningsSummaryPage,
    page,
  }) => {
    const loginCase = loginCases.find(
      (candidate) =>
        normalizeTestCase(candidate.testCase) ===
        normalizeTestCase(roleCase.testCase),
    );
    if (!loginCase?.username || !loginCase.password) {
      test.skip(
        true,
        `No successful login credentials found for ${roleCase.role} in CPC_logindata.xlsx.`,
      );
    }

    await cpcPage.openLoginPage(appUrl);
    await cpcPage.login(loginCase!.username, loginCase!.password);

    if (roleCase.pageAccess === "denied") {
      await expect(page).toHaveURL(/\/accessdenied$/);
      await expect(
        page.getByRole("heading", {
          name: "You don't have permission to view this page",
        }),
      ).toBeVisible();
      return;
    }

    await expect(page).toHaveURL(/\/dashboard$/);
    await earningsSummaryPage.openFromInfoMenu();
    await expect(page).toHaveURL(/\/earningsummary$/);

    for (const section of roleCase.expectedSections) {
      const actualHeading = section.replace(/\?s MORE/, "’s MORE");
      await expect(earningsSummaryPage.heading(actualHeading).first()).toBeVisible();
    }

    await cpcPage.logout();
    await expect(
      page.getByRole("heading", { name: /logged out|sign out/i }),
    ).toBeVisible();
  });
}
