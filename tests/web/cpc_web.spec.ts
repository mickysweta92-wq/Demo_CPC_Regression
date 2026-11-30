import { expect } from "@playwright/test";
import path from "node:path";
import { DataProvider } from "../../utils/DataReader";
import { test } from "../../fixtures/cpcFixture";

type LoginCase = {
  testCase: string;
  testName: string;
  email: string;
  password: string;
  expected: "success" | "failure";
};

const appUrl =
  process.env.WEB_APP_URL ?? "https://cpc-portal-cloned.prm-uat.com/login";
const [loginHeaders = [], ...loginRows] = DataProvider.readExcel(
  path.resolve("testdata/CPC_logindata.xlsx"),
) as unknown[][];
const normalizedHeaders = loginHeaders.map((header) =>
  String(header).trim().toLowerCase(),
);
const loginCases: LoginCase[] = loginRows.flatMap((values, index) => {
  const row = Object.fromEntries(
    normalizedHeaders.map((header, column) => [header, values[column]]),
  );
  const expected = String(row.expected ?? "").trim().toLowerCase();
  if (expected !== "success" && expected !== "failure") {
    return [];
  }

  return [
    {
      testCase: String(
        row.testcases ?? row.testcase ?? row.testcaseno ?? "",
      ).trim(),
      testName: String(row.testname ?? `Workbook row ${index + 2}`),
      email: String(row.email ?? row.username ?? ""),
      password: String(row.password ?? ""),
      expected,
    },
  ];
});

function getLoginCase(testCase: string): LoginCase {
  const loginCase = loginCases.find(
    (candidate) => candidate.testCase === testCase,
  );
  if (!loginCase) {
    throw new Error(`Add ${testCase} to testdata/CPC_logindata.xlsx.`);
  }
  return loginCase;
}

test("TC001 - Login with valid credentials @TC001 @master @sanity", async ({
  cpcPage,
  page,
}) => {
  const credentials = getLoginCase("TC001");
  await cpcPage.openLoginPage(appUrl);
  await expect(
    page.getByRole("heading", { name: "Welcome to Canon Pinnacle Club" }),
  ).toBeVisible();
  await cpcPage.login(credentials.email, credentials.password);
  await expect(
    page.getByRole("heading", {
      name: /Welcome to the Canon Pinnacle Club,/,
    }),
  ).toBeVisible();
  await expect(page).toHaveURL(/\/dashboard$/);
});

test("TC003 - Logout functionality @TC003 @master @sanity", async ({
  cpcPage,
  page,
}) => {
  const successfulLoginCases = loginCases.filter(
    (loginCase) => loginCase.expected === "success",
  );
  if (
    successfulLoginCases.some(
      (loginCase) => !loginCase.email.trim() || !loginCase.password.trim(),
    )
  ) {
    throw new Error(
      "All successful users in testdata/CPC_logindata.xlsx must have a username and password.",
    );
  }
  const uniqueSuccessfulLoginCases = [
    ...new Map(
      successfulLoginCases.map(
        (loginCase): [string, LoginCase] => [
          loginCase.email.trim().toLowerCase(),
          loginCase,
        ],
      ),
    ).values(),
  ];
  if (uniqueSuccessfulLoginCases.length < 2) {
    throw new Error(
      "Add at least two distinct successful users to testdata/CPC_logindata.xlsx.",
    );
  }

  await cpcPage.openLoginPage(appUrl);
  for (const credentials of uniqueSuccessfulLoginCases) {
    await cpcPage.login(credentials.email, credentials.password);
    await expect(
      page.getByRole("heading", {
        name: /Welcome to the Canon Pinnacle Club,/,
      }),
    ).toBeVisible();

    await cpcPage.logout();
    await expect(
      page.getByRole("heading", { name: /logged out|sign out/i }),
    ).toBeVisible();
    await cpcPage.clickCanonLogo();
    await expect(page).toHaveURL(/login/i);
    await expect(
      page.getByRole("heading", { name: "Welcome to Canon Pinnacle Club" }),
    ).toBeVisible();
  }
});

test("TC004 - Search eligible products @TC004 @master @regression", async ({
  cpcPage,
  page,
}) => {
  const credentials = getLoginCase("TC004");
  await cpcPage.openLoginPage(appUrl);
  await cpcPage.login(credentials.email, credentials.password);
  await expect(
    page.getByRole("heading", {
      name: /Welcome to the Canon Pinnacle Club,/,
    }),
  ).toBeVisible();

  await cpcPage.openEligibleProducts();
  const productName = await cpcPage.getFirstEligibleProductName();
  expect(productName).not.toBe("");
  await cpcPage.searchForProduct(productName);
  await expect(page.getByText(productName, { exact: true })).toBeVisible();
});

for (const loginCase of loginCases.filter(
  (candidate) => candidate.testCase === "TC008",
)) {
  test(`TC008 - ${loginCase.testName} @TC008 @datadriven @master @regression`, async ({
    cpcPage,
    page,
  }) => {
    await cpcPage.openLoginPage(appUrl);
    await cpcPage.login(loginCase.email, loginCase.password);

    if (loginCase.expected === "success") {
      await expect(page).toHaveURL(/\/dashboard$/);
      return;
    }

    if (!loginCase.email.trim() || !loginCase.password.trim()) {
      const emptyInput = loginCase.email.trim()
        ? page.getByRole("textbox", { name: "Enter password" })
        : page.getByRole("textbox", { name: "Enter username" });
      await expect(emptyInput).toHaveJSProperty(
        "validationMessage",
        "Please fill out this field.",
      );
      return;
    }

    await expect(
      page.getByText("Invalid username or password. Please try again.", {
        exact: true,
      }),
    ).toBeVisible();
  });
}

test("TC002 - Login with invalid credentials @TC002 @master @sanity", async ({
  cpcPage,
  page,
}) => {
  const invalidCase = getLoginCase("TC002");

  await cpcPage.openLoginPage(appUrl);
  await cpcPage.login(invalidCase.email, invalidCase.password);
  await expect(
    page.getByText("Invalid username or password. Please try again.", {
      exact: true,
    }),
  ).toBeVisible();
  await expect(page.getByRole("textbox", { name: "Enter username" })).toBeVisible();
});
