# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: web\cpc_web.spec.ts >> TC003 - Logout functionality @TC003 @master @sanity
- Location: tests\web\cpc_web.spec.ts:72:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: page.waitForTimeout: Test timeout of 30000ms exceeded.
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic:
    - img "Loading..."
  - generic [ref=e4]:
    - img "Logo" [ref=e7]
    - generic [ref=e9]:
      - banner [ref=e10]:
        - img "Canon" [ref=e11]
      - generic [ref=e12]:
        - heading "Welcome to Canon Pinnacle Club" [level=3] [ref=e13]
        - paragraph [ref=e14]: Please sign in to your account
        - generic [ref=e15]:
          - generic [ref=e16]:
            - text: Username
            - generic [ref=e17]: "*"
          - textbox "Enter username" [ref=e18]
        - generic [ref=e19]:
          - generic [ref=e20]:
            - text: Password
            - generic [ref=e21]: "*"
          - textbox "Enter password" [ref=e22]
        - button "Sign In" [ref=e24] [cursor=pointer]
  - contentinfo [ref=e25]:
    - generic [ref=e27]:
      - generic [ref=e28]:
        - heading "Headquarters" [level=6] [ref=e29]
        - paragraph [ref=e30]: Monday–Friday, 7 a.m.–7 p.m. (CT)
        - generic [ref=e31]: 1-800-828-2840
      - generic [ref=e34]:
        - paragraph [ref=e35]: Powered by ITA Group
        - paragraph [ref=e36]: © 2026 Canon Pinnacle Club
      - generic [ref=e38]:
        - link "Privacy" [ref=e39] [cursor=pointer]:
          - /url: "#"
        - text: "|"
        - link "Terms" [ref=e40] [cursor=pointer]:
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
  105 |   for (const [index, credentials] of uniqueSuccessfulLoginCases.entries()) {
  106 |     if (index > 0) {
> 107 |       await page.waitForTimeout(60_000);
      |                  ^ Error: page.waitForTimeout: Test timeout of 30000ms exceeded.
  108 |     }
  109 | 
  110 |     await cpcPage.login(credentials.email, credentials.password);
  111 |     await expect(
  112 |       page.getByRole("heading", {
  113 |         name: /Welcome to the Canon Pinnacle Club,/,
  114 |       }),
  115 |     ).toBeVisible();
  116 | 
  117 |     await cpcPage.logout();
  118 |     await expect(
  119 |       page.getByRole("heading", { name: /logged out|sign out/i }),
  120 |     ).toBeVisible();
  121 |     await cpcPage.clickCanonLogo();
  122 |     await expect(page).toHaveURL(/login/i);
  123 |     await expect(
  124 |       page.getByRole("heading", { name: "Welcome to Canon Pinnacle Club" }),
  125 |     ).toBeVisible();
  126 |   }
  127 | });
  128 | 
  129 | test("TC004 - Search eligible products @TC004 @master @regression", async ({
  130 |   cpcPage,
  131 |   page,
  132 | }) => {
  133 |   const credentials = getLoginCase("TC004");
  134 |   await cpcPage.openLoginPage(appUrl);
  135 |   await cpcPage.login(credentials.email, credentials.password);
  136 |   await expect(
  137 |     page.getByRole("heading", {
  138 |       name: /Welcome to the Canon Pinnacle Club,/,
  139 |     }),
  140 |   ).toBeVisible();
  141 | 
  142 |   await cpcPage.openEligibleProducts();
  143 |   const productName = await cpcPage.getFirstEligibleProductName();
  144 |   expect(productName).not.toBe("");
  145 |   await cpcPage.searchForProduct(productName);
  146 |   await expect(page.getByText(productName, { exact: true })).toBeVisible();
  147 | });
  148 | 
  149 | for (const loginCase of loginCases.filter(
  150 |   (candidate) => candidate.testCase === "TC008",
  151 | )) {
  152 |   test(`TC008 - ${loginCase.testName} @TC008 @datadriven @master @regression`, async ({
  153 |     cpcPage,
  154 |     page,
  155 |   }) => {
  156 |     await cpcPage.openLoginPage(appUrl);
  157 |     await cpcPage.login(loginCase.email, loginCase.password);
  158 | 
  159 |     if (loginCase.expected === "success") {
  160 |       await expect(page).toHaveURL(/\/dashboard$/);
  161 |       return;
  162 |     }
  163 | 
  164 |     if (!loginCase.email.trim() || !loginCase.password.trim()) {
  165 |       const emptyInput = loginCase.email.trim()
  166 |         ? page.getByRole("textbox", { name: "Enter password" })
  167 |         : page.getByRole("textbox", { name: "Enter username" });
  168 |       await expect(emptyInput).toHaveJSProperty(
  169 |         "validationMessage",
  170 |         "Please fill out this field.",
  171 |       );
  172 |       return;
  173 |     }
  174 | 
  175 |     await expect(
  176 |       page.getByText("Invalid username or password. Please try again.", {
  177 |         exact: true,
  178 |       }),
  179 |     ).toBeVisible();
  180 |   });
  181 | }
  182 | 
  183 | test("TC002 - Login with invalid credentials @TC002 @master @sanity", async ({
  184 |   cpcPage,
  185 |   page,
  186 | }) => {
  187 |   const invalidCase = getLoginCase("TC002");
  188 | 
  189 |   await cpcPage.openLoginPage(appUrl);
  190 |   await cpcPage.login(invalidCase.email, invalidCase.password);
  191 |   await expect(
  192 |     page.getByText("Invalid username or password. Please try again.", {
  193 |       exact: true,
  194 |     }),
  195 |   ).toBeVisible();
  196 |   await expect(page.getByRole("textbox", { name: "Enter username" })).toBeVisible();
  197 | });
  198 | 
```