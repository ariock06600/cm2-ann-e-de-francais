import { ArrowLeft, BookOpen, CheckCircle2, ListChecks } from 'lucide-react';
import type {
  ChapterDefinition,
  DomainDefinition,
  StudentProgressState,
} from '../types/curriculum';
import { getChapterStats } from '../utils/scoring';
import { BadgeArtwork } from './BadgeArtwork';
import { LessonView } from './LessonView';
import { ExerciseSuiteView } from './ExerciseSuiteView';

export type ChapterMode = 'lesson' | 'exercises';

interface ChapterViewProps {
  chapter: ChapterDefinition;
  domain: DomainDefinition;
  progress: StudentProgressState;
  mode: ChapterMode;
  activeExerciseIndex: number;
  onChangeMode: (mode: ChapterMode) => void;
  onSelectExerciseIndex: (idx: number) => void;
  onBackHome: () => void;
  onBackDomain: () => void;
  onRecordResult: (
    exerciseId: string,
    score: number,
    maxScore: number,
  ) => { xpEarned: number; effortMessage: string };
}

export function ChapterView({
  chapter,
  domain,
  progress,
  mode,
  activeExerciseIndex,
  onChangeMode,
  onSelectExerciseIndex,
  onBackHome,
  onBackDomain,
  onRecordResult,
}: ChapterViewProps) {
  const stats = getChapterStats(progress, chapter);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-7">
      {/* Breadcrumb */}
      <nav aria-label="Fil d’Ariane" className="flex flex-wrap items-center gap-2 text-sm">
        <button
          type="button"
          onClick={onBackHome}
          className="font-semibold text-[#526071] hover:text-[#18222F] transition-colors cursor-pointer"
        >
          Accueil
        </button>
        <span aria-hidden="true" className="text-[#94A3B8]">
          /
        </span>
        <button
          type="button"
          onClick={onBackDomain}
          className="inline-flex items-center gap-1 font-semibold hover:underline transition-colors cursor-pointer"
          style={{ color: domain.theme.textAccent }}
        >
          <ArrowLeft size={14} />
          {domain.title}
        </button>
        <span aria-hidden="true" className="text-[#94A3B8]">
          /
        </span>
        <span className="font-semibold text-[#18222F] truncate max-w-xs sm:max-w-md">
          {chapter.title}
        </span>
      </nav>

      {/* Chapter header */}
      <header className="rounded-3xl bg-white border border-[#E5E8E0] p-6 sm:p-7 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-5">
          <div className="space-y-2">
            <div className="flex items-center gap-2.5 text-xs font-semibold text-[#526071]">
              <span
                className="min-w-7 h-7 px-2 rounded-full inline-flex items-center justify-center font-display text-xs font-extrabold text-white shrink-0 tabular-nums"
                style={{ backgroundColor: domain.theme.primary }}
              >
                {chapter.numberLabel}
              </span>
              <span>{domain.title}</span>
              <span aria-hidden="true">·</span>
              <span>{chapter.sectionTitle}</span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#18222F] leading-tight">
              {chapter.title}
            </h1>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              {chapter.shortDescription}
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <BadgeArtwork
              icon={chapter.badge.icon}
              accentColor={domain.theme.primary}
              unlocked={stats.badgeUnlocked}
              size="md"
            />
            <div className="text-left">
              <div className="text-xs font-bold text-[#18222F] flex items-center gap-1">
                {stats.badgeUnlocked && (
                  <CheckCircle2 size={14} className="text-[#4B8B1E]" />
                )}
                {chapter.badge.title}
              </div>
              <div className="text-xs text-[#64748B] tabular-nums mt-0.5">
                {stats.completedCount} / {stats.totalCount} exercices validés
              </div>
            </div>
          </div>
        </div>

        {/* Mode switch: 1. La leçon | 2. Les 5 exercices */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-[#EFF2EB]">
          <div
            role="tablist"
            aria-label="Parties du chapitre"
            className="inline-flex p-1 rounded-2xl bg-[#F2F4EE] gap-1 self-start"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'lesson'}
              onClick={() => onChangeMode('lesson')}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                mode === 'lesson'
                  ? 'bg-white text-[#18222F] shadow-xs'
                  : 'text-[#526071] hover:text-[#18222F]'
              }`}
            >
              <BookOpen size={16} style={mode === 'lesson' ? { color: domain.theme.primary } : undefined} />
              1. La leçon
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'exercises'}
              onClick={() => onChangeMode('exercises')}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                mode === 'exercises'
                  ? 'bg-white text-[#18222F] shadow-xs'
                  : 'text-[#526071] hover:text-[#18222F]'
              }`}
            >
              <ListChecks size={16} style={mode === 'exercises' ? { color: domain.theme.primary } : undefined} />
              <span>
                2. Les 5 exercices (<span className="tabular-nums">{stats.completedCount}/5</span>)
              </span>
            </button>
          </div>

          <div className="w-full sm:w-48 space-y-1">
            <div className="flex items-center justify-between text-xs font-semibold text-[#526071]">
              <span>Avancement</span>
              <span className="tabular-nums" style={{ color: domain.theme.textAccent }}>
                {stats.percent} %
              </span>
            </div>
            <div className="h-2 w-full rounded-full bg-[#EEF1EA] overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{
                  width: `${stats.percent}%`,
                  backgroundColor: domain.theme.primary,
                }}
              />
            </div>
          </div>
        </div>
      </header>

      {/* Active Part: Lesson OR 5-Exercise Suite */}
      {mode === 'lesson' ? (
        <LessonView
          chapter={chapter}
          domain={domain}
          completedExercisesCount={stats.completedCount}
          onStartExercises={() => {
            onChangeMode('exercises');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      ) : (
        <ExerciseSuiteView
          chapter={chapter}
          domain={domain}
          progress={progress}
          activeExerciseIndex={activeExerciseIndex}
          onSelectExerciseIndex={onSelectExerciseIndex}
          onBackToLesson={() => {
            onChangeMode('lesson');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onRecordResult={onRecordResult}
        />
      )}
    </div>
  );
}
