import { CheckCircle2, BookOpen } from 'lucide-react';
import type {
  ChapterDefinition,
  DomainDefinition,
  ExerciseData,
  StudentProgressState,
} from '../types/curriculum';
import { QcmExercise } from './exercises/QcmExercise';
import { VraiFauxExercise } from './exercises/VraiFauxExercise';
import { TexteTrousExercise } from './exercises/TexteTrousExercise';
import { IdentificationExercise } from './exercises/IdentificationExercise';
import { AssociationExercise } from './exercises/AssociationExercise';
import { ClassementExercise } from './exercises/ClassementExercise';
import { OrdreExercise } from './exercises/OrdreExercise';
import { CorrectionExercise } from './exercises/CorrectionExercise';
import { EcritureGuideeExercise } from './exercises/EcritureGuideeExercise';

interface ExerciseSuiteViewProps {
  chapter: ChapterDefinition;
  domain: DomainDefinition;
  progress: StudentProgressState;
  activeExerciseIndex: number;
  onSelectExerciseIndex: (idx: number) => void;
  onBackToLesson: () => void;
  onRecordResult: (
    exerciseId: string,
    score: number,
    maxScore: number,
  ) => { xpEarned: number; effortMessage: string };
}

const EXERCISE_TYPE_LABELS: Record<ExerciseData['type'], string> = {
  qcm: 'QCM',
  vrai_faux: 'Vrai ou Faux',
  texte_trous: 'Texte à trous',
  identification: 'Repérage dans la phrase',
  association: 'Association',
  classement: 'Classement',
  ordre: 'Remise en ordre',
  correction: 'Correction',
  ecriture_guidee: 'Atelier d’écriture',
};

const DIFFICULTY_LABELS: Record<1 | 2 | 3, string> = {
  1: 'Niveau 1 · Découverte',
  2: 'Niveau 2 · Entraînement',
  3: 'Niveau 3 · Défi CM2',
};

