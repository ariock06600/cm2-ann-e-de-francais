import { useState } from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';
import type { DomainTheme, IdentificationExerciseData } from '../../types/curriculum';
import { ExerciseFeedbackBanner } from './ExerciseFeedbackBanner';

interface Props {
  exercise: IdentificationExerciseData;
  theme: DomainTheme;
  hasNextExercise: boolean;
  onComplete: (score: number, maxScore: number) => { xpEarned: number; effortMessage: string };
  onNext: () => void;
}

export function IdentificationExercise({
  exercise,
  theme,
  hasNextExercise,
  onComplete,
  onNext,
}: Props) {
  const [selectedMap, setSelectedMap] = useState<Record<string, number[]>>({});
  const [submitted, setSubmitted] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [resultMeta, setResultMeta] = useState<{
    score: number;
    xpEarned: number;
    effortMessage: string;
  } | null>(null);

  const toggleToken = (sentenceId: string, tokenIndex: number) => {
    if (submitted) return;
    setValidationError(null);
    setSelectedMap((prev) => {
      const current = prev[sentenceId] ?? [];
      const exists = current.includes(tokenIndex);
      const next = exists
        ? current.filter((i) => i !== tokenIndex)
        : [...current, tokenIndex].sort((a, b) => a - b);
      return { ...prev, [sentenceId]: next };
    });
  };

  const isSentenceCorrect = (sentenceId: string, targets: number[]) => {
    const chosen = [...(selectedMap[sentenceId] ?? [])].sort((a, b) => a - b);
    const expected = [...targets].sort((a, b) => a - b);
    if (chosen.length !== expected.length) return false;
    return chosen.every((v, idx) => v === expected[idx]);
  };

  const handleSubmit = () => {
    const emptySentences = exercise.sentences.filter(
      (s) => (selectedMap[s.id]?.length ?? 0) === 0,
    );
    if (emptySentences.length > 0) {
      setValidationError(
        `Clique sur au moins un mot dans chaque phrase (${emptySentences.length} phrase${emptySentences.length > 1 ? 's' : ''} sans sélection).`,
      );
      return;
    }

    let score = 0;
    for (const s of exercise.sentences) {
      if (isSentenceCorrect(s.id, s.targetIndices)) score += 1;
    }

    const outcome = onComplete(score, exercise.sentences.length);
    setResultMeta({
      score,
      xpEarned: outcome.xpEarned,
      effortMessage: outcome.effortMessage,
    });
    setSubmitted(true);
  };

  const handleRetry = () => {
    setSelectedMap({});
    setSubmitted(false);
    setValidationError(null);
    setResultMeta(null);
  };

  return (
    <div className="space-y-5">
      {exercise.sentences.map((s, idx) => {
        const chosen = selectedMap[s.id] ?? [];
        const correct = submitted && isSentenceCorrect(s.id, s.targetIndices);

        return (
          <div
            key={s.id}
            className="rounded-2xl bg-white border border-[#E5E8E0] p-5"
          >
            <div className="flex items-center gap-3 mb-3.5">
              <span
                className="w-7 h-7 rounded-full inline-flex items-center justify-center font-display text-xs font-bold text-white shrink-0 tabular-nums"
                style={{ backgroundColor: theme.primary }}
              >
                {idx + 1}
              </span>
              <p className="text-sm font-semibold text-[#475569]">{s.prompt}</p>
            </div>

            <div className="flex flex-wrap gap-2 pl-0 sm:pl-10">
              {s.tokens.map((tok, tIdx) => {
                const isSelected = chosen.includes(tIdx);
                const isTarget = s.targetIndices.includes(tIdx);

                let cls =
                  'border-[#DDE2D7] bg-[#FAFBF8] text-[#18222F] hover:border-[#9CA894] hover:bg-white';

                if (submitted) {
                  if (isTarget && isSelected) {
                    cls = 'border-[#5CA427] bg-[#EFF8E8] text-[#28520B] font-bold';
                  } else if (isTarget && !isSelected) {
                    cls = 'border-[#E59400] bg-[#FEF8E8] text-[#8F5A00] font-bold border-dashed';
                  } else if (!isTarget && isSelected) {
                    cls = 'border-[#D94A38] bg-[#FDF1EF] text-[#9A271A] line-through';
                  } else {
                    cls = 'border-[#ECEFE9] bg-[#FAFBF8] text-[#64748B]';
                  }
                } else if (isSelected) {
                  cls = 'text-white font-bold shadow-xs';
                }

                return (
                  <button
                    key={tIdx}
                    type="button"
                    disabled={submitted}
                    onClick={() => toggleToken(s.id, tIdx)}
                    aria-pressed={isSelected}
                    className={`min-h-[42px] px-3.5 py-2 rounded-xl border text-base transition-all cursor-pointer disabled:cursor-default ${cls}`}
                    style={
                      !submitted && isSelected
                        ? {
                            backgroundColor: theme.primary,
                            borderColor: theme.primary,
                          }
                        : undefined
                    }
                  >
                    {tok}
                  </button>
                );
              })}
            </div>

            {submitted && (
              <div
                className={`mt-4 sm:ml-10 rounded-xl px-4 py-3 text-sm leading-relaxed flex items-start gap-2.5 ${
                  correct
                    ? 'bg-[#F2F9EC] text-[#2B580C]'
                    : 'bg-[#FEF3F2] text-[#8F261A]'
                }`}
              >
                {correct ? (
                  <CheckCircle2 size={17} className="shrink-0 mt-0.5 text-[#4B8B1E]" />
                ) : (
                  <XCircle size={17} className="shrink-0 mt-0.5 text-[#C73827]" />
                )}
                <div>
                  <strong className="font-semibold">
                    {correct
                      ? 'Parfaitement repéré ! '
                      : `Mots attendus : « ${s.targetIndices.map((i) => s.tokens[i]).join(' ')} ». `}
                  </strong>
                  {s.explanation}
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
        <div className="flex justify-end">
          <button
            type="button"
            onClick={handleSubmit}
            className="px-6 py-3 rounded-xl font-semibold text-sm text-white transition-transform active:scale-[0.98] cursor-pointer"
            style={{ backgroundColor: theme.primary }}
          >
            Valider ma sélection
          </button>
        </div>
      ) : (
        resultMeta && (
          <ExerciseFeedbackBanner
            score={resultMeta.score}
            maxScore={exercise.sentences.length}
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
