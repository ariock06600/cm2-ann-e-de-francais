import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createInitialProgressState,
  evaluateWritingChecks,
  getChapterStats,
  getDomainStats,
  getGlobalStats,
  getLevelInfo,
  isAcceptedAnswer,
  markLessonAsRead,
  normalizeFrenchAnswer,
  recordExerciseAttempt,
  shuffleDeterministic,
} from './scoring';
import { ALL_CHAPTERS, MILESTONE_BADGES } from '../data/curriculum';

test('normalizeFrenchAnswer handles smart apostrophes, casing, spaces, and trailing punctuation', () => {
  assert.equal(normalizeFrenchAnswer("  L’élève  "), "l'élève");
  assert.equal(normalizeFrenchAnswer('Nous protégeons.'), 'nous protégeons');
  assert.equal(isAcceptedAnswer("s'exclama-t-elle", ['s’exclama-t-elle']), true);
  assert.equal(isAcceptedAnswer('écouté', ['écouter']), false);
});

test('evaluateWritingChecks validates dialogue dashes, word count, punctuation, and respectful vocabulary', () => {
  const checks = [
    {
      id: 'dash',
      label: 'Tiret',
      type: 'dialogue_dash' as const,
      hint: '',
    },
    {
      id: 'words',
      label: 'Mots',
      type: 'min_words' as const,
      value: 8,
      hint: '',
    },
    {
      id: 'punct',
      label: 'Ponctuation',
      type: 'punctuation' as const,
      hint: '',
    },
    {
      id: 'kind',
      label: 'Respect',
      type: 'contains_any' as const,
      value: ['bonjour', 'ensemble', 'merci'],
      hint: '',
    },
  ];

  const goodText = '— Bonjour, veux-tu jouer ensemble dans la cour ?\n— Oui, merci !';
  const goodResults = evaluateWritingChecks(goodText, checks);
  assert.equal(goodResults.every((r) => r.passed), true);

  const weakText = 'salut';
  const weakResults = evaluateWritingChecks(weakText, checks);
  assert.equal(weakResults.every((r) => !r.passed), true);
});

test('recordExerciseAttempt rewards perseverance on retry and unlocks chapter badge after 5 completed exercises', () => {
  const chapter = ALL_CHAPTERS[0];
  let state = createInitialProgressState();

  const readRes = markLessonAsRead(state, chapter.id);
  state = readRes.nextState;
  assert.equal(readRes.xpEarned, 15);
  assert.equal(state.chapters[chapter.id].lessonRead, true);

  // First attempt fails (1/4 = 25%) -> still awards effort XP
  const failOutcome = recordExerciseAttempt(
    state,
    chapter,
    chapter.exercises[0].id,
    1,
    4,
    ALL_CHAPTERS,
    MILESTONE_BADGES,
  );
  state = failOutcome.nextState;
  assert.equal(failOutcome.exercisePassed, false);
  assert.ok(failOutcome.xpEarned > 0);
  assert.equal(failOutcome.newlyUnlockedChapterBadge, false);

  // Retry succeeds (4/4) -> unlocks perseverance milestone + passes exercise
  const retryOutcome = recordExerciseAttempt(
    state,
    chapter,
    chapter.exercises[0].id,
    4,
    4,
    ALL_CHAPTERS,
    MILESTONE_BADGES,
  );
  state = retryOutcome.nextState;
  assert.equal(retryOutcome.exercisePassed, true);
  assert.ok(retryOutcome.xpEarned > 0);
  assert.equal(
    retryOutcome.newlyUnlockedMilestones.some((m) => m.id === 'milestone-perseverance'),
    true,
  );

  // Complete remaining 4 exercises
  for (let i = 1; i < 5; i++) {
    const out = recordExerciseAttempt(
      state,
      chapter,
      chapter.exercises[i].id,
      3,
      4,
      ALL_CHAPTERS,
      MILESTONE_BADGES,
    );
    state = out.nextState;
    if (i < 4) {
      assert.equal(out.newlyUnlockedChapterBadge, false);
    } else {
      assert.equal(out.newlyUnlockedChapterBadge, true);
    }
  }

  const chStats = getChapterStats(state, chapter);
  assert.equal(chStats.completedCount, 5);
  assert.equal(chStats.percent, 100);
  assert.equal(chStats.badgeUnlocked, true);

  const domStats = getDomainStats(state, chapter.domainId, ALL_CHAPTERS);
  assert.equal(domStats.completedChapters, 1);
  assert.equal(domStats.completedExercises, 5);

  const globStats = getGlobalStats(state, ALL_CHAPTERS);
  assert.equal(globStats.unlockedChapterBadges, 1);
  assert.ok(globStats.xp >= 200);
  assert.ok(getLevelInfo(globStats.xp).level >= 2);
});

test('shuffleDeterministic is reproducible and preserves all elements', () => {
  const input = ['a', 'b', 'c', 'd', 'e'];
  const first = shuffleDeterministic(input, 'seed-1');
  const second = shuffleDeterministic(input, 'seed-1');
  assert.deepEqual(first, second);
  assert.deepEqual([...first].sort(), input);
});
