# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: web\cpc_web.spec.ts >> TC004 - Search eligible products @TC004 @master @regression
- Location: tests\web\cpc_web.spec.ts:129:1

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
  107 |       await page.waitForTimeout(60_000);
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
> 140 |   ).toBeVisible();
      |     ^ Error: expect(locator).toBeVisible() failed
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