export function ExerciseSuiteView({
  chapter,
  domain,
  progress,
  activeExerciseIndex,
  onSelectExerciseIndex,
  onBackToLesson,
  onRecordResult,
}: ExerciseSuiteViewProps) {
  const activeExercise = chapter.exercises[activeExerciseIndex];
  const chapterProgress = progress.chapters[chapter.id];
  const hasNext = activeExerciseIndex < chapter.exercises.length - 1;

  const handleComplete = (score: number, maxScore: number) =>
    onRecordResult(activeExercise.id, score, maxScore);

  const handleNext = () => {
    if (hasNext) {
      onSelectExerciseIndex(activeExerciseIndex + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="space-y-6">
      {/* 5-Exercise Stepper */}
      <nav
        aria-label="Les 5 exercices du chapitre"
        className="grid grid-cols-5 gap-2 sm:gap-3"
      >
        {chapter.exercises.map((ex, idx) => {
          const exState = chapterProgress?.exercises[ex.id];
          const isCompleted = exState?.completed === true;
          const isActive = idx === activeExerciseIndex;

          return (
            <button
              key={ex.id}
              type="button"
              onClick={() => onSelectExerciseIndex(idx)}
              aria-current={isActive ? 'step' : undefined}
              aria-label={`Exercice ${idx + 1} sur 5 : ${ex.title}${isCompleted ? ' (validé)' : ''}`}
              className={`rounded-2xl border p-3 text-left transition-all cursor-pointer ${
                isActive
                  ? 'bg-white shadow-sm'
                  : isCompleted
                    ? 'bg-[#F2F9EC] border-[#C6E3AF] hover:bg-[#EAF5E1]'
                    : 'bg-white/70 border-[#E5E8E0] hover:bg-white'
              }`}
              style={
                isActive
                  ? {
                      borderColor: domain.theme.primary,
                      boxShadow: `0 0 0 2px ${domain.theme.ring}`,
                    }
                  : undefined
              }
            >
              <div className="flex items-center justify-between gap-1">
                <span
                  className="font-display text-xs sm:text-sm font-extrabold tabular-nums"
                  style={{
                    color: isActive
                      ? domain.theme.textAccent
                      : isCompleted
                        ? '#2F610F'
                        : '#475569',
                  }}
                >
                  Ex. {idx + 1}
                </span>
                {isCompleted && (
                  <CheckCircle2 size={15} className="text-[#4B8B1E] shrink-0" />
                )}
              </div>
              <p className="hidden sm:block text-xs text-[#64748B] truncate mt-0.5">
                {EXERCISE_TYPE_LABELS[ex.type]}
              </p>
            </button>
          );
        })}
      </nav>

      {/* Active Exercise Container */}
      <section className="rounded-3xl bg-white border border-[#E5E8E0] p-5 sm:p-8 space-y-6">
        <header className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-[#EFF2EB]">
          <div className="space-y-1.5">
            <div className="text-xs font-semibold text-[#64748B]">
              Exercice {activeExerciseIndex + 1} sur 5 · {EXERCISE_TYPE_LABELS[activeExercise.type]} ·{' '}
              {DIFFICULTY_LABELS[activeExercise.difficulty]}
            </div>
            <h2 className="font-display text-2xl font-bold text-[#18222F]">
              {activeExercise.title}
            </h2>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              {activeExercise.instruction}
            </p>
          </div>

          <button
            type="button"
            onClick={onBackToLesson}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-[#334155] bg-[#F4F6F1] hover:bg-[#E8ECE2] transition-colors whitespace-nowrap shrink-0 self-start cursor-pointer"
          >
            <BookOpen size={14} />
            Relire la leçon
          </button>
        </header>

        {/* Render the exact interactive engine keyed by exercise.id so state resets cleanly */}
        <div key={activeExercise.id}>
          {activeExercise.type === 'qcm' && (
            <QcmExercise
              exercise={activeExercise}
              theme={domain.theme}
              hasNextExercise={hasNext}
              onComplete={handleComplete}
              onNext={handleNext}
            />
          )}
          {activeExercise.type === 'vrai_faux' && (
            <VraiFauxExercise
              exercise={activeExercise}
              theme={domain.theme}
              hasNextExercise={hasNext}
              onComplete={handleComplete}
              onNext={handleNext}
            />
          )}
          {activeExercise.type === 'texte_trous' && (
            <TexteTrousExercise
              exercise={activeExercise}
              theme={domain.theme}
              hasNextExercise={hasNext}
              onComplete={handleComplete}
              onNext={handleNext}
            />
          )}
          {activeExercise.type === 'identification' && (
            <IdentificationExercise
              exercise={activeExercise}
              theme={domain.theme}
              hasNextExercise={hasNext}
              onComplete={handleComplete}
              onNext={handleNext}
            />
          )}
          {activeExercise.type === 'association' && (
            <AssociationExercise
              exercise={activeExercise}
              theme={domain.theme}
              hasNextExercise={hasNext}
              onComplete={handleComplete}
              onNext={handleNext}
            />
          )}
          {activeExercise.type === 'classement' && (
            <ClassementExercise
              exercise={activeExercise}
              theme={domain.theme}
              hasNextExercise={hasNext}
              onComplete={handleComplete}
              onNext={handleNext}
            />
          )}
          {activeExercise.type === 'ordre' && (
            <OrdreExercise
              exercise={activeExercise}
              theme={domain.theme}
              hasNextExercise={hasNext}
              onComplete={handleComplete}
              onNext={handleNext}
            />
          )}
          {activeExercise.type === 'correction' && (
            <CorrectionExercise
              exercise={activeExercise}
              theme={domain.theme}
              hasNextExercise={hasNext}
              onComplete={handleComplete}
              onNext={handleNext}
            />
          )}
          {activeExercise.type === 'ecriture_guidee' && (
            <EcritureGuideeExercise
              exercise={activeExercise}
              theme={domain.theme}
              hasNextExercise={hasNext}
              onComplete={handleComplete}
              onNext={handleNext}
            />
          )}
        </div>
      </section>
    </div>
  );
}
