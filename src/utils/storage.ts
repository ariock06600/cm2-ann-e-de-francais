import type { StudentProgressState } from '../types/curriculum';
import { createInitialProgressState, PROGRESS_SCHEMA_VERSION } from './scoring';

const STORAGE_KEY = 'plume_cm2_local_progress_v1';

export function loadProgressFromStorage(): StudentProgressState {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return createInitialProgressState();
    }
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialProgressState();
    const parsed = JSON.parse(raw) as Partial<StudentProgressState>;
    if (!parsed || typeof parsed !== 'object' || parsed.version !== PROGRESS_SCHEMA_VERSION) {
      return createInitialProgressState();
    }
    return {
      version: PROGRESS_SCHEMA_VERSION,
      xp: typeof parsed.xp === 'number' && parsed.xp >= 0 ? parsed.xp : 0,
      totalAttempts:
        typeof parsed.totalAttempts === 'number' && parsed.totalAttempts >= 0
          ? parsed.totalAttempts
          : 0,
      lastVisitedChapterId:
        typeof parsed.lastVisitedChapterId === 'string' ? parsed.lastVisitedChapterId : null,
      chapters: parsed.chapters && typeof parsed.chapters === 'object' ? parsed.chapters : {},
    };
  } catch {
    return createInitialProgressState();
  }
}

export function saveProgressToStorage(state: StudentProgressState): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or private mode restrictions gracefully
  }
}

export function clearProgressFromStorage(): StudentProgressState {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.removeItem(STORAGE_KEY);
    }
  } catch {
    // Ignore
  }
  return createInitialProgressState();
}
