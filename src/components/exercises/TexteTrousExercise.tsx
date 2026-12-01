import { useState } from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';
import type { DomainTheme, TexteTrousExerciseData } from '../../types/curriculum';
import { isAcceptedAnswer } from '../../utils/scoring';
import { ExerciseFeedbackBanner } from './ExerciseFeedbackBanner';

interface Props {
  exercise: TexteTrousExerciseData;
  theme: DomainTheme;
  hasNextExercise: boolean;
  onComplete: (score: number, maxScore: number) => { xpEarned: number; effortMessage: string };
  onNext: () => void;
}

export function TexteTrousExercise({
  exercise,
  theme,
  hasNextExercise,
  onComplete,
  onNext,
}: Props) {
  const [values, setValues] = useState<Record<string, string>>({});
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
    setValues((prev) => ({ ...prev, [id]: val }));
  };

  const handleSubmit = () => {
    const emptyCount = exercise.items.filter(
      (it) => !(values[it.id] ?? '').trim(),
    ).length;
    if (emptyCount > 0) {
      setValidationError(
        `Complète toutes les phrases (${emptyCount} trou${emptyCount > 1 ? 's' : ''} encore vide${emptyCount > 1 ? 's' : ''}).`,
      );
      return;
    }

    let score = 0;
    for (const item of exercise.items) {
      if (isAcceptedAnswer(values[item.id] ?? '', item.acceptedAnswers)) {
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
    setValues({});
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
          const val = values[item.id] ?? '';
          const isCorrect =
            submitted && isAcceptedAnswer(val, item.acceptedAnswers);

          return (
            <div
              key={item.id}
              className="rounded-2xl bg-white border border-[#E5E8E0] p-5"
            >
              <div className="flex items-start gap-3">
                <span
                  className="w-7 h-7 rounded-full inline-flex items-center justify-center font-display text-xs font-bold text-white shrink-0 mt-0.5 tabular-nums"
                  style={{ backgroundColor: theme.primary }}
                >
                  {idx + 1}
                </span>
                <div className="flex-1 space-y-3">
                  <div className="text-base text-[#18222F] leading-relaxed flex flex-wrap items-center gap-x-2 gap-y-2">
                    {item.before && <span>{item.before}</span>}
                    {exercise.mode === 'input' ? (
                      <input
                        type="text"
                        value={val}
                        disabled={submitted}
                        onChange={(e) => handleChange(item.id, e.target.value)}
                        aria-label={`Réponse pour la phrase ${idx + 1}`}
                        placeholder="Ta réponse..."
                        className={`min-h-[40px] w-48 sm:w-56 px-3.5 py-1.5 rounded-xl border text-sm font-semibold transition-colors ${
                          submitted
                            ? isCorrect
                              ? 'border-[#5CA427] bg-[#EFF8E8] text-[#28520B]'
                              : 'border-[#D94A38] bg-[#FDF1EF] text-[#9A271A]'
                            : 'border-[#CBD4C5] bg-[#FAFBF8] text-[#18222F] focus:bg-white'
                        }`}
                      />
                    ) : (
                      <span
                        className={`inline-flex items-center min-h-[36px] px-3.5 py-1 rounded-xl border text-sm font-bold ${
                          submitted
                            ? isCorrect
                              ? 'border-[#5CA427] bg-[#EFF8E8] text-[#28520B]'
                              : 'border-[#D94A38] bg-[#FDF1EF] text-[#9A271A]'
                            : val
                              ? 'border-[#18222F] bg-[#F5F7F2] text-[#18222F]'
                              : 'border-dashed border-[#B7C0B1] text-[#64748B]'
                        }`}
                      >
                        {val || '______'}
                      </span>
                    )}
                    {item.after && <span>{item.after}</span>}
                  </div>

                  {item.hint && !submitted && (
                    <p className="text-xs text-[#64748B]">Indice : {item.hint}</p>
                  )}

                  {exercise.mode === 'choices' && item.choices && (
                    <div className="flex flex-wrap gap-2">
                      {item.choices.map((choice) => {
                        const isSelected = val === choice;
                        return (
                          <button
                            key={choice}
                            type="button"
                            disabled={submitted}
                            onClick={() => handleChange(item.id, choice)}
                            aria-pressed={isSelected}
                            className={`min-h-[40px] px-4 py-1.5 rounded-xl border text-sm font-semibold transition-all cursor-pointer disabled:cursor-default ${
                              isSelected
                                ? 'text-white'
                                : 'border-[#DDE2D7] bg-[#FAFBF8] text-[#18222F] hover:bg-white hover:border-[#9CA894]'
                            }`}
                            style={
                              isSelected
                                ? {
                                    backgroundColor: theme.primary,
                                    borderColor: theme.primary,
                                  }
                                : undefined
                            }
                          >
                            {choice}
                          </button>
                        );
                      })}
                    </div>
                  )}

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
                            ? 'Bravo ! '
                            : `Réponse attendue : « ${item.acceptedAnswers[0]} ». `}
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
