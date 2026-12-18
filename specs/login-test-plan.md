# Login Page Test Plan

## Application Overview

Detailed, independently runnable test cases for the LambdaTest E-commerce Playground account login page. Tests use the shared login fixture and `LoginPage` page object for login-page navigation and interactions, with accessible roles/names and visible-message assertions. Faker generates a random username, a non-deliverable email address under the reserved `.invalid` domain, and a password for synthetic negative-input scenarios. Login accepts an email address rather than a username, so the generated username is used only for malformed-identifier coverage. The successful-login case requires a pre-provisioned test account, with credentials supplied through protected environment variables and excluded from logs, traces, and reports. Use a fresh unauthenticated browser context for each scenario; do not reuse `Authfixture` storage state for login-page coverage. The login page was observed at `index.php?route=account/login` with title `Account Login`; invalid credentials display `Warning: No match for E-Mail Address and/or Password.` The empty-submit baseline stayed on the login page without showing an alert, so that assertion remains marked `fixme` until the application provides validation feedback.

## Test Scenarios

### 1. Login Page Rendering and Interaction

**Seed:** `tests/login.spec.ts`

#### 1.1. Render login page from the configured base URL

**File:** `tests/login/login-page.spec.ts`

**Steps:**
  1. Start with a fresh browser context with no saved authentication state or cookies, then navigate to the configured baseURL.
    - expect: The storefront home page loads successfully.
  2. Open the My Account navigation control and choose Login.
    - expect: The browser navigates to the account login route.
    - expect: The page title is Account Login.
    - expect: The breadcrumb identifies Account and Login.
  3. Inspect the Returning Customer and New Customer sections.
    - expect: The Returning Customer section contains labeled E-Mail Address and Password fields and a Login button.
    - expect: The New Customer section explains account registration and contains a Continue link.
    - expect: A Forgotten Password link is available beside the password field.

#### 1.2. Open login directly and verify form semantics

**File:** `tests/login/login-page.spec.ts`

**Steps:**
  1. Navigate directly to `${baseURL}index.php?route=account/login` in a fresh unauthenticated context.
    - expect: The Account Login page loads without requiring prior navigation.
  2. Locate the E-Mail Address and Password controls by accessible name and inspect their input semantics.
    - expect: Both fields are uniquely discoverable by accessible name.
    - expect: The password field masks entered characters.
    - expect: The Login action is exposed as a button with the accessible name Login.
  3. Verify that the login form is usable without relying on fixed screen coordinates.
    - expect: The controls can be reached and operated by their accessible roles and names.

#### 1.3. Submit the login form with the Enter key

**File:** `tests/login/login-page.spec.ts`

**Steps:**
  1. On a fresh login page, enter a synthetic, non-existent email address ending in `.invalid` and an intentionally incorrect password.
    - expect: The email and password values are entered into their respective fields.
  2. Focus the password field and press Enter.
    - expect: The form submission is triggered once, equivalent to activating Login.
    - expect: The user remains unauthenticated and sees the same invalid-credentials warning as when activating the Login button.

### 2. Login Credential and Validation Outcomes

**Seed:** `tests/login.spec.ts`

#### 2.1. Log in with a provisioned test account

**File:** `tests/login/login-credentials.spec.ts`

**Steps:**
  1. Start with a fresh unauthenticated context and navigate to the login page.
    - expect: The login form is displayed and both fields are empty.
  2. Fill the email and password from protected test-run environment variables for a pre-provisioned account; never hard-code or print these values.
    - expect: The email value is visible in the email field and the password remains masked.
  3. Activate the Login button and wait for the account response or navigation.
    - expect: Authentication succeeds and the user is taken to the account area or another documented post-login destination.
    - expect: The page displays an authenticated account state, such as account navigation or a logout option.
    - expect: No invalid-credentials warning is displayed.
    - expect: No credential value appears in logs, screenshots, traces, or reports.

#### 2.2. Reject a non-existent email and incorrect password

**File:** `tests/login/login-credentials.spec.ts`

