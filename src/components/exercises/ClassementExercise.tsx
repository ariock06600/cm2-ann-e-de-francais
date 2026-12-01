import { useState } from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';
import type { ClassementExerciseData, DomainTheme } from '../../types/curriculum';
import { ExerciseFeedbackBanner } from './ExerciseFeedbackBanner';

interface Props {
  exercise: ClassementExerciseData;
  theme: DomainTheme;
  hasNextExercise: boolean;
  onComplete: (score: number, maxScore: number) => { xpEarned: number; effortMessage: string };
  onNext: () => void;
}

export function ClassementExercise({
  exercise,
  theme,
  hasNextExercise,
  onComplete,
  onNext,
}: Props) {
  const [assignments, setAssignments] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [resultMeta, setResultMeta] = useState<{
    score: number;
    xpEarned: number;
    effortMessage: string;
  } | null>(null);

  const handleAssign = (itemId: string, categoryId: string) => {
    if (submitted) return;
    setValidationError(null);
    setAssignments((prev) => ({ ...prev, [itemId]: categoryId }));
  };

  const handleSubmit = () => {
    const missing = exercise.items.filter((it) => !assignments[it.id]).length;
    if (missing > 0) {
      setValidationError(
        `Classe tous les éléments avant de valider (${missing} élément${missing > 1 ? 's' : ''} restant${missing > 1 ? 's' : ''}).`,
      );
      return;
    }

    let score = 0;
    for (const item of exercise.items) {
      if (assignments[item.id] === item.categoryId) score += 1;
    }

    const outcome = onComplete(score, exercise.items.length);
    setResultMeta({
      score,
      xpEarned: outcome.xpEarned,
      effortMessage: outcome.effortMessage,
    });
    setSubmitted(true);
  };

  const handleRetry = () => {
    setAssignments({});
    setSubmitted(false);
    setValidationError(null);
    setResultMeta(null);
  };

  const getCategoryLabel = (catId: string) =>
    exercise.categories.find((c) => c.id === catId)?.label ?? catId;

  return (
    <div className="space-y-4">
      {exercise.items.map((item, idx) => {
        const chosenCat = assignments[item.id];
        const isCorrect = submitted && chosenCat === item.categoryId;

        return (
          <div
            key={item.id}
            className="rounded-2xl bg-white border border-[#E5E8E0] p-4 sm:p-5"
          >
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3.5">
              <div className="flex items-start gap-3">
                <span
                  className="w-7 h-7 rounded-full inline-flex items-center justify-center font-display text-xs font-bold text-white shrink-0 mt-0.5 tabular-nums"
                  style={{ backgroundColor: theme.primary }}
                >
                  {idx + 1}
                </span>
                <span className="text-base font-semibold text-[#18222F] leading-snug">
                  {item.text}
                </span>
              </div>

              <div className="flex flex-wrap gap-2 pl-10 lg:pl-0 shrink-0">
                {exercise.categories.map((cat) => {
                  const isSelected = chosenCat === cat.id;
                  const isExpected = item.categoryId === cat.id;

                  let cls =
                    'border-[#DDE2D7] bg-[#FAFBF8] text-[#18222F] hover:border-[#9CA894]';

                  if (submitted) {
                    if (isExpected) {
                      cls = 'border-[#5CA427] bg-[#EFF8E8] text-[#28520B] font-bold';
                    } else if (isSelected && !isExpected) {
                      cls = 'border-[#D94A38] bg-[#FDF1EF] text-[#9A271A]';
                    } else {
                      cls = 'border-[#EAECE6] bg-[#FAFBF8] text-[#94A3B8]';
                    }
                  } else if (isSelected) {
                    cls = 'text-white font-bold';
                  }

                  return (
                    <button
                      key={cat.id}
                      type="button"
                      disabled={submitted}
                      onClick={() => handleAssign(item.id, cat.id)}
                      aria-pressed={isSelected}
                      aria-label={`Classer « ${item.text} » dans ${cat.label}`}
                      className={`min-h-[40px] px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer disabled:cursor-default ${cls}`}
                      style={
                        !submitted && isSelected
                          ? {
                              backgroundColor: theme.primary,
                              borderColor: theme.primary,
                            }
                          : undefined
                      }
                    >
                      {cat.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {submitted && (
              <div
                className={`mt-3.5 sm:ml-10 rounded-xl px-4 py-2.5 text-sm leading-relaxed flex items-start gap-2.5 ${
                  isCorrect
                    ? 'bg-[#F2F9EC] text-[#2B580C]'
                    : 'bg-[#FEF3F2] text-[#8F261A]'
                }`}
              >
                {isCorrect ? (
                  <CheckCircle2 size={17} className="shrink-0 mt-0.5 text-[#4B8B1E]" />
                ) : (
                  <XCircle size={17} className="shrink-0 mt-0.5 text-[#C73827]" />
                )}
                <div>
                  <strong className="font-semibold">
                    {isCorrect
                      ? 'Bien classé ! '
                      : `Bonne catégorie : ${getCategoryLabel(item.categoryId)}. `}
                  </strong>
                  {item.explanation}
                </div>
              </div>
            )}
          </div>
        );
      })}

      {validationError && (
        <p role="alert" className="text-sm font-semibold text-[#B4381E]">
          {validationError}
        </p>
      )}

      {!submitted ? (
        <div className="flex justify-end pt-2">
          <button
            type="button"
            onClick={handleSubmit}
            className="px-6 py-3 rounded-xl font-semibold text-sm text-white transition-transform active:scale-[0.98] cursor-pointer"
            style={{ backgroundColor: theme.primary }}
          >
            Valider mon classement
          </button>
        </div>
      ) : (
        resultMeta && (
          <ExerciseFeedbackBanner
            score={resultMeta.score}
            maxScore={exercise.items.length}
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
