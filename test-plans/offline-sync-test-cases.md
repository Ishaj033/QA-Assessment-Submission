# Offline Data Storage and Sync Test Cases

## Objective

Verify that survey responses are saved safely when the device is offline and synchronized correctly when internet connectivity is restored.

## Test Cases

### TC_OFF_001 – Save survey while offline

- Preconditions: User is onboarded and training is completed.
- Steps:
  1. Enable airplane mode.
  2. Open the survey.
  3. Enter valid answers.
  4. Save or submit the survey.
- Expected: Survey is saved locally without internet access.

### TC_OFF_002 – Verify data after app restart

- Steps:
  1. Save a survey while offline.
  2. Close the application.
  3. Reopen the application.
  4. Open the saved survey.
- Expected: Previously entered answers are retained.

### TC_OFF_003 – Sync when internet is restored

- Steps:
  1. Submit a survey while offline.
  2. Enable internet connectivity.
  3. Wait for background synchronization.
- Expected: Survey is uploaded successfully and appears in the synced count.

### TC_OFF_004 – Prevent duplicate submissions

- Steps:
  1. Submit a survey.
  2. Allow synchronization to complete.
  3. Trigger synchronization again for the same submission.
- Expected: The server must not create a duplicate record for the same submission.

### TC_OFF_005 – Handle two workers with the same local survey ID

- Steps:
  1. Ankit submits a survey with local_survey_id = survey_001.
  2. Pooja submits a different survey with local_survey_id = survey_001.
  3. Synchronize both submissions.
- Expected: Both submissions are stored independently without overwriting each other.

### TC_OFF_006 – Handle network interruption during sync

- Steps:
  1. Submit a survey while offline.
  2. Restore internet connectivity.
  3. Interrupt the network during synchronization.
  4. Restore connectivity again.
- Expected: Synchronization retries safely without data loss or duplicate records.

### TC_OFF_007 – Verify pending and synced counts

- Steps:
  1. Submit multiple surveys offline.
  2. Verify pending sync count.
  3. Restore internet connectivity.
  4. Wait for synchronization.
- Expected: Pending count decreases and synced count increases accurately.

### TC_OFF_008 – Verify data integrity after sync

- Steps:
  1. Submit a survey with multiple answers.
  2. Synchronize the survey.
  3. Compare the original answers with the server-stored answers.
- Expected: All answers and submission details remain unchanged.

## Important Test Data

- Worker 1: ANKIT001
- Worker 2: POOJA001
- Same local survey ID: survey_001
- Different submission IDs: Unique UUIDs

## Risks to Consider

- Data loss after app restart.
- Duplicate records after retry.
- One worker's data overwriting another worker's data.
- Partial upload due to network interruption.
- Incorrect pending and synced counts.
