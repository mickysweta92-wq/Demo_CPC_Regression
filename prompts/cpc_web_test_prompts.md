# OpenCart Frontend Store – Web Test Scenarios

**Application URL:** `https://cpc-portal-cloned.prm-uat.com/login`

Implement these scenarios following the framework conventions defined in `playwright-mcp-context.md`.

---

#1. Valid Login Flow

Validate successful customer login.

1. Open the application.
2. Verify that the login page is displayed.
4. Enter valid customer credentials from the project's configured test data.
5. Submit the login form.
6. Verify successful authentication.
7. Verify that the user is redirected to the **Dashboard** section.
8. Verify that the account dashboard or appropriate authenticated account navigation is visible.

## Expected Result

Valid credentials are accepted and the customer reaches the authenticated Dashboard area.

---

# 3. Invalid Login Flow

Verify login failure with invalid customer credentials.

1. Open the application.
2. Enter an invalid email and/or password.
3. Submit the form.
4. Verify that authentication fails.
5. Verify the appropriate warning/error message.
6. Verify that the customer is not authenticated.

Expected warning for the supplied application scenario:

`Warning: No match for E-Mail Address and/or Password.`

## Expected Result

The invalid login is rejected and the expected warning is displayed.

---

# 4. Logout Flow

Validate customer logout.

1. Open the application.
2. Log in using valid customer credentials.
3. Verify that authentication succeeds.
4. Navigate to the account logout option.
5. Click **Logout**.
6. Verify that the logout  page is displayed.
7. Click **Canon Logo**.
8. Verify the expected redirect, such as the Loginpage.


## Expected Result

The customer is logged out successfully and can no longer access authenticated account options.

---

# 5. Product Search Flow

Validate product search.

1. Open the application.
2. Locate the Info menu->Eligible Products.
3. Enter a valid known product name in Search box.
4. Submit the search.
5. Verify that the search results page is displayed.
6. Verify that the expected product appears in the results.
7. Verify that the displayed product name matches the search criteria.

## Expected Result

The search returns the expected product and the product name is displayed correctly.

---


---

# 7. End-to-End Shopping Flow



## Expected Result



---

# 8. Login Flow (Data Driven using External File)

Validate CPC customer login using test data loaded from an external file, with one independent test generated per data row.

## Test Data

Load rows from an external data file — one of:

- `testdata/opencart_logindata.csv`
- `testdata/opencart_logindata.xlsx`
- `testdata/opencart_logindata.json`

Each row contains:

- `testName` or `TestName` — scenario name
- `email` — login email
- `password` — login password
- `expected` — `success` or `failure`

Do not hard-code test data in the spec.

## Test Flow

For each data row:

1. Open the CPC login page: `http://localhost/opencart/upload/`.
2. Enter the email and password.
3. If a value is blank/whitespace, leave that field empty.
4. Submit the login form.
5. Validate the result based on `expected`.

## Validation

**For `expected: success`:**

- Verify login is successful.
- Verify the **Dashboard** page is displayed.

**For `expected: failure`:**

- Verify login is unsuccessful.
- Verify the appropriate CPC warning/error message, such as:
  `Warning: Invalid username or password. Please try again.`

**For blank email/password:**

- Verify the application's actual validation/error behavior.
- Do not replace blank values with dummy data.

## Expected Result

Loading the external test data produces one independent test per row, and the actual OpenCart login result matches each row's `expected` value.

Cretae a separate .ts file under pages 
## Earnings Summary — `/earningsummary`

**Precondition:** Log in using a successful account from
`testdata/CPC_logindata.xlsx`.

### TC009 — View earnings summary

1. Navigate to  Dashboard->Info->earningsummary.
2. Verify the page URL ends with `/earningsummary`.
3. Verify the **Earning Summary** heading is visible.
4. Verify the **Important Dates** section is visible.
5. Verify the monthly claim deadline and prepaid card load details are visible.
6. Verify the program guide link is available.

**Expected result:** The authenticated user can view the earnings summary and its key sections.

## Role-Based Earnings Summary

Maintain role cases in `testdata/CPC_earnings_roles.xlsx` and credentials in
`testdata/CPC_logindata.xlsx`. The role workbook's `Account Test Case` column
references a successful `Testcases` row in the credentials workbook. Do not
hard-code credentials or role-specific expected sections in the test spec.

| Test case | Role | Page access | Sections/content expected |
|---|---|---|---|
| TC010 | `SREP` | allowed | Earning Summary; Important Dates; Option For Weekly Payouts; Earn Pinnacle Points For Sales Achievements; How To Enjoy Your Pinnacle Points |
| TC011 | `PRGCORD` | allowed | Earning Summary; Important Dates; Option For Weekly Payouts; There’s MORE to the Pinnacle Club Program! |
| TC012 | `Admin` | allowed | Earning Summary; Important Dates; Option For Weekly Payouts; There’s MORE to the Pinnacle Club Program! |
| TC013 | `SMGR` | allowed | Earning Summary; Important Dates; Option For Weekly Payouts; There’s MORE to the Pinnacle Club Program! |

For every role:

1. Log in using that role's account from the workbook.
2. Navigate to Dashboard->Info->earningsummary.
3. If access is allowed, verify the URL, the **Earning Summary** heading,
   and each section/content listed for that role.
5. Verify role-specific content against the workbook's expected values.
6. Log out.

**Expected result:** Each role can access only the earnings-summary page and
details permitted for that role.