**Steps:**
  1. Start with a fresh login page and enter `qa-login-nonexistent@example.invalid` as the email and a synthetic incorrect password.
    - expect: The test does not use a real customer address or production credentials.
  2. Activate Login and wait for the response.
    - expect: The page remains at the login route and does not establish an authenticated session.
    - expect: A visible warning states `Warning: No match for E-Mail Address and/or Password.`
    - expect: The entered email and password remain in their corresponding fields unless the product intentionally clears them.

#### 2.3. Reject submission when both credential fields are empty

**File:** `tests/login/login-credentials.spec.ts`

**Steps:**
  1. Start with a fresh login page and leave both credential fields empty.
    - expect: Both fields are empty before submission.
  2. Activate Login.
    - expect: The user is not authenticated and remains on the login page.
    - expect: The page provides visible, actionable validation feedback identifying that credentials are required; a silent no-op is a failure.
    - expect: The current observed baseline produced no alert and no navigation after this action; record this as a validation defect if it remains unchanged.

#### 2.4. Reject an email without a password

**File:** `tests/login/login-credentials.spec.ts`

**Steps:**
  1. Start with a fresh login page, enter `qa-login-nonexistent@example.invalid` as the email, and leave the password blank.
    - expect: Only the email field contains a value.
  2. Activate Login.
    - expect: Authentication does not occur.
    - expect: The page identifies the missing password or displays a clear general credential-validation message.
    - expect: The user stays on the login page and can correct the password without re-entering the email.

#### 2.5. Reject a password without an email

**File:** `tests/login/login-credentials.spec.ts`

**Steps:**
  1. Start with a fresh login page, leave the email blank, and enter a synthetic password.
    - expect: Only the password field contains a value and it is masked.
  2. Activate Login.
    - expect: Authentication does not occur.
    - expect: The page identifies the missing email or displays a clear general credential-validation message.
    - expect: The user stays on the login page and can correct the email without re-entering the password.

#### 2.6. Reject malformed email input

**File:** `tests/login/login-credentials.spec.ts`

**Steps:**
  1. Start with a fresh login page and enter `not-an-email` as the email with a synthetic password.
    - expect: The malformed value can be entered or is rejected with clear email-specific validation.
  2. Activate Login if the form permits submission.
    - expect: No authenticated session is created.
    - expect: The form provides clear email-format or credential-validation feedback and remains usable for correction.

#### 2.7. Reject whitespace-only email input

**File:** `tests/login/login-credentials.spec.ts`

**Steps:**
  1. Start with a fresh login page and enter only spaces in the email field with a synthetic password.
    - expect: The email field contains whitespace only before submission.
  2. Activate Login.
    - expect: Whitespace is not accepted as a valid account identifier.
    - expect: Authentication does not occur and clear validation feedback is displayed.

### 3. Login Recovery and Registration Navigation

**Seed:** `tests/login.spec.ts`

#### 3.1. Open password recovery from the login form

**File:** `tests/login/login-navigation.spec.ts`

**Steps:**
  1. Start with a fresh login page and activate the Forgotten Password link associated with the login form.
    - expect: The browser navigates to the forgotten-password route.
    - expect: The page title and heading identify Forgot Your Password?.
    - expect: The recovery page explains that an account email is required and presents an email field, Continue action, and Back link.
  2. Activate Back.
    - expect: The browser returns to the Account Login page with the login form visible.

#### 3.2. Open registration from the New Customer section

**File:** `tests/login/login-navigation.spec.ts`

**Steps:**
  1. Start with a fresh login page and activate the Continue link in the New Customer section (not the recovery Continue button).
    - expect: The browser navigates to the account registration route.
    - expect: The page title identifies Register Account.
    - expect: Registration controls are displayed and the login form is no longer the active page content.

#### 3.3. Keep login and recovery destinations distinct

**File:** `tests/login/login-navigation.spec.ts`

**Steps:**
  1. Start on the login page and inspect the Forgotten Password link next to the password field and the similarly named account-sidebar link.
    - expect: Both recovery links lead to the forgotten-password route.
    - expect: The form link can be uniquely selected by exact accessible name so the test does not accidentally select a duplicate sidebar link.
  2. Return to the login page from recovery using the recovery page Back link.
    - expect: The destination is the account login route and the Account Login page is displayed.
