# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: web\earnings_summary_roles.spec.ts >> TC012 - Earnings Summary for Admin @web @master @regression
- Location: tests\web\earnings_summary_roles.spec.ts:62:3

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('heading', { name: 'There’s MORE to the Pinnacle Club Program!', exact: true }).first()
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByRole('heading', { name: 'There’s MORE to the Pinnacle Club Program!', exact: true }).first() with timeout 5000ms
  - waiting for getByRole('heading', { name: 'There’s MORE to the Pinnacle Club Program!', exact: true }).first()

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
        - text:  Info  Promotions  Operations  Reports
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
    - text: "! When Participants choose to sell Canon, they’re recognized with countless Reward options to celebrate their loyalty and achievements."
  - paragraph:
    - text: To learn more, continue reading below and download the
    - link "Sales Representative Program Guide":
      - /url: Documents/2026_ProgramGuide_ISR.pdf
    - text: .
  - heading "YOUR Rewards. YOUR Way." [level=2]
  - paragraph:
    - text: Each time a Participant sells a Canon product featured in a Pinnacle Club promotion and submits a corresponding Claim, they earn Pinnacle Dollars
    - strong
    - text: on a Canon Pinnacle Club Prepaid Mastercard
    - superscript: ®
    - text: .
    - superscript: 1,2
  - paragraph: And the best part is that the Participant is in control of how they celebrate their hard work. Pinnacle Dollars can be used anywhere Mastercard is accepted.
  - paragraph:
    - text: Pinnacle Dollars earned in accordance with the Pinnacle Club Program’s
    - link "Terms and Conditions":
      - /url: /TermsandCondition
      - emphasis: Terms and Conditions
    - text: will be loaded onto a Prepaid Mastercard. Select “Eligible Products” under “Info” in the top navigation to find eligible products.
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
    - text: Participants have the option to submit Claims and receive payouts weekly rather than waiting until month’s end!
    - superscript: "3"
    - text: The weekly payout deadline occurs at 11:59:59 p.m. (CT) each Monday. Payouts for Claims approved by the payout deadline will be deposited by Thursday of the same week.
  - paragraph: Program Coordinators will receive five (5) Pinnacle Dollars each week they submit Claims for their sales team.
  - heading "Earn Pinnacle Points For Sales Achievements" [level=2]
  - paragraph:
    - text: When Independent Sales Representatives reach sales milestones, the Pinnacle Club Program is here to celebrate them with Pinnacle Points for the
    - link "Online Awards Catalog":
      - /url: javascript:void(0)
    - text: .
  - heading "Annual Sales Volume Awards" [level=3]
  - paragraph:
    - emphasis: "Eligible Roles: Independent Sales Representatives"
    - superscript: "1"
  - paragraph: Participants start as “Enrolled” in the Pinnacle Club Program and have the chance to unlock Award tiers as their total MSRP from approved Claims reaches new thresholds.
  - table:
    - row "Tier MSRP Total Awards4":
      - columnheader "Tier":
        - heading "Tier" [level=4]
      - columnheader "MSRP Total":
        - heading "MSRP Total" [level=4]
      - columnheader "Awards4":
        - heading "Awards4" [level=4]:
          - text: Awards
          - superscript: "4"
    - row "PREFERRED $5,000 Acrylic certificate frame The PREFERRED Tier certificate 150 Pinnacle Points loaded to their Online Awards Catalog account Canon Pinnacle Club branded Italian leather sling bag":
      - cell "PREFERRED"
      - cell "$5,000"
      - cell "Acrylic certificate frame The PREFERRED Tier certificate 150 Pinnacle Points loaded to their Online Awards Catalog account Canon Pinnacle Club branded Italian leather sling bag":
        - list:
          - listitem: Acrylic certificate frame
          - listitem: The PREFERRED Tier certificate
          - listitem: 150 Pinnacle Points loaded to their Online Awards Catalog account
          - listitem: Canon Pinnacle Club branded Italian leather sling bag
    - row "PREMIUM $7,000 The PREMIUM Tier certificate 300 Pinnacle Points loaded to their Online Awards Catalog account Eligible for the Growth Bonus Award":
      - cell "PREMIUM"
      - cell "$7,000"
      - cell "The PREMIUM Tier certificate 300 Pinnacle Points loaded to their Online Awards Catalog account Eligible for the Growth Bonus Award":
        - list:
          - listitem: The PREMIUM Tier certificate
          - listitem: 300 Pinnacle Points loaded to their Online Awards Catalog account
          - listitem: Eligible for the Growth Bonus Award
    - row "ELITE $10,000 The ELITE Tier certificate 700 Pinnacle Points loaded to their Online Awards Catalog account":
      - cell "ELITE"
      - cell "$10,000"
      - cell "The ELITE Tier certificate 700 Pinnacle Points loaded to their Online Awards Catalog account":
        - list:
          - listitem: The ELITE Tier certificate
          - listitem: 700 Pinnacle Points loaded to their Online Awards Catalog account
  - heading "Growth Bonus Award" [level=3]
  - paragraph:
    - emphasis: "Eligible Roles: Independent Sales Representatives"
    - superscript: "1"
  - paragraph: "At the end of the year, Participants can earn even MORE Pinnacle Points. To be eligible to earn a Growth Bonus Award, they must achieve both of the following criteria:"
  - list:
    - listitem: A minimum of $700,000 in MSRP in 2026 (the PREMIUM Tier); and,
    - listitem:
      - text: A 20% YOY MSRP growth or higher
      - superscript: "5"
  - paragraph: Their final MSRP total will determine just how BIG of a bonus they’ll unlock!
  - table:
    - row "MSRP Total Pinnacle Points":
      - columnheader "MSRP Total":
        - heading "MSRP Total" [level=4]
      - columnheader "Pinnacle Points":
        - heading "Pinnacle Points" [level=4]
    - row "$700,000–$999,999 500":
      - cell "$700,000–$999,999"
      - cell "500"
    - row "$1,000,000 or More 1,000":
      - cell "$1,000,000 or More"
      - cell "1,000"
  - heading "Example A" [level=4]
  - paragraph: "MSRP Total is ABOVE the $700,000 Minimum: Here, if their last year’s MSRP total was $800,000, a 20% YOY MSRP growth would be an additional $160,000. Therefore, they would need to achieve at least $960,000 in total MSRP by the end of 2026."
  - heading "Example B" [level=4]
  - paragraph: "MSRP Total is BELOW the $700,000 Minimum: Here, if their last year’s MSRP total was $450,000, they must first reach the qualifying $700,000 minimum, and then achieve a 20% YOY MSRP growth on that total, or an additional $140,000. Therefore, they would need to achieve at least $840,000 in total MSRP by the end of 2026."
  - heading "New-Hire Bonus" [level=3]
  - paragraph:
    - emphasis: "Eligible Roles:"
    - emphasis: NEW
    - emphasis: Independent Sales Representatives
  - paragraph: Canon wants to recognize Sales Representatives new to the Pinnacle Club and encourage them as they journey toward their first Annual Sales Volume Award.
  - paragraph:
    - text: Canon wants to recognize Sales Representatives new to the Pinnacle Club and encourage them as they journey toward their first Annual Sales Volume Award. New-Hires earn Gameplays
    - superscript: "6"
    - text: "for Pinnacle Points when they reach $100,000; $200,000; and, $300,000 in total MSRP from approved Claims as long as they meet the following criteria:"
  - list:
    - listitem: Became a new member of the Pinnacle Club Program on or after July 1, 2025;
    - listitem: Did not previously earn a New-Hire Bonus in the 2025 Program year; and,
    - listitem: Has not previously had any approved Pinnacle Club Claims, while in any role, at any participating dealership, between January 1, 2011, and the present date.
  - paragraph:
    - text: Gameplays
    - superscript: "6"
    - text: will be issued monthly.
  - heading "How To Enjoy Your Pinnacle Points" [level=2]
  - paragraph:
    - text: Participants can choose from the following offerings shown in the
    - link "Online Awards Catalog":
      - /url: javascript:void(0)
    - text: ":"
  - list:
    - listitem: Apparel and Accessories
    - listitem: Health and Fitness Gear
    - listitem: Electronics
    - listitem: Furniture
    - listitem: Outdoor and Recreational Goods
    - listitem: Pet Products
    - listitem: Virtual At-Home Experiences
    - listitem:
      - text: Travel by Design
      - superscript: ®
      - text: Concierge Travel Service (airline tickets, accommodations, event tickets, etc.)
    - listitem: And More!
  - paragraph:
    - emphasis: "Note:"
    - text: Pinnacle Points earned in a calendar year will expire at the end of the following calendar year (i.e., Points earned for the 2026 Program will expire December 31, 2027).
  - img "A couple working out at a gym, leveraging TRX workout equipment for push-ups."
  - img "Three friends sitting poolside toasting at a resort."
  - superscript: "1"
  - paragraph:
    - text: Participation in the Canon Pinnacle Club Program requires acceptance of, and compliance with, the Program’s
    - emphasis: Terms and Conditions
    - text: .
  - superscript: "2"
  - paragraph: To find eligible products, select “Eligible Products” under “Info” in the top navigation bar.
  - superscript: "3"
  - paragraph:
    - text: Prior to each Card load of 50 Pinnacle Dollars or more, an $8 payout fee will be assessed. See the Program’s
    - emphasis: Terms and Conditions
    - text: for more details.
  - superscript: "4"
  - paragraph: Awards subject to change. Award packages will begin shipping in July.
  - superscript: "5"
  - paragraph: Participants may earn only one (1) Growth Bonus Award per year, based on the highest threshold they achieve. Growth Bonus Award goals are based on last year’s MSRP total or $700,000 in MSRP, whichever is higher; please refer to the examples shown above.
  - superscript: "6"
  - paragraph: Varying Pinnacle Points are available for each Gameplay, with greater amounts possible as Participants achieve higher levels. Gameplays must be completed by the end of the calendar year in which they are issued; after this time, the Participant forfeits all Gameplays.
  - paragraph:
    - emphasis: Use your card anywhere Mastercard is accepted. This card is issued by The Bancorp Bank, N.A., pursuant to license by Mastercard International Incorporated. Mastercard and the circles design are registered trademarks of Mastercard International Incorporated. The Bancorp Bank, N.A.; Member FDIC. This is not a gift card. This card is issued for loyalty, award or promotional purposes.
- contentinfo:
  - heading "Canon Pinnacle Club Headquarters" [level=3]
  - text: Monday–Friday, 7 a.m.–7 p.m. (CT) (excluding holidays)
  - img "Phone call icon"
  - text: 1-800-828-2840
  - link "email icon Email Us":
    - /url: /contactus
    - img "email icon"
    - text: Email Us
  - list
  - list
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