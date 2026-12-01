import { useMemo, useState } from 'react';
import { CheckCircle2, Link2, XCircle } from 'lucide-react';
import type { AssociationExerciseData, DomainTheme } from '../../types/curriculum';
import { shuffleDeterministic } from '../../utils/scoring';
import { ExerciseFeedbackBanner } from './ExerciseFeedbackBanner';

interface Props {
  exercise: AssociationExerciseData;
  theme: DomainTheme;
  hasNextExercise: boolean;
  onComplete: (score: number, maxScore: number) => { xpEarned: number; effortMessage: string };
  onNext: () => void;
}

const PAIR_COLORS = ['#65B32E', '#17A2A8', '#E59400', '#DB327E', '#E85D2C'];

export function AssociationExercise({
  exercise,
  theme,
  hasNextExercise,
  onComplete,
  onNext,
}: Props) {
  const rightOptions = useMemo(
    () =>
      shuffleDeterministic(
        exercise.pairs.map((p) => ({ id: p.id, label: p.right })),
        `${exercise.id}-right`,
      ),
    [exercise],
  );

  const [activeLeftId, setActiveLeftId] = useState<string | null>(
    exercise.pairs[0]?.id ?? null,
  );
  // Maps leftPairId -> chosenRightPairId
  const [matches, setMatches] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [resultMeta, setResultMeta] = useState<{
    score: number;
    xpEarned: number;
    effortMessage: string;
  } | null>(null);

  const handleSelectLeft = (leftId: string) => {
    if (submitted) return;
    setValidationError(null);
    setActiveLeftId(leftId);
  };

  const handleSelectRight = (rightId: string) => {
    if (submitted) return;
    setValidationError(null);

    const targetLeft =
      activeLeftId ??
      exercise.pairs.find((p) => !matches[p.id])?.id ??
      exercise.pairs[0]?.id;
    if (!targetLeft) return;

    setMatches((prev) => {
      const next = { ...prev };
      // Ensure 1-to-1 mapping: remove rightId from any other leftId
      for (const key of Object.keys(next)) {
        if (next[key] === rightId) {
          delete next[key];
        }
      }
      next[targetLeft] = rightId;

      // Advance focus to next unmatched left item automatically
      const nextUnmatched = exercise.pairs.find(
        (p) => p.id !== targetLeft && !next[p.id],
      );
      setActiveLeftId(nextUnmatched ? nextUnmatched.id : null);
      return next;
    });
  };

  const handleSubmit = () => {
    const missing = exercise.pairs.filter((p) => !matches[p.id]).length;
    if (missing > 0) {
      setValidationError(
        `Relie tous les éléments avant de valider (${missing} paire${missing > 1 ? 's' : ''} manquante${missing > 1 ? 's' : ''}).`,
      );
      return;
    }

    let score = 0;
    for (const pair of exercise.pairs) {
      if (matches[pair.id] === pair.id) score += 1;
    }

    const outcome = onComplete(score, exercise.pairs.length);
    setResultMeta({
      score,
      xpEarned: outcome.xpEarned,
      effortMessage: outcome.effortMessage,
    });
    setSubmitted(true);
  };

  const handleRetry = () => {
    setMatches({});
    setActiveLeftId(exercise.pairs[0]?.id ?? null);
    setSubmitted(false);
    setValidationError(null);
    setResultMeta(null);
  };

  const getRightOwnerIndex = (rightId: string): number => {
    return exercise.pairs.findIndex((p) => matches[p.id] === rightId);
  };

  return (
    <div className="space-y-5">
      <p className="text-xs font-medium text-[#526071] flex items-center gap-1.5">
        <Link2 size={14} />
        Clique sur un élément à gauche, puis clique sur sa correspondance à droite.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
        {/* Left column */}
        <div className="space-y-2.5">
          <div className="font-display text-sm font-bold text-[#475569] px-1">
            {exercise.leftHeader}
          </div>
          {exercise.pairs.map((pair, idx) => {
            const isSelected = activeLeftId === pair.id && !submitted;
            const pairedRightId = matches[pair.id];
            const pairColor = PAIR_COLORS[idx % PAIR_COLORS.length];
            const isCorrect = submitted && pairedRightId === pair.id;

            return (
              <button
                key={pair.id}
                type="button"
                disabled={submitted}
                onClick={() => handleSelectLeft(pair.id)}
                className={`w-full min-h-[54px] text-left px-4 py-3 rounded-2xl border text-sm font-semibold transition-all flex items-center justify-between gap-3 cursor-pointer disabled:cursor-default ${
                  submitted
                    ? isCorrect
                      ? 'border-[#5CA427] bg-[#EFF8E8] text-[#28520B]'
                      : 'border-[#D94A38] bg-[#FDF1EF] text-[#9A271A]'
                    : isSelected
                      ? 'bg-white shadow-sm text-[#18222F]'
                      : 'border-[#E2E6DC] bg-white text-[#18222F] hover:border-[#A8B29F]'
                }`}
                style={
                  !submitted && isSelected
                    ? {
                        borderColor: pairColor,
                        boxShadow: `0 0 0 2px ${pairColor}33`,
                      }
                    : undefined
                }
              >
                <span className="flex items-center gap-3">
                  <span
                    className="w-7 h-7 rounded-full inline-flex items-center justify-center font-display text-xs font-bold text-white shrink-0 tabular-nums"
                    style={{ backgroundColor: pairColor }}
                  >
                    {idx + 1}
                  </span>
                  <span>{pair.left}</span>
                </span>
                {pairedRightId && !submitted && (
                  <span className="text-xs font-medium text-[#526071] shrink-0">
                    Relié
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Right column */}
        <div className="space-y-2.5">
          <div className="font-display text-sm font-bold text-[#475569] px-1">
            {exercise.rightHeader}
          </div>
          {rightOptions.map((opt) => {
            const ownerIdx = getRightOwnerIndex(opt.id);
            const hasOwner = ownerIdx >= 0;
            const pairColor = hasOwner
              ? PAIR_COLORS[ownerIdx % PAIR_COLORS.length]
              : undefined;
            const ownerPair = hasOwner ? exercise.pairs[ownerIdx] : null;
            const isCorrect = submitted && ownerPair?.id === opt.id;

            return (
              <button
                key={opt.id}
                type="button"
                disabled={submitted}
                onClick={() => handleSelectRight(opt.id)}
                className={`w-full min-h-[54px] text-left px-4 py-3 rounded-2xl border text-sm font-medium transition-all flex items-center justify-between gap-3 cursor-pointer disabled:cursor-default ${
                  submitted
                    ? isCorrect
                      ? 'border-[#5CA427] bg-[#EFF8E8] text-[#28520B]'
                      : 'border-[#D94A38] bg-[#FDF1EF] text-[#9A271A]'
                    : hasOwner
                      ? 'bg-[#FAFBF8] text-[#18222F] font-semibold'
                      : 'border-[#E2E6DC] bg-white text-[#18222F] hover:border-[#A8B29F]'
                }`}
                style={
                  !submitted && hasOwner && pairColor
                    ? { borderColor: pairColor }
                    : undefined
                }
              >
                <span>{opt.label}</span>
                {hasOwner && (
                  <span
                    className="w-7 h-7 rounded-full inline-flex items-center justify-center font-display text-xs font-bold text-white shrink-0 tabular-nums"
                    style={{ backgroundColor: pairColor }}
                  >
                    {ownerIdx + 1}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {submitted && (
        <div className="rounded-2xl bg-white border border-[#E5E8E0] p-5 space-y-3">
          <h4 className="font-display text-sm font-bold text-[#18222F]">
            Correction détaillée des associations
          </h4>
          {exercise.pairs.map((pair, idx) => {
            const ok = matches[pair.id] === pair.id;
            return (
              <div
                key={pair.id}
                className={`rounded-xl px-4 py-3 text-sm flex items-start gap-2.5 ${
                  ok ? 'bg-[#F2F9EC] text-[#2B580C]' : 'bg-[#FEF3F2] text-[#8F261A]'
                }`}
              >
                {ok ? (
                  <CheckCircle2 size={17} className="shrink-0 mt-0.5 text-[#4B8B1E]" />
                ) : (
                  <XCircle size={17} className="shrink-0 mt-0.5 text-[#C73827]" />
                )}
                <div>
                  <strong className="font-semibold">
                    {idx + 1}. {pair.left} → {pair.right}
                  </strong>
                  <p className="text-xs mt-0.5 opacity-90">{pair.explanation}</p>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {validationError && (
        <p role="alert" className="text-sm font-semibold text-[#B4381E]">
          {validationError}
        </p>
      )}

      {!submitted ? (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={handleSubmit}
            className="px-6 py-3 rounded-xl font-semibold text-sm text-white transition-transform active:scale-[0.98] cursor-pointer"
            style={{ backgroundColor: theme.primary }}
          >
            Valider mes associations
          </button>
        </div>
      ) : (
        resultMeta && (
          <ExerciseFeedbackBanner
            score={resultMeta.score}
            maxScore={exercise.pairs.length}
            xpEarned={resultMeta.xpEarned}
            effortMessage={resultMeta.effortMessage}
            theme={theme}
            hasNextExercise={hasNextExercise}
            onRetry={handleRetry}
            onNext={onNext}
          />
        )
      )}
    </div>
  );
}
