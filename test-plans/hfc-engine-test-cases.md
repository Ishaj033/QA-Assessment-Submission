# HFC (High-Frequency Check) Test Cases

## Objective

Verify that HFC rules identify unusual survey responses and apply the configured action correctly.

## Test Cases

### TC_HFC_001 – Verify match all (AND)

- Configure two HFC conditions.
- Provide answers that satisfy both conditions.
- Expected: HFC rule is triggered.

### TC_HFC_002 – Verify match any (OR)

- Configure two HFC conditions.
- Provide answers that satisfy only one condition.
- Expected: HFC rule is triggered.

### TC_HFC_003 – Verify numeric less-than operator

- Configure condition: q_3 < 6.
- Test values: 5, 6 and 7.
- Expected: Rule matches 5 only.

### TC_HFC_004 – Verify numeric greater-than operator

- Configure condition: q_3 > 16.
- Test values: 15, 16 and 17.
- Expected: Rule matches 17 only.

### TC_HFC_005 – Verify equality and inequality

- Test operators = and != with matching and non-matching answers.
- Expected: Each operator evaluates the answer correctly.

### TC_HFC_006 – Verify empty and not_empty

- Test an unanswered question and a question with an answer.
- Expected: empty matches blank values; not_empty matches populated values.

### TC_HFC_007 – Verify reask_once action

- Trigger an HFC rule configured with reask_once.
- Enter an unusual answer.
- Confirm the answer when asked again.
- Expected: The question is re-asked once; after confirmation, the answer is accepted and flagged.

### TC_HFC_008 – Verify reask_and_flag action

- Trigger a rule configured with reask_and_flag.
- Expected: User is asked again and the response is flagged.

### TC_HFC_009 – Verify flag_silently action

- Trigger a rule configured with flag_silently.
- Expected: A flag is recorded without displaying a re-ask prompt.

### TC_HFC_010 – Verify block action

- Trigger a rule configured with block.
- Expected: User cannot proceed until the answer is corrected.

### TC_HFC_011 – Verify supervisor flag

- Configure show_sup = 1.
- Trigger the HFC rule.
- Expected: The flag is available to the supervisor during review.

### TC_HFC_012 – Verify severity levels

- Test Critical, Hard, Soft and Observation.
- Expected: Each configured severity is retained and displayed correctly according to the application behavior.

## Additional Boundary Tests

For the sleep-hours question (q_3), the supplied schema defines a range of 0 to 24.

Test:

- -1: Below minimum
- 0: Minimum boundary
- 5: Within range
- 6: Within range
- 24: Maximum boundary
- 25: Above maximum
- Blank: Optional unanswered value

Expected: Values outside the configured range are rejected or reported according to the validation behavior.

## Assessment Findings / Clarifications

1. The supplied HFC JSON is syntactically invalid due to a missing comma.
2. The sample uses questioID, while Builder documentation specifies attr.
3. The HFC rule checks q_2 = Yes, but q_3 is visible only when q_2 = No.
4. Confirm the intended HFC rule and the expected behavior before using it in production.

## HFC Actions

- flag_silently: Record a flag without prompting.
- reask_once: Re-ask once, then accept and flag.
- reask_and_flag: Re-ask and always flag.
- block: Block until corrected.

## Supported Match Types

- all: AND
- any: OR
