import { ArrowRight, CheckCircle2, RotateCcw, Sparkles } from 'lucide-react';
import type { DomainTheme } from '../../types/curriculum';
import { isExercisePassed } from '../../utils/scoring';

interface ExerciseFeedbackBannerProps {
  score: number;
  maxScore: number;
  xpEarned: number;
  effortMessage: string;
  theme: DomainTheme;
  hasNextExercise: boolean;
  onRetry: () => void;
  onNext: () => void;
}

export function ExerciseFeedbackBanner({
  score,
  maxScore,
  xpEarned,
  effortMessage,
  theme,
  hasNextExercise,
  onRetry,
  onNext,
}: ExerciseFeedbackBannerProps) {
  const passed = isExercisePassed(score, maxScore);

  return (
    <div
      role="status"
      className="mt-6 rounded-2xl border p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      style={{
        backgroundColor: passed ? '#F2F9EC' : '#FEF6EB',
        borderColor: passed ? '#C3E2AC' : '#F3D19B',
      }}
    >
      <div className="space-y-1">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span
            className="inline-flex items-center gap-1.5 font-display text-base font-bold"
            style={{ color: passed ? '#2F610F' : '#965A00' }}
          >
            <CheckCircle2 size={18} />
            Résultat : <span className="tabular-nums">{score} / {maxScore}</span>
          </span>
          <span className="text-xs font-semibold text-[#526071] tabular-nums">
            {passed ? 'Exercice validé' : 'À réessayer pour valider'}
            {xpEarned > 0 ? ` · +${xpEarned} XP` : ''}
          </span>
        </div>
        <p className="text-sm text-[#334155] leading-relaxed">{effortMessage}</p>
      </div>

      <div className="flex flex-wrap items-center gap-2.5 shrink-0">
        <button
          type="button"
          onClick={onRetry}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold text-[#18222F] bg-white border border-[#D8DDD2] hover:bg-[#FAFBF8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <RotateCcw size={15} />
          Recommencer
        </button>
        {hasNextExercise && (
          <button
            type="button"
            onClick={onNext}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold text-white transition-transform active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer"
            style={{ backgroundColor: theme.primary }}
          >
            Exercice suivant
            <ArrowRight size={15} />
          </button>
        )}
        {!hasNextExercise && passed && (
          <span
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-bold"
            style={{ color: theme.textAccent }}
          >
            <Sparkles size={16} />
            Dernier exercice terminé
          </span>
        )}
      </div>
    </div>
  );
}
