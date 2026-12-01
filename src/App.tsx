import { useEffect, useState } from 'react';
import type {
  BadgeInfo,
  DomainDefinition,
  DomainId,
  MilestoneBadge,
  StudentProgressState,
} from './types/curriculum';
import {
  ALL_CHAPTERS,
  DOMAINS,
  MILESTONE_BADGES,
  getChapterById,
  getChaptersByDomain,
  getDomainById,
} from './data/curriculum';
import {
  clearProgressFromStorage,
  loadProgressFromStorage,
  saveProgressToStorage,
} from './utils/storage';
import { markLessonAsRead, recordExerciseAttempt } from './utils/scoring';
import { Header, type MainNavRoute } from './components/Header';
import { HomeView } from './components/HomeView';
import { DomainView } from './components/DomainView';
import { ChapterView, type ChapterMode } from './components/ChapterView';
import { ChaptersDirectoryView } from './components/ChaptersDirectoryView';
import { BadgesView } from './components/BadgesView';
import { ResourcesView } from './components/ResourcesView';
import { BadgeUnlockModal } from './components/BadgeUnlockModal';

type AppRoute =
  | { view: 'home' }
  | { view: 'directory' }
  | { view: 'badges' }
  | { view: 'resources' }
  | { view: 'domain'; domainId: DomainId }
  | { view: 'chapter'; chapterId: string; mode: ChapterMode; exerciseIndex: number };

interface UnlockModalState {
  chapterTitle: string;
  badge: BadgeInfo;
  domain: DomainDefinition;
  xpEarned: number;
  extraMilestones: MilestoneBadge[];
}

