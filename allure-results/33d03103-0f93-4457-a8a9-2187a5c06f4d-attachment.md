# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: web\cpc_web.spec.ts >> TC003 - Logout functionality @TC003 @master @sanity
- Location: tests\web\cpc_web.spec.ts:72:1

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
- dialog:
  - text: Too many failed login attempts. Please try again after 60 seconds.
  - button "OK"
```

# Test source

```ts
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
  76  |   const successfulLoginCases = loginCases.filter(
  77  |     (loginCase) => loginCase.expected === "success",
  78  |   );
  79  |   if (
  80  |     successfulLoginCases.some(
  81  |       (loginCase) => !loginCase.email.trim() || !loginCase.password.trim(),
  82  |     )
  83  |   ) {
  84  |     throw new Error(
  85  |       "All successful users in testdata/CPC_logindata.xlsx must have a username and password.",
  86  |     );
  87  |   }
  88  |   const uniqueSuccessfulLoginCases = [
  89  |     ...new Map(
  90  |       successfulLoginCases.map(
  91  |         (loginCase): [string, LoginCase] => [
  92  |           loginCase.email.trim().toLowerCase(),
  93  |           loginCase,
  94  |         ],
  95  |       ),
  96  |     ).values(),
  97  |   ];
  98  |   if (uniqueSuccessfulLoginCases.length < 2) {
  99  |     throw new Error(
  100 |       "Add at least two distinct successful users to testdata/CPC_logindata.xlsx.",
  101 |     );
  102 |   }
  103 | 
  104 |   await cpcPage.openLoginPage(appUrl);
  105 |   for (const credentials of uniqueSuccessfulLoginCases) {
  106 |     await cpcPage.login(credentials.email, credentials.password);
  107 |     await expect(
  108 |       page.getByRole("heading", {
  109 |         name: /Welcome to the Canon Pinnacle Club,/,
  110 |       }),
> 111 |     ).toBeVisible();
      |       ^ Error: expect(locator).toBeVisible() failed
  112 | 
  113 |     await cpcPage.logout();
  114 |     await expect(
  115 |       page.getByRole("heading", { name: /logged out|sign out/i }),
  116 |     ).toBeVisible();
  117 |     await cpcPage.clickCanonLogo();
  118 |     await expect(page).toHaveURL(/login/i);
  119 |     await expect(
  120 |       page.getByRole("heading", { name: "Welcome to Canon Pinnacle Club" }),
  121 |     ).toBeVisible();
  122 |   }
  123 | });
  124 | 
  125 | test("TC004 - Search eligible products @TC004 @master @regression", async ({
  126 |   cpcPage,
  127 |   page,
  128 | }) => {
  129 |   const credentials = getLoginCase("TC004");
  130 |   await cpcPage.openLoginPage(appUrl);
  131 |   await cpcPage.login(credentials.email, credentials.password);
  132 |   await expect(
  133 |     page.getByRole("heading", {
  134 |       name: /Welcome to the Canon Pinnacle Club,/,
  135 |     }),
  136 |   ).toBeVisible();
  137 | 
  138 |   await cpcPage.openEligibleProducts();
  139 |   const productName = await cpcPage.getFirstEligibleProductName();
  140 |   expect(productName).not.toBe("");
  141 |   await cpcPage.searchForProduct(productName);
  142 |   await expect(page.getByText(productName, { exact: true })).toBeVisible();
  143 | });
  144 | 
  145 | for (const loginCase of loginCases.filter(
  146 |   (candidate) => candidate.testCase === "TC008",
  147 | )) {
  148 |   test(`TC008 - ${loginCase.testName} @TC008 @datadriven @master @regression`, async ({
  149 |     cpcPage,
  150 |     page,
  151 |   }) => {
  152 |     await cpcPage.openLoginPage(appUrl);
  153 |     await cpcPage.login(loginCase.email, loginCase.password);
  154 | 
  155 |     if (loginCase.expected === "success") {
  156 |       await expect(page).toHaveURL(/\/dashboard$/);
  157 |       return;
  158 |     }
  159 | 
  160 |     if (!loginCase.email.trim() || !loginCase.password.trim()) {
  161 |       const emptyInput = loginCase.email.trim()
  162 |         ? page.getByRole("textbox", { name: "Enter password" })
  163 |         : page.getByRole("textbox", { name: "Enter username" });
  164 |       await expect(emptyInput).toHaveJSProperty(
  165 |         "validationMessage",
  166 |         "Please fill out this field.",
  167 |       );
  168 |       return;
  169 |     }
  170 | 
  171 |     await expect(
  172 |       page.getByText("Invalid username or password. Please try again.", {
  173 |         exact: true,
  174 |       }),
  175 |     ).toBeVisible();
  176 |   });
  177 | }
  178 | 
  179 | test("TC002 - Login with invalid credentials @TC002 @master @sanity", async ({
  180 |   cpcPage,
  181 |   page,
  182 | }) => {
  183 |   const invalidCase = getLoginCase("TC002");
  184 | 
  185 |   await cpcPage.openLoginPage(appUrl);
  186 |   await cpcPage.login(invalidCase.email, invalidCase.password);
  187 |   await expect(
  188 |     page.getByText("Invalid username or password. Please try again.", {
  189 |       exact: true,
  190 |     }),
  191 |   ).toBeVisible();
  192 |   await expect(page.getByRole("textbox", { name: "Enter username" })).toBeVisible();
  193 | });
  194 | 
```