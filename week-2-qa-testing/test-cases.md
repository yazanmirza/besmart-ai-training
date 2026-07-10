# QuickWave Manual Testing - Smoke Test

## Environment

* Website: QuickWave Staging
* URL: https://quickwave-production-staging.up.railway.app/
* Browser: Google Chrome
* OS: Windows
* Tester: Smart Sphere
* Test Type: Smoke Testing
* Status: Completed

## Smoke Test Results

| ID     | Page        | Test Scenario             | Steps                                                   | Expected Result                                       | Actual Result                            | Status |
| ------ | ----------- | ------------------------- | ------------------------------------------------------- | ----------------------------------------------------- | ---------------------------------------- | ------ |
| ST-001 | Home Page   | Open homepage             | Open the website URL                                    | Homepage should load successfully                     | Homepage loaded successfully             | Pass   |
| ST-002 | Home Page   | Login button navigation   | Click the Login button                                  | Login page should open                                | Login page opened successfully           | Pass   |
| ST-003 | Home Page   | Sign Up button navigation | Click the Sign Up Free button                           | Sign Up page should open                              | Sign Up page opened successfully         | Pass   |
| ST-004 | Login Page  | Forgot Password link      | Open Login page, then click Forgot Password             | Forgot Password page should open                      | Forgot Password page opened successfully | Pass   |
| ST-005 | Home Page   | Navigation links          | Click Features, Pricing, and Contact links              | Page should scroll or navigate to the correct section | Links worked correctly                   | Pass   |
| ST-006 | Mobile View | Responsive layout         | Open the website using mobile view from Chrome DevTools | Website should display correctly on mobile screen     | Mobile layout displayed correctly        | Pass   |

## Summary

Smoke testing was completed successfully.
All main pages and basic navigation functions worked as expected.
No critical issues were found during this testing phase.
