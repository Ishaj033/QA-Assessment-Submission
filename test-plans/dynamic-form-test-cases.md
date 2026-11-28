# Dynamic Survey Form - Test Cases

## Objective

Validate dynamic survey forms, input types, skip logic, field validations, and repeating roster functionality.

| Test Case ID | Test Scenario             | Test Steps                              | Expected Result                                                  |
| ------------ | ------------------------- | --------------------------------------- | ---------------------------------------------------------------- |
| DF_001       | Verify form loading       | Open the survey form                    | All configured questions should load correctly                   |
| DF_002       | Required field validation | Leave a required field blank and submit | Validation message should appear                                 |
| DF_003       | Text field validation     | Enter valid text                        | Text should be accepted                                          |
| DF_004       | Number field validation   | Enter a valid number                    | Number should be accepted                                        |
| DF_005       | Number minimum boundary   | Enter a value below the minimum         | Validation message should appear                                 |
| DF_006       | Number maximum boundary   | Enter a value above the maximum         | Validation message should appear                                 |
| DF_007       | Dropdown selection        | Select an available option              | Selected option should be saved                                  |
| DF_008       | Skip logic - Yes          | Select Yes for a parent question        | Dependent question should appear when configured                 |
| DF_009       | Skip logic - No           | Select No for a parent question         | Dependent question should remain hidden when configured          |
| DF_010       | Dynamic visibility update | Change the parent answer                | Dependent question visibility should update                      |
| DF_011       | Hidden field validation   | Hide a dependent required question      | Hidden question should not block submission                      |
| DF_012       | Multiple conditions       | Test all configured conditions          | Question should appear only when the configured conditions match |
| DF_013       | Repeating roster          | Add multiple roster entries             | Each entry should be saved separately                            |
| DF_014       | Edit roster entry         | Update an existing roster entry         | Updated information should be displayed                          |
| DF_015       | Offline form completion   | Complete and save a form offline        | Responses should be saved locally                                |
| DF_016       | Form data persistence     | Close and reopen the form               | Previously saved responses should remain available               |

## Additional Negative Scenarios

- Enter special characters in text fields.
- Submit a form with missing required answers.
- Enter blank and invalid numeric values.
- Change parent answers after completing dependent questions.
- Add multiple roster entries and remove one.
- Navigate backward and forward between form sections.
- Interrupt the application while saving a form.

## Expected Quality Criteria

- Questions should follow the configured survey schema.
- Skip logic should work correctly.
- Invalid data should display meaningful validation messages.
- Hidden questions should not cause unexpected validation failures.
- Responses should remain consistent during navigation and offline usage.
