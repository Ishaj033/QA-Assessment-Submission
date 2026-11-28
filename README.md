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

---

# Assessment Scenarios and QA Strategy

## Part 1: Offline Data Synchronization

### Scenario A: Duplicate Local Survey IDs

Two field workers may create surveys offline and receive the same device-generated local ID.

**Testing approach:**

- Use a unique submission ID for every survey submission.
- Include worker ID and device ID in the sync payload.
- Verify that identical local IDs from different workers do not overwrite records.
- Verify that retrying the same submission does not create duplicate records.
- Test simultaneous sync requests and backend load handling.

**Tools:** Postman, Node.js mock API, Charles Proxy, ADB.

**Result:** The mock API accepted two submissions with the same local survey ID but different submission IDs. Both records remained separate. A repeated submission was rejected with HTTP 409.

### Scenario B: Dynamic JSON Survey Forms

**Testing approach:**

- Validate all configured input types.
- Verify required and optional fields.
- Test skip logic for positive and negative conditions.
- Verify that changing a parent answer updates dependent question visibility.
- Test repeating roster entries and data persistence.
- Perform regression testing whenever survey schema changes.

**Automation:** Playwright for repeatable skip-logic and validation checks.

**Manual testing:** Exploratory testing for complex form navigation, usability, and unexpected combinations.

### Scenario C: Room Database and WorkManager

**Local database verification:**

1. Connect an authorized Android test device using ADB.
2. Identify the application package name.
3. Use Android Studio Database Inspector with a debuggable build to inspect the Room SQLite database.
4. Verify pending survey records before synchronization.
5. Compare local records with backend records after successful synchronization.

**Background sync verification:**

1. Save survey data while offline.
2. Restore network connectivity.
3. Monitor WorkManager jobs and application logs.
4. Simulate a server HTTP 500 response using a controlled test environment.
5. Verify retry behavior and confirm that local data is retained until successful synchronization.

**Tools:** Android Studio Database Inspector, ADB, Logcat, WorkManager logs, Charles Proxy.

---

## Part 2: Performance and Validation

### Scenario D: Application Crash During Video Training

**Testing approach:**

- Reproduce the issue on a device with 4GB RAM.
- Play multiple training videos consecutively.
- Monitor memory consumption and CPU usage.
- Check application logs for crashes and ANRs.
- Test with low available storage.
- Repeat the test with different video sizes and network conditions.

**Tools:** Android Profiler, ADB, Logcat, Android Studio.

**Expected result:** The application should remain stable, release unused resources, and allow users to resume training without losing progress.

### Scenario E: HFC Cross-Question Validation

**Example rules:**

Rule 1:

- Age < 15 AND Education = College
- Expected action: Reask and flag.

Rule 2:

- Sleep Well = Yes AND Sleep Hours < 6
- Expected action: Reask and flag.

**Test approach:**

- Test when all conditions match.
- Test when only one condition matches.
- Test when no conditions match.
- Test boundary values.
- Test missing and invalid answers.
- Verify that reasking does not create an infinite loop.
- Verify that flagged responses are recorded correctly.

Refer to `hfc-engine-test-cases.md` for detailed test coverage.

---

## Part 3: QA Process and Planning

### First 30 Days as QA Engineer

**Week 1: Understanding the Product**

- Understand application architecture and business requirements.
- Review existing documentation and user stories.
- Understand offline data collection and synchronization workflows.
- Set up the testing environment.

**Week 2: Test Planning**

- Prepare test scenarios and test cases.
- Identify high-risk application areas.
- Perform smoke and functional testing.
- Understand existing defects and limitations.

**Week 3: Automation and Integration**

- Automate stable and repeatable test scenarios.
- Perform API and database testing.
- Validate synchronization, skip logic, and HFC rules.
- Integrate automated tests into the regression process.

**Week 4: Regression and Reporting**

- Execute regression testing.
- Perform exploratory and usability testing.
- Report defects with clear reproduction steps.
- Share test results and quality risks with stakeholders.

### Entry Criteria

- Requirements and acceptance criteria are available.
- Test environment is accessible.
- Test data is prepared.
- Build is deployed and basic smoke testing is successful.

### Exit Criteria

- Planned test cases are executed.
- Critical and high-priority defects are resolved or formally accepted.
- Regression testing is completed.
- Test results and known risks are documented.

### AI Usage in QA

AI tools can help generate test scenarios from dynamic JSON schemas, identify missing edge cases, create sample test data, and improve test documentation.

However, generated tests must be reviewed and validated by QA engineers before execution.

### Automation vs Manual Testing

**Automation is suitable for:**

- Repeated regression tests.
- API response validation.
- Skip-logic rules.
- Data integrity checks.
- Stable workflows.

**Manual testing is suitable for:**

- Exploratory testing.
- Usability and accessibility.
- Visual layout validation.
- Real-device testing.
- Complex offline and network-interruption scenarios.

### Tool Selection

- Playwright: Web automation.
- Postman: API testing.
- Node.js: Local mock API.
- ADB: Android debugging and device inspection.
- Android Studio: Database inspection and performance profiling.
- GitHub: Version control and submission.

---

## Part 4: Rural User Experience

### Design Considerations

- Use simple language and support local languages.
- Provide large buttons and touch-friendly controls.
- Use recognizable icons and visual instructions.
- Maintain good contrast for outdoor visibility.
- Minimize unnecessary navigation.
- Provide clear offline and synchronization indicators.

### Training Video Hub - Evaluation

Potential UX risks:

1. The Next button may be hidden below long paragraphs.
2. Users may not know whether the video has finished.
3. Small text may be difficult to read.
4. Poor contrast may affect outdoor visibility.
5. Users may accidentally tap small controls.
6. Lack of progress feedback may confuse users.

**Suggested improvements:**

- Display video completion status.
- Keep the Next button visible or clearly indicate that users need to scroll.
- Use readable fonts and high-contrast colors.
- Provide clear progress indicators.
- Use simple icons and consistent navigation.

### Defect Communication

Each defect report should include:

- Clear defect title.
- Environment and device details.
- Preconditions.
- Steps to reproduce.
- Expected result.
- Actual result.
- Screenshot or screen recording.
- Severity and priority.

QA should communicate defects constructively, focusing on user impact and evidence rather than assigning blame.
