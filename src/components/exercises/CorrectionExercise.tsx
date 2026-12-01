import { useState } from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';
import type { CorrectionExerciseData, DomainTheme } from '../../types/curriculum';
import { isAcceptedAnswer } from '../../utils/scoring';
import { ExerciseFeedbackBanner } from './ExerciseFeedbackBanner';

interface Props {
  exercise: CorrectionExerciseData;
  theme: DomainTheme;
  hasNextExercise: boolean;
  onComplete: (score: number, maxScore: number) => { xpEarned: number; effortMessage: string };
  onNext: () => void;
}

export function CorrectionExercise({
  exercise,
  theme,
  hasNextExercise,
  onComplete,
  onNext,
}: Props) {
  const [inputs, setInputs] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [resultMeta, setResultMeta] = useState<{
    score: number;
    xpEarned: number;
    effortMessage: string;
  } | null>(null);

  const handleChange = (id: string, val: string) => {
    if (submitted) return;
    setValidationError(null);
    setInputs((prev) => ({ ...prev, [id]: val }));
  };

  const handleSubmit = () => {
    const missing = exercise.items.filter((it) => !(inputs[it.id] ?? '').trim()).length;
    if (missing > 0) {
      setValidationError(
        `Écris une correction pour chaque phrase (${missing} restante${missing > 1 ? 's' : ''}).`,
      );
      return;
    }

    let score = 0;
    for (const item of exercise.items) {
      if (isAcceptedAnswer(inputs[item.id] ?? '', item.acceptedAnswers)) {
        score += 1;
      }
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
    setInputs({});
    setSubmitted(false);
    setValidationError(null);
    setResultMeta(null);
  };

  return (
    <div className="space-y-4">
      {exercise.items.map((item, idx) => {
        const val = inputs[item.id] ?? '';
        const isCorrect =
          submitted && isAcceptedAnswer(val, item.acceptedAnswers);

        return (
          <div
            key={item.id}
            className="rounded-2xl bg-white border border-[#E5E8E0] p-5 space-y-3"
          >
            <div className="flex items-start gap-3">
              <span
                className="w-7 h-7 rounded-full inline-flex items-center justify-center font-display text-xs font-bold text-white shrink-0 mt-0.5 tabular-nums"
                style={{ backgroundColor: theme.primary }}
              >
                {idx + 1}
              </span>
              <div className="flex-1 space-y-3">
                <p className="text-base text-[#18222F] leading-relaxed">
                  {item.sentenceBefore}
                  <span className="font-bold underline decoration-wavy decoration-[#D94A38] underline-offset-4 px-1 text-[#9A271A] bg-[#FDF1EF] rounded">
                    {item.wrongOrBaseSegment}
                  </span>
                  {item.sentenceAfter}
                </p>

                <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
                  <label
                    htmlFor={`corr-${item.id}`}
                    className="text-xs font-semibold text-[#526071] shrink-0"
                  >
                    Forme corrigée :
                  </label>
                  <input
                    id={`corr-${item.id}`}
                    type="text"
                    value={val}
                    disabled={submitted}
                    onChange={(e) => handleChange(item.id, e.target.value)}
                    placeholder="Écris la correction..."
                    className={`min-h-[42px] w-full sm:w-64 px-3.5 py-2 rounded-xl border text-sm font-semibold transition-colors ${
                      submitted
                        ? isCorrect
                          ? 'border-[#5CA427] bg-[#EFF8E8] text-[#28520B]'
                          : 'border-[#D94A38] bg-[#FDF1EF] text-[#9A271A]'
                        : 'border-[#CBD4C5] bg-[#FAFBF8] text-[#18222F] focus:bg-white'
                    }`}
                  />
                  {!submitted && item.hint && (
                    <span className="text-xs text-[#64748B]">
                      Indice : {item.hint}
                    </span>
                  )}
                </div>

                {submitted && (
                  <div
                    className={`rounded-xl px-4 py-3 text-sm leading-relaxed flex items-start gap-2.5 ${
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
                          ? 'Excellente correction ! '
                          : `Correction attendue : « ${item.acceptedAnswers[0]} ». `}
                      </strong>
                      {item.explanation}
                    </div>
                  </div>
                )}
              </div>
            </div>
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
            Valider mes corrections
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
