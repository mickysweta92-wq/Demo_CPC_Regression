# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: web\cpc_web.spec.ts >> TC004 - Search eligible products @TC004 @master @smoke
- Location: tests\web\cpc_web.spec.ts:96:1

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('heading', { name: /Welcome to the Canon Pinnacle Club,/ })
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByRole('heading', { name: /Welcome to the Canon Pinnacle Club,/ }) with timeout 5000ms
  - waiting for getByRole('heading', { name: /Welcome to the Canon Pinnacle Club,/ })

```

```yaml
- img "Loading..."
- img "Logo"
- banner:
  - img "Canon"
- heading "Welcome to Canon Pinnacle Club" [level=3]
- paragraph: Please sign in to your account
- text: Username *
- textbox "Enter username": Avi_SREP1@test.com
- text: Password *
- textbox "Enter password": Welcome@123456
- button "Sign In"
- text: Invalid username or password. Please try again.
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
  7   |   testCase: string;
  8   |   testName: string;
  9   |   email: string;
  10  |   password: string;
  11  |   expected: "success" | "failure";
  12  | };
  13  | 
  14  | const appUrl =
  15  |   process.env.WEB_APP_URL ?? "https://cpc-portal-cloned.prm-uat.com/login";
  16  | const [loginHeaders = [], ...loginRows] = DataProvider.readExcel(
  17  |   path.resolve("testdata/CPC_logindata.xlsx"),
  18  | ) as unknown[][];
  19  | const normalizedHeaders = loginHeaders.map((header) =>
  20  |   String(header).trim().toLowerCase(),
  21  | );
  22  | const loginCases: LoginCase[] = loginRows.flatMap((values, index) => {
  23  |   const row = Object.fromEntries(
  24  |     normalizedHeaders.map((header, column) => [header, values[column]]),
  25  |   );
  26  |   const expected = String(row.expected ?? "").trim().toLowerCase();
  27  |   if (expected !== "success" && expected !== "failure") {
  28  |     return [];
  29  |   }
  30  | 
  31  |   return [
  32  |     {
  33  |       testCase: String(
  34  |         row.testcases ?? row.testcase ?? row.testcaseno ?? "",
  35  |       ).trim(),
  36  |       testName: String(row.testname ?? `Workbook row ${index + 2}`),
  37  |       email: String(row.email ?? row.username ?? ""),
  38  |       password: String(row.password ?? ""),
  39  |       expected,
  40  |     },
  41  |   ];
  42  | });
  43  | 
  44  | function getLoginCase(testCase: string): LoginCase {
  45  |   const loginCase = loginCases.find(
  46  |     (candidate) => candidate.testCase === testCase,
  47  |   );
  48  |   if (!loginCase) {
  49  |     throw new Error(`Add ${testCase} to testdata/CPC_logindata.xlsx.`);
  50  |   }
  51  |   return loginCase;
  52  | }
  53  | 
  54  | test("TC001 - Login with valid credentials @TC001 @master @sanity", async ({
  55  |   cpcPage,
  56  |   page,
  57  | }) => {
  58  |   const credentials = getLoginCase("TC001");
  59  |   await cpcPage.openLoginPage(appUrl);
  60  |   await expect(
  61  |     page.getByRole("heading", { name: "Welcome to Canon Pinnacle Club" }),
  62  |   ).toBeVisible();
  63  |   await cpcPage.login(credentials.email, credentials.password);
  64  |   await expect(
  65  |     page.getByRole("heading", {
  66  |       name: /Welcome to the Canon Pinnacle Club,/,
  67  |     }),
  68  |   ).toBeVisible();
  69  |   await expect(page).toHaveURL(/\/dashboard$/);
  70  | });
  71  | 
  72  | test("TC003 - Logout functionality @TC003 @master @sanity", async ({
  73  |   cpcPage,
  74  |   page,
  75  | }) => {
  76  |   const credentials = getLoginCase("TC003");
  77  |   await cpcPage.openLoginPage(appUrl);
  78  |   await cpcPage.login(credentials.email, credentials.password);
  79  |   await expect(
  80  |     page.getByRole("heading", {
  81  |       name: /Welcome to the Canon Pinnacle Club,/,
  82  |     }),
  83  |   ).toBeVisible();
  84  | 
  85  |   await cpcPage.logout();
  86  |   await expect(
  87  |     page.getByRole("heading", { name: /logged out|sign out/i }),
  88  |   ).toBeVisible();
  89  |   await cpcPage.clickCanonLogo();
  90  |   await expect(page).toHaveURL(/login/i);
  91  |   await expect(
  92  |     page.getByRole("heading", { name: "Welcome to Canon Pinnacle Club" }),
  93  |   ).toBeVisible();
  94  | });
  95  | 
  96  | test("TC004 - Search eligible products @TC004 @master @smoke", async ({
  97  |   cpcPage,
  98  |   page,
  99  | }) => {
  100 |   const credentials = getLoginCase("TC004");
  101 |   await cpcPage.openLoginPage(appUrl);
  102 |   await cpcPage.login(credentials.email, credentials.password);
  103 |   await expect(
  104 |     page.getByRole("heading", {
  105 |       name: /Welcome to the Canon Pinnacle Club,/,
  106 |     }),
> 107 |   ).toBeVisible();
      |     ^ Error: expect(locator).toBeVisible() failed
  108 | 
  109 |   await cpcPage.openEligibleProducts();
  110 |   const productName = await cpcPage.getFirstEligibleProductName();
  111 |   expect(productName).not.toBe("");
  112 |   await cpcPage.searchForProduct(productName);
  113 |   await expect(page.getByText(productName, { exact: true })).toBeVisible();
  114 | });
  115 | 
  116 | for (const loginCase of loginCases.filter(
  117 |   (candidate) => candidate.testCase === "TC008",
  118 | )) {
  119 |   test(`TC008 - ${loginCase.testName} @TC008 @datadriven @master @smoke`, async ({
  120 |     cpcPage,
  121 |     page,
  122 |   }) => {
  123 |     await cpcPage.openLoginPage(appUrl);
  124 |     await cpcPage.login(loginCase.email, loginCase.password);
  125 | 
  126 |     if (loginCase.expected === "success") {
  127 |       await expect(page).toHaveURL(/\/dashboard$/);
  128 |       return;
  129 |     }
  130 | 
  131 |     if (!loginCase.email.trim() || !loginCase.password.trim()) {
  132 |       const emptyInput = loginCase.email.trim()
  133 |         ? page.getByRole("textbox", { name: "Enter password" })
  134 |         : page.getByRole("textbox", { name: "Enter username" });
  135 |       await expect(emptyInput).toHaveJSProperty(
  136 |         "validationMessage",
  137 |         "Please fill out this field.",
  138 |       );
  139 |       return;
  140 |     }
  141 | 
  142 |     await expect(
  143 |       page.getByText("Invalid username or password. Please try again.", {
  144 |         exact: true,
  145 |       }),
  146 |     ).toBeVisible();
  147 |   });
  148 | }
  149 | 
  150 | test("TC002 - Login with invalid credentials @TC002 @master @sanity", async ({
  151 |   cpcPage,
  152 |   page,
  153 | }) => {
  154 |   const invalidCase = getLoginCase("TC002");
  155 | 
  156 |   await cpcPage.openLoginPage(appUrl);
  157 |   await cpcPage.login(invalidCase.email, invalidCase.password);
  158 |   await expect(
  159 |     page.getByText("Invalid username or password. Please try again.", {
  160 |       exact: true,
  161 |     }),
  162 |   ).toBeVisible();
  163 |   await expect(page.getByRole("textbox", { name: "Enter username" })).toBeVisible();
  164 | });
  165 | 
```