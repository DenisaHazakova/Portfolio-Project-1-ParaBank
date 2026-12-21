# Portfolio-Project-1-ParaBank

From exploratory testing of the ParaBank website, through test scenario writing and test case execution, to API testing, automation testing and performance testing.

## Project Description

This project covers the testing lifecycle for the ParaBank demo banking application (https://parabank.parasoft.com). It starts with exploratory testing, test scenarios and test cases, then moves to API testing with Postman, browser automation with Playwright, and a performance test with JMeter. Bugs found along the way are logged in `Bugs.csv`.

## Tools Used

- **Exploratory and manual testing:** test scenarios and test cases (CSV)
- **API testing:** Postman
- **Automation testing:** Playwright (JavaScript), Faker for generated test data
- **Performance testing:** Apache JMeter 5.6.3
- **Bug tracking:** `Bugs.csv`

## How to Run Playwright Tests

Requirements: Node.js, npm, and Google Chrome installed on your machine.

```bash
cd playwright-tests
npm install
npx playwright test
```

To run a single file:

```bash
npx playwright test tests/transfer.spec.js
```

To open the HTML report after a run:

```bash
npx playwright show-report
```

## Test Coverage Summary

| Area                            | Playwright test              | JMeter                        | Status                                                 |
| ------------------------------- | ---------------------------- | ----------------------------- | ------------------------------------------------------ |
| Registration                    | `tests/registration.spec.js` | Registration stage (50 users) | Playwright: passing. JMeter: 50 users created          |
| Login / logout                  | `tests/login.spec.js`        | Login stage (50 users)        | Playwright: passing. JMeter: 68% errors (rate limited) |
| Account overview                | Not automated                | Accounts Overview stage       | JMeter: 92% errors under burst load (rate limited)     |
| Transfer funds between accounts | `tests/transfer.spec.js`     | Not included                  | Playwright: passing                                    |
| Bill payment                    | Not planned                  | Not planned                   | Not built                                              |
| Transaction search              | Not planned                  | Not planned                   | Not built                                              |
| Balance verification            | Not planned                  | Not planned                   | Not built                                              |

Each test registers a fresh user with Faker-generated data, because ParaBank does not keep test sessions or accounts reliably across days.

## Performance Testing (JMeter)

The JMeter plan runs three stages: registration of 50 users written to a CSV file, login for 50 users, and account overview requests. The main finding is that ParaBank returns `429 Too Many Requests` after roughly 18 rapid requests from a single IP, so the rate limit, not the test logic, is the bottleneck under burst load.

## Bug Summary

10 entries in `Bugs.csv`: 7 open (New), 1 cannot reproduce, 2 rejected as not defects.

| ID       | Scenario                                                                  | Related TS / TC         | Type                          | Severity | Status           | Notes                                                      |
| -------- | ------------------------------------------------------------------------- | ----------------------- | ----------------------------- | -------- | ---------------- | ---------------------------------------------------------- |
| BUG_001  | User can access account pages after logout                                | TS_033 / TC_007         | Security                      | Low      | New              |                                                            |
| BUG_002  | New account can be created when balance on existing account is below $100 | TS_038 / TC_009         | Functional                    | Critical | New              |                                                            |
| BUG_003a | Transfer of $0 is possible                                                | TS_064 / -              | Functional (input validation) | Medium   | New              | Found during exploration                                   |
| BUG_003b | Transfer of negative amount is possible                                   | TS_068 / -              | Functional (input validation) | Medium   | New              | Found during exploration                                   |
| BUG_004  | Balance not correctly displayed on Account Details page                   | TS_051 / TC_013         | -                             | -        | Rejected         | Not a defect                                               |
| BUG_005  | Login with valid credentials fails                                        | TS_022 / -              | -                             | -        | Rejected         | Credentials stopped working after demo site database reset |
| BUG_006  | Transfer above balance is not blocked                                     | TS_065 / TC_015         | Functional (business rule)    | Critical | New              |                                                            |
| BUG_007  | Bill Pay amount above balance is accepted                                 | TS_093 / TC_019         | Functional (business rule)    | Critical | New              |                                                            |
| BUG_008  | Incorrect confirmation message after Update Profile                       | TS_122 / TC_025         | Content / UI text             | Low      | New              |                                                            |
| BUG_009  | Loan request does not redirect to loan details                            | TS_126, TS_129 / TC_027 | Functional                    | -        | Cannot Reproduce |                                                            |

Full bug list: see `Bugs.csv`.

## Author

**Denisa Hazáková**
LinkedIn: https://www.linkedin.com/in/denisa-hazáková-a7ab90193
