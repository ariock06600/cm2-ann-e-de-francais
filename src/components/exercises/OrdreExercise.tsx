import { useMemo, useState } from 'react';
import { CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import type { DomainTheme, OrdreExerciseData } from '../../types/curriculum';
import { shuffleDeterministic } from '../../utils/scoring';
import { ExerciseFeedbackBanner } from './ExerciseFeedbackBanner';

interface Props {
  exercise: OrdreExerciseData;
  theme: DomainTheme;
  hasNextExercise: boolean;
  onComplete: (score: number, maxScore: number) => { xpEarned: number; effortMessage: string };
  onNext: () => void;
}

export function OrdreExercise({
  exercise,
  theme,
  hasNextExercise,
  onComplete,
  onNext,
}: Props) {
  const shuffledPools = useMemo(() => {
    const map: Record<string, { idx: number; text: string }[]> = {};
    for (const item of exercise.items) {
      const indexed = item.correctOrder.map((text, idx) => ({ idx, text }));
      let shuffled = shuffleDeterministic(indexed, `${exercise.id}-${item.id}`);
      // Ensure it is not already in exact solved order
      if (shuffled.every((entry, i) => entry.idx === i) && shuffled.length > 1) {
        shuffled = [shuffled[1], shuffled[0], ...shuffled.slice(2)];
      }
      map[item.id] = shuffled;
    }
    return map;
  }, [exercise]);

  // Maps itemId -> array of chosen original indices
  const [placedMap, setPlacedMap] = useState<Record<string, number[]>>({});
  const [submitted, setSubmitted] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [resultMeta, setResultMeta] = useState<{
    score: number;
    xpEarned: number;
    effortMessage: string;
  } | null>(null);

  const handleAddChunk = (itemId: string, originalIdx: number) => {
    if (submitted) return;
    setValidationError(null);
    setPlacedMap((prev) => {
      const current = prev[itemId] ?? [];
      if (current.includes(originalIdx)) return prev;
      return { ...prev, [itemId]: [...current, originalIdx] };
    });
  };

  const handleRemoveChunk = (itemId: string, originalIdx: number) => {
    if (submitted) return;
    setValidationError(null);
    setPlacedMap((prev) => {
      const current = prev[itemId] ?? [];
      return { ...prev, [itemId]: current.filter((i) => i !== originalIdx) };
    });
  };

  const handleClearItem = (itemId: string) => {
    if (submitted) return;
    setPlacedMap((prev) => ({ ...prev, [itemId]: [] }));
  };

  const isItemCorrect = (itemId: string, expectedLen: number) => {
    const placed = placedMap[itemId] ?? [];
    if (placed.length !== expectedLen) return false;
    return placed.every((val, i) => val === i);
  };

  const handleSubmit = () => {
    const incomplete = exercise.items.filter(
      (it) => (placedMap[it.id]?.length ?? 0) !== it.correctOrder.length,
    );
    if (incomplete.length > 0) {
      setValidationError(
        `Place tous les éléments dans chaque série (${incomplete.length} série${incomplete.length > 1 ? 's' : ''} incomplète${incomplete.length > 1 ? 's' : ''}).`,
      );
      return;
    }

    let score = 0;
    for (const item of exercise.items) {
      if (isItemCorrect(item.id, item.correctOrder.length)) score += 1;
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
    setPlacedMap({});
    setSubmitted(false);
    setValidationError(null);
    setResultMeta(null);
  };

  return (
    <div className="space-y-5">
      {exercise.items.map((item, idx) => {
        const pool = shuffledPools[item.id] ?? [];
        const placed = placedMap[item.id] ?? [];
        const isCorrect = submitted && isItemCorrect(item.id, item.correctOrder.length);
        const isSentenceChips = item.correctOrder.some((s) => s.length > 26);

        return (
          <div
            key={item.id}
            className="rounded-2xl bg-white border border-[#E5E8E0] p-5 space-y-4"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span
                  className="w-7 h-7 rounded-full inline-flex items-center justify-center font-display text-xs font-bold text-white shrink-0 tabular-nums"
                  style={{ backgroundColor: theme.primary }}
                >
                  {idx + 1}
                </span>
                <p className="text-sm font-semibold text-[#18222F]">{item.prompt}</p>
              </div>
              {!submitted && placed.length > 0 && (
                <button
                  type="button"
                  onClick={() => handleClearItem(item.id)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#64748B] hover:text-[#18222F] cursor-pointer whitespace-nowrap shrink-0"
                >
                  <RotateCcw size={13} />
                  Vider
                </button>
              )}
            </div>

            {/* Answer zone */}
            <div
              className={`min-h-[60px] rounded-xl border-2 border-dashed p-3 ${
                isSentenceChips ? 'space-y-2' : 'flex flex-wrap gap-2 items-center'
              }`}
              style={{
                borderColor: submitted
                  ? isCorrect
                    ? '#5CA427'
                    : '#D94A38'
                  : '#D5DBD0',
                backgroundColor: '#FAFBF8',
              }}
            >
              {placed.length === 0 ? (
                <span className="text-xs text-[#64748B] px-1">
                  Clique sur les étiquettes ci-dessous dans le bon ordre...
                </span>
              ) : (
                placed.map((origIdx, orderPos) => (
                  <button
                    key={origIdx}
                    type="button"
                    disabled={submitted}
                    onClick={() => handleRemoveChunk(item.id, origIdx)}
                    aria-label={`Retirer « ${item.correctOrder[origIdx]} »`}
                    className={`${
                      isSentenceChips ? 'w-full text-left flex items-center gap-2.5' : 'inline-flex items-center gap-1.5'
                    } min-h-[38px] px-3.5 py-2 rounded-xl border text-sm font-semibold bg-white text-[#18222F] transition-all cursor-pointer disabled:cursor-default hover:border-[#D94A38]`}
                    style={{ borderColor: theme.primary }}
                  >
                    <span
                      className="text-xs font-bold tabular-nums shrink-0"
                      style={{ color: theme.textAccent }}
                    >
                      {orderPos + 1}.
                    </span>
                    <span>{item.correctOrder[origIdx]}</span>
                  </button>
                ))
              )}
            </div>

            {/* Available pool */}
            {!submitted && (
              <div
                className={
                  isSentenceChips ? 'space-y-2' : 'flex flex-wrap gap-2'
                }
              >
                {pool.map((chunk) => {
                  const isUsed = placed.includes(chunk.idx);
                  return (
                    <button
                      key={chunk.idx}
                      type="button"
                      disabled={isUsed}
                      onClick={() => handleAddChunk(item.id, chunk.idx)}
                      className={`${
                        isSentenceChips ? 'w-full text-left' : ''
                      } min-h-[40px] px-3.5 py-2 rounded-xl border text-sm font-medium transition-all cursor-pointer ${
                        isUsed
                          ? 'border-[#ECEFE9] bg-[#F5F7F2] text-[#A0AAB4] opacity-50 cursor-default'
                          : 'border-[#DDE2D7] bg-white text-[#18222F] hover:border-[#64748B] hover:bg-[#FAFBF8]'
                      }`}
                    >
                      {chunk.text}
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
                <div className="space-y-1">
                  <strong className="font-semibold block">
                    {isCorrect ? 'Ordre parfait !' : 'Ordre attendu :'}
                  </strong>
                  {!isCorrect && (
                    <p className="font-medium text-[#18222F]">
                      {isSentenceChips
                        ? item.correctOrder.map((l, i) => `${i + 1}. ${l}`).join(' ')
                        : item.correctOrder.join(' ')}
                    </p>
                  )}
                  <p className="text-xs opacity-90">{item.explanation}</p>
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
            Valider l’ordre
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
