import { useState } from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';
import type { DomainTheme, VraiFauxExerciseData } from '../../types/curriculum';
import { ExerciseFeedbackBanner } from './ExerciseFeedbackBanner';

interface Props {
  exercise: VraiFauxExerciseData;
  theme: DomainTheme;
  hasNextExercise: boolean;
  onComplete: (score: number, maxScore: number) => { xpEarned: number; effortMessage: string };
  onNext: () => void;
}

export function VraiFauxExercise({
  exercise,
  theme,
  hasNextExercise,
  onComplete,
  onNext,
}: Props) {
  const [answers, setAnswers] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [resultMeta, setResultMeta] = useState<{
    score: number;
    xpEarned: number;
    effortMessage: string;
  } | null>(null);

  const handleSelect = (id: string, value: boolean) => {
    if (submitted) return;
    setValidationError(null);
    setAnswers((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = () => {
    const remaining = exercise.items.filter((it) => answers[it.id] === undefined).length;
    if (remaining > 0) {
      setValidationError(
        `Choisis Vrai ou Faux pour chaque affirmation (${remaining} restante${remaining > 1 ? 's' : ''}).`,
      );
      return;
    }

    let score = 0;
    for (const item of exercise.items) {
      if (answers[item.id] === item.isTrue) score += 1;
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
    setAnswers({});
    setSubmitted(false);
    setValidationError(null);
    setResultMeta(null);
  };

  return (
    <div className="space-y-6">
      {exercise.passage && (
        <article className="rounded-2xl bg-[#FAFBF8] border border-[#E2E6DC] p-5 sm:p-6">
          <h4 className="font-display text-base font-bold text-[#18222F] mb-2">
            {exercise.passage.title}
          </h4>
          <p className="text-sm sm:text-base text-[#273444] leading-relaxed whitespace-pre-line">
            {exercise.passage.text}
          </p>
        </article>
      )}

      <div className="space-y-4">
        {exercise.items.map((item, idx) => {
          const chosen = answers[item.id];
          const isCorrect = submitted && chosen === item.isTrue;

          return (
            <div
              key={item.id}
              className="rounded-2xl bg-white border border-[#E5E8E0] p-5"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <span
                    className="w-7 h-7 rounded-full inline-flex items-center justify-center font-display text-xs font-bold text-white shrink-0 mt-0.5 tabular-nums"
                    style={{ backgroundColor: theme.primary }}
                  >
                    {idx + 1}
                  </span>
                  <p className="text-base font-medium text-[#18222F] leading-snug">
                    {item.statement}
                  </p>
                </div>

                <div className="flex items-center gap-2.5 shrink-0 pl-10 md:pl-0">
                  {[
                    { label: 'Vrai', value: true },
                    { label: 'Faux', value: false },
                  ].map((choice) => {
                    const isSelected = chosen === choice.value;
                    const isRightAnswer = item.isTrue === choice.value;
                    let cls =
                      'border-[#DDE2D7] bg-[#FAFBF8] text-[#18222F] hover:border-[#94A3B8]';

                    if (submitted) {
                      if (isRightAnswer) {
                        cls = 'border-[#5CA427] bg-[#EFF8E8] text-[#28520B] font-bold';
                      } else if (isSelected && !isRightAnswer) {
                        cls = 'border-[#D94A38] bg-[#FDF1EF] text-[#9A271A]';
                      } else {
                        cls = 'border-[#EAECE6] bg-[#FAFBF8] text-[#94A3B8]';
                      }
                    } else if (isSelected) {
                      cls = 'text-white font-bold';
                    }

                    return (
                      <button
                        key={choice.label}
                        type="button"
                        disabled={submitted}
                        aria-label={`${choice.label} pour l’affirmation ${idx + 1}`}
                        aria-pressed={isSelected}
                        onClick={() => handleSelect(item.id, choice.value)}
                        className={`min-h-[42px] px-5 py-2 rounded-xl border text-sm font-semibold transition-all cursor-pointer disabled:cursor-default whitespace-nowrap shrink-0 ${cls}`}
                        style={
                          !submitted && isSelected
                            ? {
                                backgroundColor: theme.primary,
                                borderColor: theme.primary,
                              }
                            : undefined
                        }
                      >
                        {choice.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {submitted && (
                <div
                  className={`mt-4 sm:ml-10 rounded-xl px-4 py-3 text-sm leading-relaxed flex items-start gap-2.5 ${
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
                      {isCorrect ? 'Exact ! ' : `Réponse attendue : ${item.isTrue ? 'Vrai' : 'Faux'}. `}
                    </strong>
                    {item.explanation}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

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
            Valider mes réponses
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
