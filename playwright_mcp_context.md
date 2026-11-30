## 1. Project Overview
- Project Name: CPC Automation Project
- Automation Tool: Playwright
- Language: TypeScript
- Test Framework: Playwright Test
- Browser: Chromium only
- Testing Type: Functional UI Automation
- Test Environment: QA / UAT

## 2. Automation Objectives
- Automate existing manual test cases.
- Validate end-to-end business workflows.
- Verify positive and negative scenarios.
- Validate UI elements, messages, buttons and navigation.
- Identify application defects through automated execution.
- Generate execution reports.

## 3. Browser Configuration
- Use Chromium only.
- Execute tests in headed mode when debugging.
- Use headless mode for regular CI execution.
- Do not use Firefox or WebKit.
- Use browser contexts to maintain isolated test sessions.

## 4. Coding Standards
- Use TypeScript.
- Follow Page Object Model (POM).
- Keep locators separate from test logic.
- Use reusable functions.
- Avoid hardcoded test data.
- Use meaningful test descriptions.
- Use async/await consistently.
- Avoid unnecessary fixed waits such as waitForTimeout().
- Prefer getByRole(), getByText(), getByLabel() and getByTestId().

## 5. Test Case Management
- Maintain test case IDs.
- Use meaningful test names.
- Map automation scripts to manual test case IDs.
- Use the following naming convention:

TC001 - Login with valid credentials
TC002 - Login with invalid credentials
TC003 - Logout functionality
TC004 - Search functionality
TC005 - Validate mandatory fields

## 6. Test Execution
- Execute tests using Playwright Test Runner.
- Capture screenshots for failures.
- Enable video or trace when required.
- Generate HTML execution reports.
- Include Passed, Failed, Skipped and duration details.

## 7. Test Data Management
- Store test data separately.
- Do not hardcode passwords.
- Use environment variables for credentials.
- Maintain separate QA and UAT configurations.

## 8. Defect Reporting
For failed test cases, capture:
- Test Case ID
- Scenario Name
- Steps to Reproduce
- Expected Result
- Actual Result
- Screenshot
- Error Message
- Execution Environment

## 9. Azure DevOps Integration
- Maintain mapping between test case IDs and automation scripts.
- Publish automated execution results to Azure DevOps Pipelines.
- Maintain execution reports.
- Link failed scenarios to Azure Boards defects where applicable.

## 10. MCP Instructions
- Understand the existing project structure before creating scripts.
- Reuse existing page objects and utilities.
- Do not overwrite existing test scripts without permission.
- Ask for clarification when requirements are unclear.
- Generate clean, maintainable and reusable automation scripts.
- Explain the generated code and execution steps.