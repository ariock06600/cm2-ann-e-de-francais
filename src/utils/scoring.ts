import type {
  ChapterDefinition,
  ChapterProgress,
  DomainId,
  EcritureRuleCheck,
  MilestoneBadge,
  StudentProgressState,
} from '../types/curriculum';

export const PROGRESS_SCHEMA_VERSION = 1;
export const PASS_RATIO_THRESHOLD = 0.6;

export function createInitialProgressState(): StudentProgressState {
  return {
    version: PROGRESS_SCHEMA_VERSION,
    xp: 0,
    totalAttempts: 0,
    lastVisitedChapterId: null,
    chapters: {},
  };
}

export function normalizeFrenchAnswer(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/[’‘`]/g, "'")
    .replace(/\s+/g, ' ')
    .replace(/\s*'\s*/g, "'")
    .replace(/[.!?,;:]+$/g, '')
    .trim();
}

export function isAcceptedAnswer(input: string, acceptedAnswers: string[]): boolean {
  const normalized = normalizeFrenchAnswer(input);
  if (!normalized) return false;
  return acceptedAnswers.some((candidate) => normalizeFrenchAnswer(candidate) === normalized);
}

export function isExercisePassed(score: number, maxScore: number): boolean {
  if (maxScore <= 0) return false;
  return score / maxScore >= PASS_RATIO_THRESHOLD;
}

export function evaluateWritingChecks(
  rawText: string,
  checks: EcritureRuleCheck[],
): { checkId: string; passed: boolean; label: string; hint: string }[] {
  const trimmed = rawText.trim();
  const normalizedLower = normalizeFrenchAnswer(trimmed);
  const words = trimmed
    .split(/\s+/)
    .map((w) => w.replace(/^[^a-zA-ZÀ-ÿ0-9]+|[^a-zA-ZÀ-ÿ0-9]+$/g, ''))
    .filter(Boolean);

  return checks.map((check) => {
    let passed = false;
    switch (check.type) {
      case 'min_words': {
        const min = typeof check.value === 'number' ? check.value : 8;
        passed = words.length >= min;
        break;
      }
      case 'capital_start': {
        const firstLetterMatch = trimmed.match(/[A-ZÀ-Ýa-zà-ÿ]/);
        passed = Boolean(
          firstLetterMatch && firstLetterMatch[0] === firstLetterMatch[0].toUpperCase(),
        );
        break;
      }
      case 'punctuation': {
        passed = /[.!?»"]\s*$/.test(trimmed);
        break;
      }
      case 'dialogue_dash': {
        passed = /(^|\n)\s*[-–—«]/.test(trimmed);
        break;
      }
      case 'contains_any': {
        const keywords = Array.isArray(check.value) ? check.value : [];
        passed = keywords.some((kw) =>
          normalizedLower.includes(normalizeFrenchAnswer(kw)),
        );
        break;
      }
    }
    return {
      checkId: check.id,
      passed,
      label: check.label,
      hint: check.hint,
    };
  });
}

export function getLevelInfo(xp: number): {
  level: number;
  title: string;
  currentLevelXp: number;
  nextLevelXp: number;
  progressPercent: number;
} {
  const levels = [
    { minXp: 0, title: 'Apprenti Lecteur' },
    { minXp: 150, title: 'Curieux des Mots' },
    { minXp: 380, title: 'Bâtisseur de Phrases' },
    { minXp: 700, title: 'Artisan de la Langue' },
    { minXp: 1100, title: 'Ambassadeur du Respect' },
    { minXp: 1600, title: 'Maître Plume CM2' },
  ];

  let idx = 0;
  for (let i = 0; i < levels.length; i++) {
    if (xp >= levels[i].minXp) {
      idx = i;
    }
  }

  const current = levels[idx];
  const next = levels[idx + 1];

  if (!next) {
    return {
      level: levels.length,
      title: current.title,
      currentLevelXp: xp,
      nextLevelXp: xp,
      progressPercent: 100,
    };
  }

  const span = next.minXp - current.minXp;
  const into = xp - current.minXp;

  return {
    level: idx + 1,
    title: current.title,
    currentLevelXp: into,
    nextLevelXp: span,
    progressPercent: Math.min(100, Math.round((into / span) * 100)),
  };
}

export function getOrCreateChapterProgress(
  state: StudentProgressState,
  chapterId: string,
): ChapterProgress {
  return (
    state.chapters[chapterId] ?? {
      lessonRead: false,
      exercises: {},
      badgeUnlocked: false,
    }
  );
}

export function markLessonAsRead(
  state: StudentProgressState,
  chapterId: string,
): { nextState: StudentProgressState; xpEarned: number } {
  const existing = getOrCreateChapterProgress(state, chapterId);
  if (existing.lessonRead && state.lastVisitedChapterId === chapterId) {
    return { nextState: state, xpEarned: 0 };
  }

  const xpEarned = existing.lessonRead ? 0 : 15;
  const nextChapter: ChapterProgress = {
    ...existing,
    lessonRead: true,
  };

  return {
    xpEarned,
    nextState: {
      ...state,
      xp: state.xp + xpEarned,
      lastVisitedChapterId: chapterId,
      chapters: {
        ...state.chapters,
        [chapterId]: nextChapter,
      },
    },
  };
}

export interface AttemptOutcome {
  nextState: StudentProgressState;
  xpEarned: number;
  exercisePassed: boolean;
  newlyUnlockedChapterBadge: boolean;
  newlyUnlockedMilestones: MilestoneBadge[];
  effortMessage: string;
}

export function recordExerciseAttempt(
  state: StudentProgressState,
  chapter: ChapterDefinition,
  exerciseId: string,
  score: number,
  maxScore: number,
  allChapters: ChapterDefinition[],
  milestones: MilestoneBadge[],
): AttemptOutcome {
  const prevMilestones = new Set(
    milestones.filter((m) => m.isUnlocked(state, allChapters)).map((m) => m.id),
  );

  const existingChapter = getOrCreateChapterProgress(state, chapter.id);
  const existingEx = existingChapter.exercises[exerciseId];
  const passedNow = isExercisePassed(score, maxScore);
  const prevBest = existingEx?.bestScore ?? 0;
  const wasCompleted = existingEx?.completed ?? false;
  const newBest = Math.max(prevBest, score);
  const nowCompleted = wasCompleted || passedNow;
  const improved = score > prevBest;
  const attempts = (existingEx?.attempts ?? 0) + 1;

  // Reward accuracy AND effort/perseverance
  let xpEarned = 0;
  if (!existingEx) {
    // First attempt ever
    xpEarned = score * 10 + (passedNow ? 15 : 10);
  } else if (improved) {
    // Improved on a retry: reward perseverance
    xpEarned = (score - prevBest) * 10 + (!wasCompleted && passedNow ? 20 : 10);
  } else if (attempts <= 3) {
    // Small effort bonus for practicing again
    xpEarned = 5;
  }

  const updatedExercises = {
    ...existingChapter.exercises,
    [exerciseId]: {
      completed: nowCompleted,
      bestScore: newBest,
      maxScore,
      attempts,
      lastPlayedAt: new Date().toISOString(),
    },
  };

  // Chapter badge unlocks when all 5 exercises are completed (passed)
  const allFiveCompleted = chapter.exercises.every(
    (ex) => updatedExercises[ex.id]?.completed === true,
  );
  const newlyUnlockedChapterBadge = !existingChapter.badgeUnlocked && allFiveCompleted;

  if (newlyUnlockedChapterBadge) {
    xpEarned += 50;
  }

  const nextChapter: ChapterProgress = {
    ...existingChapter,
    lessonRead: true,
    exercises: updatedExercises,
    badgeUnlocked: existingChapter.badgeUnlocked || allFiveCompleted,
    unlockedAt: newlyUnlockedChapterBadge
      ? new Date().toISOString()
      : existingChapter.unlockedAt,
  };

  const nextState: StudentProgressState = {
    ...state,
    xp: state.xp + xpEarned,
    totalAttempts: state.totalAttempts + 1,
    lastVisitedChapterId: chapter.id,
    chapters: {
      ...state.chapters,
      [chapter.id]: nextChapter,
    },
  };

  const newlyUnlockedMilestones = milestones.filter(
    (m) => !prevMilestones.has(m.id) && m.isUnlocked(nextState, allChapters),
  );

  let effortMessage = '';
  if (score === maxScore) {
    effortMessage = 'Sans faute ! Tu maîtrises parfaitement cette étape.';
  } else if (passedNow && improved && attempts > 1) {
    effortMessage = 'Super progrès ! Ta persévérance a payé.';
  } else if (passedNow) {
    effortMessage = 'Bravo, exercice validé ! Relis les explications pour viser le 100 %.';
  } else {
    effortMessage =
      'Beau travail d’essai ! Lis bien chaque explication puis clique sur Recommencer pour progresser.';
  }

  return {
    nextState,
    xpEarned,
    exercisePassed: passedNow,
    newlyUnlockedChapterBadge,
    newlyUnlockedMilestones,
    effortMessage,
  };
}

export function getChapterStats(
  state: StudentProgressState,
  chapter: ChapterDefinition,
): {
  completedCount: number;
  totalCount: number;
  percent: number;
  badgeUnlocked: boolean;
  lessonRead: boolean;
} {
  const ch = state.chapters[chapter.id];
  const totalCount = chapter.exercises.length;
  const completedCount = chapter.exercises.filter(
    (ex) => ch?.exercises[ex.id]?.completed === true,
  ).length;
  return {
    completedCount,
    totalCount,
    percent: Math.round((completedCount / totalCount) * 100),
    badgeUnlocked: ch?.badgeUnlocked ?? false,
    lessonRead: ch?.lessonRead ?? false,
  };
}

export function getDomainStats(
  state: StudentProgressState,
  domainId: DomainId,
  allChapters: ChapterDefinition[],
): {
  completedExercises: number;
  totalExercises: number;
  completedChapters: number;
  totalChapters: number;
  percent: number;
} {
  const domainChapters = allChapters.filter((c) => c.domainId === domainId);
  let completedExercises = 0;
  let totalExercises = 0;
  let completedChapters = 0;

  for (const chapter of domainChapters) {
    const stats = getChapterStats(state, chapter);
    completedExercises += stats.completedCount;
    totalExercises += stats.totalCount;
    if (stats.badgeUnlocked) completedChapters += 1;
  }

  return {
    completedExercises,
    totalExercises,
    completedChapters,
    totalChapters: domainChapters.length,
    percent: totalExercises > 0 ? Math.round((completedExercises / totalExercises) * 100) : 0,
  };
}

export function getGlobalStats(
  state: StudentProgressState,
  allChapters: ChapterDefinition[],
): {
  completedExercises: number;
  totalExercises: number;
  unlockedChapterBadges: number;
  totalChapterBadges: number;
  percent: number;
  xp: number;
  levelInfo: ReturnType<typeof getLevelInfo>;
} {
  let completedExercises = 0;
  let totalExercises = 0;
  let unlockedChapterBadges = 0;

  for (const chapter of allChapters) {
    const stats = getChapterStats(state, chapter);
    completedExercises += stats.completedCount;
    totalExercises += stats.totalCount;
    if (stats.badgeUnlocked) unlockedChapterBadges += 1;
  }

  return {
    completedExercises,
    totalExercises,
    unlockedChapterBadges,
    totalChapterBadges: allChapters.length,
    percent: totalExercises > 0 ? Math.round((completedExercises / totalExercises) * 100) : 0,
    xp: state.xp,
    levelInfo: getLevelInfo(state.xp),
  };
}

export function shuffleDeterministic<T>(items: T[], seed: string): T[] {
  const copy = [...items];
  let hash = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  for (let i = copy.length - 1; i > 0; i--) {
    hash ^= hash << 13;
    hash ^= hash >>> 17;
    hash ^= hash << 5;
    const j = Math.abs(hash) % (i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
