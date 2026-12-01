import { useState } from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';
import type { DomainTheme, QcmExerciseData } from '../../types/curriculum';
import { ExerciseFeedbackBanner } from './ExerciseFeedbackBanner';

interface Props {
  exercise: QcmExerciseData;
  theme: DomainTheme;
  hasNextExercise: boolean;
  onComplete: (score: number, maxScore: number) => { xpEarned: number; effortMessage: string };
  onNext: () => void;
}

export function QcmExercise({
  exercise,
  theme,
  hasNextExercise,
  onComplete,
  onNext,
}: Props) {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [resultMeta, setResultMeta] = useState<{
    score: number;
    xpEarned: number;
    effortMessage: string;
  } | null>(null);

  const handleSelect = (qId: string, optionIdx: number) => {
    if (submitted) return;
    setValidationError(null);
    setAnswers((prev) => ({ ...prev, [qId]: optionIdx }));
  };

  const handleSubmit = () => {
    const unanswered = exercise.questions.filter((q) => answers[q.id] === undefined);
    if (unanswered.length > 0) {
      setValidationError(
        `Il te reste ${unanswered.length} question${unanswered.length > 1 ? 's' : ''} sans réponse avant de valider.`,
      );
      return;
    }

    let score = 0;
    for (const q of exercise.questions) {
      if (answers[q.id] === q.correctIndex) score += 1;
    }

    const outcome = onComplete(score, exercise.questions.length);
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

      <div className="space-y-5">
        {exercise.questions.map((q, idx) => {
          const selected = answers[q.id];
          const isCorrect = submitted && selected === q.correctIndex;

          return (
            <fieldset
              key={q.id}
              className="rounded-2xl bg-white border border-[#E5E8E0] p-5"
            >
              <legend className="sr-only">Question {idx + 1}</legend>
              <div className="flex items-start gap-3 mb-4">
                <span
                  className="w-7 h-7 rounded-full inline-flex items-center justify-center font-display text-xs font-bold text-white shrink-0 mt-0.5 tabular-nums"
                  style={{ backgroundColor: theme.primary }}
                >
                  {idx + 1}
                </span>
                <p className="text-base font-semibold text-[#18222F] leading-snug">
                  {q.prompt}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pl-0 sm:pl-10">
                {q.options.map((opt, oIdx) => {
                  const isChosen = selected === oIdx;
                  const isRightOption = oIdx === q.correctIndex;

                  let buttonClasses =
                    'border-[#DDE2D7] bg-[#FAFBF8] text-[#18222F] hover:border-[#9FA996] hover:bg-white';

                  if (submitted) {
                    if (isRightOption) {
                      buttonClasses = 'border-[#5CA427] bg-[#EFF8E8] text-[#28520B] font-semibold';
                    } else if (isChosen && !isRightOption) {
                      buttonClasses = 'border-[#D94A38] bg-[#FDF1EF] text-[#9A271A]';
                    } else {
                      buttonClasses = 'border-[#EAECE6] bg-[#FAFBF8] text-[#64748B] opacity-75';
                    }
                  } else if (isChosen) {
                    buttonClasses = 'bg-white text-[#18222F] font-semibold shadow-xs';
                  }

                  return (
                    <button
                      key={oIdx}
                      type="button"
                      disabled={submitted}
                      onClick={() => handleSelect(q.id, oIdx)}
                      aria-pressed={isChosen}
                      className={`min-h-[44px] text-left px-4 py-2.5 rounded-xl border text-sm transition-all flex items-center justify-between gap-2 cursor-pointer disabled:cursor-default ${buttonClasses}`}
                      style={
                        !submitted && isChosen
                          ? {
                              borderColor: theme.primary,
                              backgroundColor: theme.softBg,
                            }
                          : undefined
                      }
                    >
                      <span>{opt}</span>
                      {submitted && isRightOption && (
                        <CheckCircle2 size={17} className="text-[#4B8B1E] shrink-0" />
                      )}
                      {submitted && isChosen && !isRightOption && (
                        <XCircle size={17} className="text-[#C73827] shrink-0" />
                      )}
                    </button>
                  );
                })}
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
                      {isCorrect ? 'Bonne réponse ! ' : 'Explication : '}
                    </strong>
                    {q.explanation}
                  </div>
                </div>
              )}
            </fieldset>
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
            maxScore={exercise.questions.length}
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