export default function App() {
  const [progress, setProgress] = useState<StudentProgressState>(() =>
    loadProgressFromStorage(),
  );
  const [route, setRoute] = useState<AppRoute>({ view: 'home' });
  const [unlockModal, setUnlockModal] = useState<UnlockModalState | null>(null);

  useEffect(() => {
    saveProgressToStorage(progress);
  }, [progress]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleMainNavigate = (nav: MainNavRoute) => {
    setRoute({ view: nav });
    scrollToTop();
  };

  const handleSelectDomain = (domainId: DomainId) => {
    setRoute({ view: 'domain', domainId });
    scrollToTop();
  };

  const handleOpenChapter = (
    chapterId: string,
    mode: ChapterMode = 'lesson',
    exerciseIndex = 0,
  ) => {
    setProgress((prev) => markLessonAsRead(prev, chapterId).nextState);
    setRoute({ view: 'chapter', chapterId, mode, exerciseIndex });
    scrollToTop();
  };

  const handleContinue = () => {
    if (progress.lastVisitedChapterId && getChapterById(progress.lastVisitedChapterId)) {
      handleOpenChapter(progress.lastVisitedChapterId, 'lesson', 0);
      return;
    }
    const firstIncomplete =
      ALL_CHAPTERS.find((c) => !progress.chapters[c.id]?.badgeUnlocked) ?? ALL_CHAPTERS[0];
    handleOpenChapter(firstIncomplete.id, 'lesson', 0);
  };

  const handleRecordExerciseResult = (
    chapterId: string,
    exerciseId: string,
    score: number,
    maxScore: number,
  ) => {
    const chapter = getChapterById(chapterId);
    if (!chapter) {
      return { xpEarned: 0, effortMessage: '' };
    }
    const domain = getDomainById(chapter.domainId)!;
    const outcome = recordExerciseAttempt(
      progress,
      chapter,
      exerciseId,
      score,
      maxScore,
      ALL_CHAPTERS,
      MILESTONE_BADGES,
    );

    setProgress(outcome.nextState);

    if (outcome.newlyUnlockedChapterBadge) {
      setUnlockModal({
        chapterTitle: chapter.title,
        badge: chapter.badge,
        domain,
        xpEarned: outcome.xpEarned,
        extraMilestones: outcome.newlyUnlockedMilestones,
      });
    }

    return {
      xpEarned: outcome.xpEarned,
      effortMessage: outcome.effortMessage,
    };
  };

  const handleResetProgress = () => {
    setProgress(clearProgressFromStorage());
  };

  const hasStarted = progress.xp > 0 || progress.lastVisitedChapterId !== null;
  const routeKey =
    route.view === 'domain'
      ? `domain-${route.domainId}`
      : route.view === 'chapter'
        ? `chapter-${route.chapterId}`
        : route.view;

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFBF8] text-[#18222F]">
      <Header
        activeRoute={route.view}
        onNavigate={handleMainNavigate}
        onContinue={handleContinue}
        hasStarted={hasStarted}
      />

      <main className="flex-1">
        <div key={routeKey} className="animate-page-enter">
          {route.view === 'home' && (
              <HomeView
                domains={DOMAINS}
                chapters={ALL_CHAPTERS}
                progress={progress}
                onSelectDomain={handleSelectDomain}
                onOpenBadges={() => handleMainNavigate('badges')}
              />
            )}

            {route.view === 'domain' && (() => {
              const domain = getDomainById(route.domainId);
              if (!domain) return null;
              return (
                <DomainView
                  domain={domain}
                  chapters={getChaptersByDomain(domain.id)}
                  progress={progress}
                  onBackHome={() => handleMainNavigate('home')}
                  onSelectChapter={(chId) => handleOpenChapter(chId, 'lesson', 0)}
                />
              );
            })()}

            {route.view === 'chapter' && (() => {
              const chapter = getChapterById(route.chapterId);
              const domain = chapter ? getDomainById(chapter.domainId) : undefined;
              if (!chapter || !domain) return null;

              return (
                <ChapterView
                  chapter={chapter}
                  domain={domain}
                  progress={progress}
                  mode={route.mode}
                  activeExerciseIndex={route.exerciseIndex}
                  onChangeMode={(newMode) =>
                    setRoute({
                      view: 'chapter',
                      chapterId: chapter.id,
                      mode: newMode,
                      exerciseIndex: route.exerciseIndex,
                    })
                  }
                  onSelectExerciseIndex={(idx) =>
                    setRoute({
                      view: 'chapter',
                      chapterId: chapter.id,
                      mode: 'exercises',
                      exerciseIndex: idx,
                    })
                  }
                  onBackHome={() => handleMainNavigate('home')}
                  onBackDomain={() => handleSelectDomain(domain.id)}
                  onRecordResult={(exId, score, max) =>
                    handleRecordExerciseResult(chapter.id, exId, score, max)
                  }
                />
              );
            })()}

            {route.view === 'directory' && (
              <ChaptersDirectoryView
                domains={DOMAINS}
                chapters={ALL_CHAPTERS}
                progress={progress}
                onSelectChapter={(chId) => handleOpenChapter(chId, 'lesson', 0)}
              />
            )}

            {route.view === 'badges' && (
              <BadgesView
                domains={DOMAINS}
                chapters={ALL_CHAPTERS}
                milestones={MILESTONE_BADGES}
                progress={progress}
                onSelectChapter={(chId) => handleOpenChapter(chId, 'lesson', 0)}
                onResetProgress={handleResetProgress}
              />
            )}

          {route.view === 'resources' && (
            <ResourcesView onBackHome={() => handleMainNavigate('home')} />
          )}
        </div>
      </main>

      <footer className="border-t border-[#E5E8E0] bg-white/70 mt-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#64748B]">
          <p>
            <strong className="font-semibold text-[#18222F]">Plume CM2</strong> · Français
            Cycle 3 &amp; sensibilisation au harcèlement scolaire · 100 % anonyme (stockage local uniquement).
          </p>
          <div className="flex items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={() => handleMainNavigate('resources')}
              className="hover:text-[#18222F] underline-offset-2 hover:underline cursor-pointer"
            >
              Numéro d’écoute 3018 &amp; confidentialité
            </button>
            <button
              type="button"
              onClick={() => handleMainNavigate('badges')}
              className="hover:text-[#18222F] underline-offset-2 hover:underline cursor-pointer"
            >
              Mes badges
            </button>
          </div>
        </div>
      </footer>

      {unlockModal && (
        <BadgeUnlockModal
          open={true}
          chapterTitle={unlockModal.chapterTitle}
          badge={unlockModal.badge}
          domain={unlockModal.domain}
          xpEarned={unlockModal.xpEarned}
          extraMilestones={unlockModal.extraMilestones}
          onClose={() => setUnlockModal(null)}
          onViewBadges={() => {
            setUnlockModal(null);
            handleMainNavigate('badges');
          }}
        />
      )}
    </div>
  );
}
