# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: web\cpc_web.spec.ts >> TC003 - Logout functionality @TC003 @master @sanity
- Location: tests\web\cpc_web.spec.ts:77:1

# Error details

```
Error: page.waitForTimeout: Target page, context or browser has been closed
```

# Test source

```ts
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
  54  | test.beforeEach(async ({ page }) => {
  55  |   test.setTimeout(10 * 30 * 1000);
  56  |   await page.waitForTimeout(30_000);
  57  | });
  58  | 
  59  | test("TC001 - Login with valid credentials @TC001 @master @sanity", async ({
  60  |   cpcPage,
  61  |   page,
  62  | }) => {
  63  |   const credentials = getLoginCase("TC001");
  64  |   await cpcPage.openLoginPage(appUrl);
  65  |   await expect(
  66  |     page.getByRole("heading", { name: "Welcome to Canon Pinnacle Club" }),
  67  |   ).toBeVisible();
  68  |   await cpcPage.login(credentials.email, credentials.password);
  69  |   await expect(
  70  |     page.getByRole("heading", {
  71  |       name: /Welcome to the Canon Pinnacle Club,/,
  72  |     }),
  73  |   ).toBeVisible();
  74  |   await expect(page).toHaveURL(/\/dashboard$/);
  75  | });
  76  | 
  77  | test("TC003 - Logout functionality @TC003 @master @sanity", async ({
  78  |   cpcPage,
  79  |   page,
  80  | }) => {
  81  |   const successfulLoginCases = loginCases.filter(
  82  |     (loginCase) => loginCase.expected === "success",
  83  |   );
  84  |   if (
  85  |     successfulLoginCases.some(
  86  |       (loginCase) => !loginCase.email.trim() || !loginCase.password.trim(),
  87  |     )
  88  |   ) {
  89  |     throw new Error(
  90  |       "All successful users in testdata/CPC_logindata.xlsx must have a username and password.",
  91  |     );
  92  |   }
  93  |   const uniqueSuccessfulLoginCases = [
  94  |     ...new Map(
  95  |       successfulLoginCases.map(
  96  |         (loginCase): [string, LoginCase] => [
  97  |           loginCase.email.trim().toLowerCase(),
  98  |           loginCase,
  99  |         ],
  100 |       ),
  101 |     ).values(),
  102 |   ];
  103 |   if (uniqueSuccessfulLoginCases.length < 2) {
  104 |     throw new Error(
  105 |       "Add at least two distinct successful users to testdata/CPC_logindata.xlsx.",
  106 |     );
  107 |   }
  108 | 
  109 |   await cpcPage.openLoginPage(appUrl);
  110 |   for (const [index, credentials] of uniqueSuccessfulLoginCases.entries()) {
  111 |     if (index > 0) {
> 112 |       await page.waitForTimeout(60_000);
      |                  ^ Error: page.waitForTimeout: Target page, context or browser has been closed
  113 |     }
  114 | 
  115 |     await cpcPage.login(credentials.email, credentials.password);
  116 |     await expect(
  117 |       page.getByRole("heading", {
  118 |         name: /Welcome to the Canon Pinnacle Club,/,
  119 |       }),
  120 |     ).toBeVisible();
  121 | 
  122 |     await cpcPage.logout();
  123 |     await expect(
  124 |       page.getByRole("heading", { name: /logged out|sign out/i }),
  125 |     ).toBeVisible();
  126 |     await cpcPage.clickCanonLogo();
  127 |     await expect(page).toHaveURL(/login/i);
  128 |     await expect(
  129 |       page.getByRole("heading", { name: "Welcome to Canon Pinnacle Club" }),
  130 |     ).toBeVisible();
  131 |   }
  132 | });
  133 | 
  134 | test("TC004 - Search eligible products @TC004 @master @regression", async ({
  135 |   cpcPage,
  136 |   page,
  137 | }) => {
  138 |   const credentials = getLoginCase("TC004");
  139 |   await cpcPage.openLoginPage(appUrl);
  140 |   await cpcPage.login(credentials.email, credentials.password);
  141 |   await expect(
  142 |     page.getByRole("heading", {
  143 |       name: /Welcome to the Canon Pinnacle Club,/,
  144 |     }),
  145 |   ).toBeVisible();
  146 | 
  147 |   await cpcPage.openEligibleProducts();
  148 |   const productName = await cpcPage.getFirstEligibleProductName();
  149 |   expect(productName).not.toBe("");
  150 |   await cpcPage.searchForProduct(productName);
  151 |   await expect(page.getByText(productName, { exact: true })).toBeVisible();
  152 | });
  153 | 
  154 | for (const loginCase of loginCases.filter(
  155 |   (candidate) => candidate.testCase === "TC008",
  156 | )) {
  157 |   test(`TC008 - ${loginCase.testName} @TC008 @datadriven @master @regression`, async ({
  158 |     cpcPage,
  159 |     page,
  160 |   }) => {
  161 |     await cpcPage.openLoginPage(appUrl);
  162 |     await cpcPage.login(loginCase.email, loginCase.password);
  163 | 
  164 |     if (loginCase.expected === "success") {
  165 |       await expect(page).toHaveURL(/\/dashboard$/);
  166 |       return;
  167 |     }
  168 | 
  169 |     if (!loginCase.email.trim() || !loginCase.password.trim()) {
  170 |       const emptyInput = loginCase.email.trim()
  171 |         ? page.getByRole("textbox", { name: "Enter password" })
  172 |         : page.getByRole("textbox", { name: "Enter username" });
  173 |       await expect(emptyInput).toHaveJSProperty(
  174 |         "validationMessage",
  175 |         "Please fill out this field.",
  176 |       );
  177 |       return;
  178 |     }
  179 | 
  180 |     await expect(
  181 |       page.getByText("Invalid username or password. Please try again.", {
  182 |         exact: true,
  183 |       }),
  184 |     ).toBeVisible();
  185 |   });
  186 | }
  187 | 
  188 | test("TC002 - Login with invalid credentials @TC002 @master @sanity", async ({
  189 |   cpcPage,
  190 |   page,
  191 | }) => {
  192 |   const invalidCase = getLoginCase("TC002");
  193 | 
  194 |   await cpcPage.openLoginPage(appUrl);
  195 |   await cpcPage.login(invalidCase.email, invalidCase.password);
  196 |   await expect(
  197 |     page.getByText("Invalid username or password. Please try again.", {
  198 |       exact: true,
  199 |     }),
  200 |   ).toBeVisible();
  201 |   await expect(page.getByRole("textbox", { name: "Enter username" })).toBeVisible();
  202 | });
  203 | 
```