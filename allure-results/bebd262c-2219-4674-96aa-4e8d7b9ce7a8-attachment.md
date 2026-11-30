# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: web\cpc_web.spec.ts >> TC004 - Search eligible products @TC004 @master @regression
- Location: tests\web\cpc_web.spec.ts:134:1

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
- banner:
  - banner:
    - img "Profile icon"
    - img "Log out icon"
    - navigation:
      - navigation:
        - link "Home":
          - /url: /dashboard
        - link "Catalog":
          - /url: /catalogue
        - text:  Info  Promotions  Reports
    - link "Logo":
      - /url: /%23
      - img "Logo"
    - img "Canon"
- main:
  - heading "Pinnacle Club Terms and Conditions" [level=2]
  - paragraph: GENERAL
  - paragraph:
    - text: By accepting these Terms and Conditions, you agree to the Pinnacle Club
    - link "Privacy Policy":
      - /url: https://www.itagroup.com/privacy-policy
    - text: and
    - link "Terms of Use":
      - /url: termsofuse
    - text: .
  - list:
    - listitem: Participants (who may also be referred to as “they,” “their,” “you,” or “your” herein) are eligible to earn Pinnacle Dollars in the Pinnacle Club Program (“Program”).
    - listitem:
      - text: “Pinnacle Dollars” are defined as values assigned to eligible Canon branded products by Canon U.S.A., Inc. (“Canon U.S.A.”), which, when earned under the Program as described in these Terms and Conditions, are applied to a Pinnacle Club Prepaid Mastercard
      - superscript: ®
      - text: in the form of $1.00 per Pinnacle Dollar, unless otherwise stated by Canon U.S.A. Pinnacle Dollars can then be redeemed for products and services in accordance with the Pinnacle Club Prepaid Mastercard
      - superscript: ®
      - text: and subject to these Terms and Conditions.
    - listitem: Participants can only be in one earning role of either “Sales Representative” or “Sales Specialist” to earn in the Program.
    - listitem: The “Program Coordinator” role can overlap with a Participant role in the Program such as “Sales Representative,” “Sales Specialist,” or “Sales Manager.”
    - listitem: "A Participant can only be listed in one of the following roles on a Claim: Sales Representative, Sales Specialist, or Sales Manager."
    - listitem: Sales Representatives and Sales Specialists can be indicated as either the Primary or Secondary earner.
    - listitem: Sales Managers can be indicated as the Primary earner or overriding Manager but not both. When a Sales Manager is selected as the Primary earner, the overriding Manager role will not be paid.
    - listitem: Participants earn associated Pinnacle Dollars once the Claim has been approved based on the earning opportunity structure.
    - listitem: Canon U.S.A. reserves the right to terminate, suspend, or alter the Program as well as any promotion in which the Participant is eligible to earn Pinnacle Dollars at any time without notice. Each promotion may be subject to additional terms and conditions governing the earning of Pinnacle Dollars. In the event of a conflict between the terms and conditions of a promotion and these Terms and Conditions, these Terms and Conditions will govern.
    - listitem: CANON U.S.A., AT ITS SOLE DISCRETION, RESERVES THE RIGHT TO TAKE ANY ACTION(S) WHICH IT DEEMS NECESSARY TO CORRECT PROGRAM EARNINGS OR AWARD VALUES ISSUED IN ERROR AND/OR OTHERWISE IN VIOLATION OF THESE TERMS AND CONDITIONS.
    - listitem: CANON U.S.A. IS NOT OBLIGATED TO PROVIDE, AND PARTICIPANTS MAY NOT BE PROVIDED WITH, NOTICE OF EXPIRATION, FORFEITURE, OR REMOVAL OF EARNINGS.
    - listitem: PARTICIPANTS ARE NOT ENTITLED TO COMPENSATION FROM CANON U.S.A. IF PARTICIPANT IS UNABLE TO USE THE PINNACLE DOLLARS FOR ANY REASON, INCLUDING, WITHOUT LIMITATION, (1) WHEN EARNINGS EXPIRE, (2) IF EARNINGS ARE REMOVED FROM A PARTICIPANT’S ACCOUNT, (3) IF A PARTICIPANT’S ACCOUNT IS TERMINATED, OR (4) IF EARNINGS ARE FORFEITED FOR ANY REASON.
    - listitem: Canon U.S.A. reserves the right to suspend, terminate, or expel from the Program any Participant who violates these Terms and Conditions. Any act or omission in violation of these Terms and Conditions may result in legal action, including, but not limited to, legal action to recover the value of any Pinnacle Dollars awarded to the Participant as a result of acts or omission causing such suspension, terminations, or expulsion.
  - paragraph: PARTICIPANT ELIGIBILITY AND INFORMATION
  - list:
    - listitem: At all stages of the Program (through Claim, audit, and award of earnings), Participants must be active and an employee in good standing of Canon U.S.A., Inc.
    - listitem: Participants must be enrolled, and continue to be enrolled, in Canon Partner Portal. A valid email address and work address must be on file with Canon Partner Portal and are mandatory for Program participation. Email addresses must contain the Canon U.S.A. domain name as required by Canon U.S.A.; Gmail, Yahoo, and other public domain accounts are not accepted.
    - listitem: An accurate Social Security Number and Secondary Mailing Address, which may include a P.O. Box, must be on file with ITA Group (“Pinnacle Club Program Headquarters”) and are mandatory for access to Program earnings.
    - listitem: Approved earnings will not be available until the Participant has accepted the Program Terms and Conditions for the Program year. Once the Participant has accepted the Program Terms and Conditions, Pinnacle Dollars accrued will be deposited upon the next weekly audit.
    - listitem: If the Participant fails to accept the Program Terms and Conditions prior to the last Claim entry date of the 2025 Program year, which is January 12, 2026, all approved earnings acquired in the 2025 Program year will be forfeited.
    - listitem: Upon acceptance of the Program Terms and Conditions, the Participant will be required to enter a Secondary Mailing Address that is different than the Work Mailing Address on file. The Participant will have the option of choosing which address they want as their preferred Program mailing address.
    - listitem: All Program mailings, including the Award Prepaid Mastercard, will be mailed to the preferred Program mailing address listed on the Pinnacle Club website. Pinnacle Club Program Headquarters will attempt to reach out to Participants when packages are returned, but it is the responsibility of the Participant to ensure their address is accurate and up to date on the Pinnacle Club website.
    - listitem: Participants may access progress reports online via the “My Activity” page of the Pinnacle Club website. This page will be updated daily with detailed, year-to-date Claim activity.
    - listitem: Participants who need to change their Pinnacle Club Participant type at any time during the Program must contact their Canon Partner Portal Administrator. MSRP accrued under the old Participant type do not carry over to the new Participant type. For example, if a Participant began the year as a Sales Specialist and then later updated their Participant type to a Sales Representative, the MSRP accrued as a Sales Specialist would not follow the Participant to their new role of Sales Representative.
    - listitem:
      - text: Pinnacle Dollars earned before a Participant is deemed inactive or ineligible are subject to the terms of the Canon Pinnacle Club Prepaid Mastercard
      - superscript: ®
      - text: .
    - listitem: Canon U.S.A. reserves the right to deactivate a Participant’s Pinnacle Club accounts if there has been no activity for six (6) consecutive months.
  - paragraph: Text Messaging Terms and Conditions
  - list:
    - listitem:
      - text: By selecting “I want to receive Program-related text messages” below, you acknowledge, and agree, that you are opting in for text messaging service and, in doing so, you, the user, also agree to the Pinnacle Club Program Terms and Conditions for Pinnacle Club Headquarters in addition to the Pinnacle Club Program
      - link "Privacy Policy":
        - /url: https://www.itagroup.com/privacy-policy
      - text: and
      - link "Terms of Use":
        - /url: termsofuse
      - text: ". You understand that you are not required to agree to receive text messages in connection with the Program. Available on participating carriers only. You also agree to the following as it pertains to specific usage of the text messaging service:"
  - paragraph: Usage
  - list:
    - listitem: You acknowledge that text messages are distributed via third-party mobile network providers and, therefore, neither Canon U.S.A. nor Pinnacle Club Headquarters can control certain factors relating to message delivery. You acknowledge that, depending on the recipient’s mobile provider service, it may not be possible to transmit the text message to the recipient successfully. No wireless carriers, Pinnacle Club Headquarters, or Canon entities are liable for delayed or undelivered messages. You further acknowledge that standard message and data rates may apply.
    - listitem: Neither Canon U.S.A. nor Pinnacle Club Headquarters claims or guarantees availability or performance of this service.
    - listitem:
      - text: You expressly understand, and agree, that your participation in receiving text messaging related to this Program is solely at your own risk. The service is provided “as is” and “as available.” Neither ITA Group, Inc. nor Canon U.S.A., Inc. accepts responsibility, and neither entity shall be liable for any consequences that are alleged to have occurred through your use, or misuse, of the text message(s). To stop receiving alerts, respond to a Program Text Message with “STOP,” OR visit your “Profile” page and simply opt out by selecting, “I don't want to receive Program-related text messages.” For questions, send your inquiry to
      - link "contactus@canonpinnacleclub.com":
        - /url: mailto:contactus@canonpinnacleclub.com
      - text: .
  - paragraph: Info notification service
  - list:
    - listitem:
      - text: Text messaging is not available in all countries. U.S.-supported carriers include AT&T, U.S. Cellular
      - superscript: ®
      - text: ", Verizon Wireless, Sprint, Cricket, Boost, Virgin Mobile USA, T-Mobile"
      - superscript: ®
      - text: ", and MetroPCS. Standard messaging and data rates may apply."
    - listitem: "Opt-in: To opt in to notification text messaging, provide your mobile phone number and select, “I want to receive Program-related text messages” when accepting the yearly Program Terms and Conditions or via your “Profile” page on the Canon Pinnacle Club website."
    - listitem: "Opt-out: You may opt out via your “Profile” page on the Pinnacle Club website or by replying to a text message with “STOP.”"
  - paragraph: Text message troubleshooting
  - list:
    - listitem: If you have signed up to receive text messages and are not receiving messages from Pinnacle Club Headquarters, please check to ensure that text messaging is not disabled on your phone.
  - paragraph
  - button "AGREE"
  - button "SIGN OUT"
