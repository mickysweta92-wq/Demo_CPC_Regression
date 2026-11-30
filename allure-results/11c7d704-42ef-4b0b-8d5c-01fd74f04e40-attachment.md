# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: web\earnings_summary_roles.spec.ts >> TC010 - Earnings Summary for SREP @web @master @regression
- Location: tests\web\earnings_summary_roles.spec.ts:62:3

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('heading', { name: 'Earn Pinnacle Points For Sales Achievements', exact: true }).first()
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByRole('heading', { name: 'Earn Pinnacle Points For Sales Achievements', exact: true }).first() with timeout 5000ms
  - waiting for getByRole('heading', { name: 'Earn Pinnacle Points For Sales Achievements', exact: true }).first()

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
  - heading "Earning Summary" [level=1]
  - heading "Welcome to the Canon Pinnacle Club Program!" [level=1]
  - paragraph:
    - text: Explore the possibilities with
    - emphasis: Reimagined Rewards
    - text: "! When you choose to sell Canon, you’ll have the opportunity to earn Rewards to celebrate your loyalty and achievements."
  - paragraph:
    - text: To learn more, continue reading below and download the
    - link "Program Guide":
      - /url: Documents/2026_ProgramGuide_ISS_ISM_IPC.pdf
    - text: .
  - heading "YOUR Rewards. YOUR Way." [level=2]
  - paragraph:
    - text: Each time you sell, or participate in the sale of, a Canon product featured in a Pinnacle Club promotion and submit a corresponding Claim, you’ll get the opportunity to earn Pinnacle Dollars on your Canon Pinnacle Club Prepaid Mastercard
    - superscript: ®
    - text: .
    - superscript: 1,2
  - paragraph:
    - text: And the best part is that you’re in control of how you’ll celebrate your hard work. Use your Pinnacle Dollars anywhere Mastercard is accepted. Go where you want or get what you need … the choice is
    - emphasis: yours
    - text: "!"
  - paragraph:
    - text: Pinnacle Dollars earned in accordance with the Pinnacle Club Program’s
    - link "Terms and Conditions":
      - /url: /TermsandCondition
      - emphasis: Terms and Conditions
    - text: will be loaded onto your Prepaid Mastercard. Select "Eligible Products" under "Info" in the top navigation to find eligible products.
  - img "A couple dancing and smiling to an evening, outdoor concert."
  - img "A smiling couple strolling along a street with gelato while on vacation."
  - heading "Important Dates" [level=2]
  - img "Calendar icon"
  - paragraph: Monthly Claim Entry Deadline
  - paragraph: Day 10 of every month (or the next business day)
  - img "Card balance icon"
  - paragraph: Prepaid Mastercard Load
  - paragraph: Every Thursday
  - paragraph:
    - text: Refer to the Calendar in the
    - link "FAQ":
      - /url: /faq
    - text: .
  - heading "Option For Weekly Payouts" [level=2]
  - paragraph:
    - text: You have the option to submit Claims and receive your payouts weekly rather than waiting until month’s end!
    - superscript: "3"
    - text: The weekly payout deadline occurs at 11:59:59 p.m. (CT) each Monday. Payouts for Claims approved by the payout deadline will be deposited by Thursday of the same week.
  - paragraph: "Program Coordinators: You’ll receive five (5) Pinnacle Dollars each week you submit Claims for your sales team."
  - heading "There’s MORE to the Pinnacle Club Program!" [level=2]
  - paragraph: Canon appreciates your partnership. That’s why the Pinnacle Club Program offers you additional ways to help you grow your sales, your business, and your Rewards.
  - heading "Canon Learning Zone" [level=3]
  - paragraph:
    - text: Visit the
    - link "Canon Learning Zone":
      - /url: https://lz.usa.canon.com/
    - text: often to stay up to date on product and sales training.
  - img "Learning icon"
  - paragraph:
    - text: "Sales Managers: You'll earn 100 Pinnacle Dollars for every Sales Representative who completes the first"
    - emphasis: Hybrid Enterprise Solutions Boot Camp
    - text: —encourage them to increase their knowledge.
  - img "A couple working out at a gym, leveraging TRX workout equipment for push-ups."
  - img "Three friends sitting poolside toasting at a resort."
  - superscript: "1"
  - paragraph:
    - text: Participation in the Canon Pinnacle Club Program requires acceptance of, and compliance with, the Program’s
    - emphasis: Terms and Conditions
    - text: .
  - superscript: "2"
  - paragraph: To find eligible products, select "Eligible Products" under "Info" in the top navigation bar.
  - superscript: "3"
  - paragraph:
    - text: Prior to each Card load of 50 Pinnacle Dollars or more, an $8 payout fee will be assessed. See the Program’s
    - emphasis: Terms and Conditions
    - text: for more details.
  - paragraph: Use your card anywhere Mastercard is accepted. This card is issued by The Bancorp Bank, N.A., pursuant to license by Mastercard International Incorporated. Mastercard and the circles design are registered trademarks of Mastercard International Incorporated. The Bancorp Bank, N.A.; Member FDIC. This is not a gift card. This card is issued for loyalty, award or promotional purposes.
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
  6   | type RoleCase = {
  7   |   testCase: string;
  8   |   role: string;
  9   |   accountTestCase: string;
  10  |   pageAccess: string;
  11  |   expectedSections: string[];
  12  | };
  13  | 
  14  | type LoginCase = {
  15  |   testCase: string;
  16  |   username: string;
  17  |   password: string;
  18  |   expected: string;
  19  | };
  20  | 
  21  | const appUrl =
  22  |   process.env.WEB_APP_URL ?? "https://cpc-portal-cloned.prm-uat.com/login";
  23  | const normalizeTestCase = (value: string): string =>
  24  |   value.replace(/[^a-z0-9]/gi, "").toUpperCase();
  25  | 
  26  | function readRows(filePath: string): Array<Record<string, string>> {
  27  |   const [headers = [], ...rows] = DataProvider.readExcel(
  28  |     path.resolve(filePath),
  29  |   ) as unknown[][];
  30  |   return rows.map((row) =>
  31  |     Object.fromEntries(
  32  |       headers.map((header, index) => [
  33  |         String(header).trim().toLowerCase().replace(/\s+/g, ""),
  34  |         String(row[index] ?? "").trim(),
  35  |       ]),
  36  |     ),
  37  |   );
  38  | }
  39  | 
  40  | const roleCases = readRows("testdata/CPC_earnings_roles.xlsx").map(
  41  |   (row): RoleCase => ({
  42  |     testCase: row.testcase,
  43  |     role: row.role,
  44  |     accountTestCase: row.accounttestcase,
  45  |     pageAccess: row.pageaccess.toLowerCase(),
  46  |     expectedSections: row.expectedsections
  47  |       .split("|")
  48  |       .map((section) => section.trim())
  49  |       .filter(Boolean),
  50  |   }),
  51  | );
  52  | const loginCases = readRows("testdata/CPC_logindata.xlsx").map(
  53  |   (row): LoginCase => ({
  54  |     testCase: row.testcases,
  55  |     username: row.username,
  56  |     password: row.password,
  57  |     expected: row.expected.toLowerCase(),
  58  |   }),
  59  | );
  60  | 
  61  | for (const roleCase of roleCases) {
  62  |   test(`${roleCase.testCase} - Earnings Summary for ${roleCase.role} @web @master @regression`, async ({
  63  |     cpcPage,
  64  |     earningsSummaryPage,
  65  |     page,
  66  |   }) => {
  67  |     if (!roleCase.accountTestCase) {
  68  |       test.skip(
  69  |         true,
  70  |         `Add a valid ${roleCase.role} account test-case ID to CPC_earnings_roles.xlsx.`,
  71  |       );
  72  |     }
  73  | 
  74  |     const loginCase = loginCases.find(
  75  |       (candidate) =>
  76  |         normalizeTestCase(candidate.testCase) ===
  77  |           normalizeTestCase(roleCase.accountTestCase) &&
  78  |         candidate.expected === "success",
  79  |     );
  80  |     if (!loginCase?.username || !loginCase.password) {
  81  |       test.skip(
  82  |         true,
  83  |         `No successful login credentials found for ${roleCase.role} in CPC_logindata.xlsx.`,
  84  |       );
  85  |     }
  86  | 
  87  |     await cpcPage.openLoginPage(appUrl);
  88  |     await cpcPage.login(loginCase!.username, loginCase!.password);
  89  | 
  90  |     if (roleCase.pageAccess === "denied") {
  91  |       await expect(page).toHaveURL(/\/accessdenied$/);
  92  |       await expect(
  93  |         page.getByRole("heading", {
  94  |           name: "You don't have permission to view this page",
  95  |         }),
  96  |       ).toBeVisible();
  97  |       return;
  98  |     }
  99  | 
  100 |     await expect(page).toHaveURL(/\/dashboard$/);
  101 |     await earningsSummaryPage.openFromInfoMenu();
  102 |     await expect(page).toHaveURL(/\/earningsummary$/);
  103 | 
  104 |     for (const section of roleCase.expectedSections) {
  105 |       const actualHeading = section.replace(/\?s MORE/, "’s MORE");
> 106 |       await expect(earningsSummaryPage.heading(actualHeading).first()).toBeVisible();
      |                                                                        ^ Error: expect(locator).toBeVisible() failed
  107 |     }
  108 | 
  109 |     await cpcPage.logout();
  110 |     await expect(
  111 |       page.getByRole("heading", { name: /logged out|sign out/i }),
  112 |     ).toBeVisible();
  113 |   });
  114 | }
  115 | 
```