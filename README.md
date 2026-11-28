# QA Engineer Take-Home Assessment

## Project Overview

This repository contains QA test documentation and automated tests for an offline-first survey application and dynamic survey builder.

## Tools Used

- Playwright
- JavaScript
- Node.js
- Postman
- Git and GitHub
- Android Debug Bridge (ADB)

## Automated Testing

### Dynamic Visibility Testing

- Conditional question visibility
- Yes/No response handling
- Missing parent answer
- Disabled visibility rules
- Re-evaluation when answers change

### HFC Validation Testing

- AND / OR condition evaluation
- Numeric comparison operators
- Equality and inequality
- Empty and not-empty conditions
- Numeric boundary-value testing

## Manual Test Documentation

- Offline storage and synchronization
- Dynamic form behavior
- HFC validation
- UI and UX testing

## Test Execution

Navigate to the web-tests directory:

```bash
cd web-tests
npm install
npx playwright install chromium
npm test
```

## Current Automation Coverage

- Dynamic visibility: 7 tests
- HFC validation and boundary tests: 16 tests
- Total: 23 tests

## Known Limitations

- Automated tests currently validate rule-evaluation logic, not the actual Survey Builder UI.
- Live API synchronization testing requires the actual backend endpoint and API contract.
- Android device testing requires an accessible application build and test device.
- The supplied sample schema contains an HFC syntax and logic inconsistency that needs clarification.

## Future Improvements

- Browser-based end-to-end testing.
- API synchronization and duplicate-submission testing.
- Android offline and background synchronization testing.
- Integration testing for HFC re-ask and supervisor flag behavior.
