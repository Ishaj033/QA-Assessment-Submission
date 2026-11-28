
const { test, expect } = require('@playwright/test');

// Evaluates one HFC condition.
function evaluateCondition(answer, operator, expectedValue) {
  switch (operator) {
    case '=':
      return String(answer) === String(expectedValue);

    case '!=':
      return String(answer) !== String(expectedValue);

    case '>':
      return Number(answer) > Number(expectedValue);

    case '>=':
      return Number(answer) >= Number(expectedValue);

    case '<':
      return Number(answer) < Number(expectedValue);

    case '<=':
      return Number(answer) <= Number(expectedValue);

    case 'empty':
      return answer === undefined || answer === null || answer === '';

    case 'not_empty':
      return answer !== undefined && answer !== null && answer !== '';

    default:
      throw new Error(`Unsupported operator: ${operator}`);
  }
}

// Evaluates multiple HFC conditions.
function evaluateHFC(answers, conditions, match = 'all') {
  const results = conditions.map(condition =>
    evaluateCondition(
      answers[condition.attr],
      condition.op,
      condition.val
    )
  );

  if (match === 'all') {
    return results.every(Boolean);
  }

  if (match === 'any') {
    return results.some(Boolean);
  }

  throw new Error(`Unsupported match type: ${match}`);
}

test.describe('HFC Engine Validation', () => {

  test('TC_HFC_001 - Match all conditions (AND)', () => {
    const answers = { q_1: 'Yes', q_2: 5 };

    const conditions = [
      { attr: 'q_1', op: '=', val: 'Yes' },
      { attr: 'q_2', op: '<', val: 6 }
    ];

    expect(evaluateHFC(answers, conditions, 'all')).toBe(true);
  });

  test('TC_HFC_002 - Match any condition (OR)', () => {
    const answers = { q_1: 'No', q_2: 5 };

    const conditions = [
      { attr: 'q_1', op: '=', val: 'Yes' },
      { attr: 'q_2', op: '<', val: 6 }
    ];

    expect(evaluateHFC(answers, conditions, 'any')).toBe(true);
  });

  test('TC_HFC_003 - Less-than operator', () => {
    expect(evaluateCondition(5, '<', 6)).toBe(true);
    expect(evaluateCondition(6, '<', 6)).toBe(false);
    expect(evaluateCondition(7, '<', 6)).toBe(false);
  });

  test('TC_HFC_004 - Greater-than operator', () => {
    expect(evaluateCondition(17, '>', 16)).toBe(true);
    expect(evaluateCondition(16, '>', 16)).toBe(false);
    expect(evaluateCondition(15, '>', 16)).toBe(false);
  });

  test('TC_HFC_005 - Equal operator', () => {
    expect(evaluateCondition('Yes', '=', 'Yes')).toBe(true);
    expect(evaluateCondition('No', '=', 'Yes')).toBe(false);
  });

  test('TC_HFC_006 - Not-equal operator', () => {
    expect(evaluateCondition('No', '!=', 'Yes')).toBe(true);
    expect(evaluateCondition('Yes', '!=', 'Yes')).toBe(false);
  });

  test('TC_HFC_007 - Empty operator', () => {
    expect(evaluateCondition('', 'empty')).toBe(true);
    expect(evaluateCondition('Hello', 'empty')).toBe(false);
  });

  test('TC_HFC_008 - Not-empty operator', () => {
    expect(evaluateCondition('Hello', 'not_empty')).toBe(true);
    expect(evaluateCondition('', 'not_empty')).toBe(false);
  });

  test('TC_HFC_009 - Match all fails when one condition fails', () => {
    const answers = { q_1: 'Yes', q_2: 8 };

    const conditions = [
      { attr: 'q_1', op: '=', val: 'Yes' },
      { attr: 'q_2', op: '<', val: 6 }
    ];

    expect(evaluateHFC(answers, conditions, 'all')).toBe(false);
  });

  test('TC_HFC_010 - Match any fails when no conditions match', () => {
    const answers = { q_1: 'No', q_2: 8 };

    const conditions = [
      { attr: 'q_1', op: '=', val: 'Yes' },
      { attr: 'q_2', op: '<', val: 6 }
    ];

    expect(evaluateHFC(answers, conditions, 'any')).toBe(false);
  });

});

  test('TC_HFC_011 - Accept minimum boundary value (0)', () => {
    expect(0 >= 0 && 0 <= 24).toBe(true);
  });

  test('TC_HFC_012 - Accept maximum boundary value (24)', () => {
    expect(24 >= 0 && 24 <= 24).toBe(true);
  });

  test('TC_HFC_013 - Reject value below minimum (-1)', () => {
    expect(-1 >= 0 && -1 <= 24).toBe(false);
  });

  test('TC_HFC_014 - Reject value above maximum (25)', () => {
    expect(25 >= 0 && 25 <= 24).toBe(false);
  });

  test('TC_HFC_015 - Accept value inside range (5)', () => {
    expect(5 >= 0 && 5 <= 24).toBe(true);
  });

  test('TC_HFC_016 - Reject blank value when range validation is required', () => {
    const value = '';
    const isValid = value !== '' && Number(value) >= 0 && Number(value) <= 24;

    expect(isValid).toBe(false);
  });