- contentinfo:
  - heading "Canon Pinnacle Club Headquarters" [level=3]
  - text: Monday–Friday, 7 a.m.–7 p.m. (CT) (excluding holidays)
  - img "Phone call icon"
  - text: 1-800-828-2840
  - link "email icon Email Us":
    - /url: /contactus
    - img "email icon"
    - text: Email Us
  - list:
    - listitem:
      - link "Home":
        - /url: /dashboard
    - listitem:
      - link "Catalog":
        - /url: /catalogue
    - listitem:
      - text: Info
      - list:
        - listitem:
          - link "Earning Summary":
            - /url: /earningsummary
        - listitem:
          - link "Eligible Products":
            - /url: /productlist
        - listitem:
          - link "FAQs":
            - /url: /faq
  - list:
    - listitem:
      - text: Promotions
      - list:
        - listitem:
          - link "Current Promotions":
            - /url: /promotion
    - listitem:
      - text: Reports
      - list:
        - listitem:
          - link "My Claims":
            - /url: /report/myclaims
        - listitem:
          - link "Activity Summary":
            - /url: /activitysummaryreport
        - listitem:
          - link "My Earnings":
            - /url: /report/myearnings
  - text: Powered by ITA Group © Copyright 2026 Canon Pinnacle Club
  - link "Terms and Conditions":
    - /url: /TermsandCondition
  - text: "|"
  - link "Privacy Policy":
    - /url: https://www.itagroup.com/privacy-policy
```

# Test source

```ts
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
  55  |   test.setTimeout(10 * 60 * 1000);
  56  |   await page.waitForTimeout(60_000);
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
  112 |       await page.waitForTimeout(60_000);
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
> 145 |   ).toBeVisible();
      |     ^ Error: expect(locator).toBeVisible() failed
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