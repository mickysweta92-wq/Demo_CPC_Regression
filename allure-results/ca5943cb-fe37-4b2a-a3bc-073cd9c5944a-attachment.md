# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: web\cpc_web.spec.ts >> TC008 - Workbook row 6 @TC008 @datadriven @master @regression
- Location: tests\web\cpc_web.spec.ts:148:3

# Error details

```
Error: expect(page).toHaveURL(expected) failed

Expected pattern: /\/dashboard$/
Received string:  "https://cpc-portal-cloned.prm-uat.com/login"
Timeout: 5000ms

Call log:
  - Expect "toHaveURL" with timeout 5000ms
    14 × locator resolved to <html lang="en" data-beasties-container="" class="w-mod-ix w-mod-js wf-roboto-n6-active wf-roboto-n3-active wf-roboto-n8-active wf-roboto-n4-active wf-roboto-n5-active wf-roboto-n7-active wf-ubuntu-n3-active wf-ubuntu-i3-active wf-ubuntu-n4-active wf-ubuntu-i4-active wf-ubuntu-n5-active wf-ubuntu-i5-active wf-ubuntu-n7-active wf-opensans-n3-active wf-opensans-n8-active wf-opensans-n6-active wf-opensans-n4-active wf-opensans-n7-active wf-ubuntu-i7-active wf-opensans-i6-active wf-opensans-i3-active wf…>…</html>
       - unexpected value "https://cpc-portal-cloned.prm-uat.com/login"

```

```yaml
- dialog:
  - text: Too many failed login attempts. Please try again after 60 seconds.
  - button "OK"
```

# Test source

```ts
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
  111 |     ).toBeVisible();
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
> 156 |       await expect(page).toHaveURL(/\/dashboard$/);
      |                          ^ Error: expect(page).toHaveURL(expected) failed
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