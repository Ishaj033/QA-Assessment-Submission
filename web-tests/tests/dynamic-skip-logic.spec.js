const { test, expect } = require('@playwright/test');

// Evaluates a question's visibility using the supplied answers.
function shouldShowQuestion(visibilityLogic, answers) {
  if (!visibilityLogic || visibilityLogic.enabled !== true) {
    return true;
  }

  const actualAnswer = answers[visibilityLogic.targetQuestion];

  if (actualAnswer === undefined || actualAnswer === null) {
    return false;
  }

  switch (visibilityLogic.condition) {
    case 'equals':
      return actualAnswer === visibilityLogic.value;

    case 'not_equals':
      return actualAnswer !== visibilityLogic.value;

    default:
      throw new Error(
        `Unsupported visibility condition: ${visibilityLogic.condition}`
      );
  }
}

test.describe('Student Daily Habits Survey - Skip Logic', () => {

  const q4Visibility = {
    enabled: true,
    targetQuestion: 'q_3',
    condition: 'equals',
    value: 'No'
  };

  const q6Visibility = {
    enabled: true,
    targetQuestion: 'q_5',
    condition: 'equals',
    value: 'Yes'
  };

  test('TC_VIS_001 - Show q_4 when homework answer is No', () => {
    const answers = { q_3: 'No' };

    expect(shouldShowQuestion(q4Visibility, answers)).toBe(true);
  });

  test('TC_VIS_002 - Hide q_4 when homework answer is Yes', () => {
    const answers = { q_3: 'Yes' };

    expect(shouldShowQuestion(q4Visibility, answers)).toBe(false);
  });

  test('TC_VIS_003 - Show q_6 when outdoor play answer is Yes', () => {
    const answers = { q_5: 'Yes' };

    expect(shouldShowQuestion(q6Visibility, answers)).toBe(true);
  });

  test('TC_VIS_004 - Hide q_6 when outdoor play answer is No', () => {
    const answers = { q_5: 'No' };

    expect(shouldShowQuestion(q6Visibility, answers)).toBe(false);
  });

  test('TC_VIS_005 - Hide conditional question when parent answer is missing', () => {
    const answers = {};

    expect(shouldShowQuestion(q4Visibility, answers)).toBe(false);
  });

  test('TC_VIS_006 - Show question when visibility logic is disabled', () => {
    const visibilityLogic = { enabled: false };

    expect(shouldShowQuestion(visibilityLogic, {})).toBe(true);
  });

  test('TC_VIS_007 - Re-evaluate visibility when answer changes', () => {
    const answers = { q_3: 'No' };

    expect(shouldShowQuestion(q4Visibility, answers)).toBe(true);

    answers.q_3 = 'Yes';

    expect(shouldShowQuestion(q4Visibility, answers)).toBe(false);
  });

});
