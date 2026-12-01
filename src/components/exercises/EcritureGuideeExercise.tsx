import { useState } from 'react';
import { CheckCircle2, Feather, XCircle } from 'lucide-react';
import type { DomainTheme, EcritureGuideeExerciseData } from '../../types/curriculum';
import { evaluateWritingChecks } from '../../utils/scoring';
import { ExerciseFeedbackBanner } from './ExerciseFeedbackBanner';

interface Props {
  exercise: EcritureGuideeExerciseData;
  theme: DomainTheme;
  hasNextExercise: boolean;
  onComplete: (score: number, maxScore: number) => { xpEarned: number; effortMessage: string };
  onNext: () => void;
}

export function EcritureGuideeExercise({
  exercise,
  theme,
  hasNextExercise,
  onComplete,
  onNext,
}: Props) {
  const [stepChoices, setStepChoices] = useState<Record<string, number>>({});
  const [text, setText] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [checkResults, setCheckResults] = useState<
    ReturnType<typeof evaluateWritingChecks>
  >([]);
  const [resultMeta, setResultMeta] = useState<{
    score: number;
    maxScore: number;
    xpEarned: number;
    effortMessage: string;
  } | null>(null);

  const handleInsertChip = (chip: string) => {
    if (submitted) return;
    setValidationError(null);
    setText((prev) => {
      const trimmed = prev.trim();
      if (!trimmed) return chip;
      const needsNewline = chip.startsWith('—');
      return needsNewline ? `${trimmed}\n${chip}` : `${trimmed} ${chip}`;
    });
  };

  const handleSubmit = () => {
    const unansweredSteps = exercise.choiceSteps.filter(
      (s) => stepChoices[s.id] === undefined,
    ).length;
    if (unansweredSteps > 0) {
      setValidationError(
        'Réponds d’abord aux questions de préparation avant de valider ton texte.',
      );
      return;
    }
    if (!text.trim()) {
      setValidationError(
        'Écris ton texte dans la zone de rédaction (tu peux t’aider des amorces proposées).',
      );
      return;
    }

    let stepScore = 0;
    for (const step of exercise.choiceSteps) {
      const chosenIdx = stepChoices[step.id];
      if (chosenIdx !== undefined && step.options[chosenIdx]?.isAppropriate) {
        stepScore += 1;
      }
    }

    const checks = evaluateWritingChecks(text, exercise.checks);
    const checkScore = checks.filter((c) => c.passed).length;
    const totalScore = stepScore + checkScore;
    const totalMax = exercise.choiceSteps.length + exercise.checks.length;

    setCheckResults(checks);
    const outcome = onComplete(totalScore, totalMax);
    setResultMeta({
      score: totalScore,
      maxScore: totalMax,
      xpEarned: outcome.xpEarned,
      effortMessage: outcome.effortMessage,
    });
    setSubmitted(true);
  };

  const handleRetry = () => {
    setStepChoices({});
    setText('');
    setSubmitted(false);
    setValidationError(null);
    setCheckResults([]);
    setResultMeta(null);
  };

  return (
    <div className="space-y-5">
      {/* Situation card */}
      <div className="rounded-2xl bg-[#FAFBF8] border border-[#E2E6DC] p-5">
        <p className="text-xs font-bold text-[#526071] mb-1">Situation d’écriture</p>
        <p className="text-sm sm:text-base text-[#18222F] leading-relaxed">
          {exercise.scenario}
        </p>
      </div>

      {/* Preparation choice steps */}
      <div className="space-y-4">
        {exercise.choiceSteps.map((step, idx) => {
          const chosenIdx = stepChoices[step.id];
          const chosenOption = chosenIdx !== undefined ? step.options[chosenIdx] : null;

          return (
            <div
              key={step.id}
              className="rounded-2xl bg-white border border-[#E5E8E0] p-5"
            >
              <p className="text-sm sm:text-base font-semibold text-[#18222F] mb-3">
                {step.prompt}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {step.options.map((opt, oIdx) => {
                  const isSelected = chosenIdx === oIdx;
                  let cls =
                    'border-[#DDE2D7] bg-[#FAFBF8] text-[#18222F] hover:border-[#9CA894]';

                  if (submitted) {
                    if (opt.isAppropriate) {
                      cls = 'border-[#5CA427] bg-[#EFF8E8] text-[#28520B] font-semibold';
                    } else if (isSelected) {
                      cls = 'border-[#D94A38] bg-[#FDF1EF] text-[#9A271A]';
                    }
                  } else if (isSelected) {
                    cls = 'font-semibold text-[#18222F] bg-white';
                  }

                  return (
                    <button
                      key={oIdx}
                      type="button"
                      disabled={submitted}
                      aria-pressed={isSelected}
                      aria-label={`Étape ${idx + 1} : ${opt.label}`}
                      onClick={() => {
                        setValidationError(null);
                        setStepChoices((prev) => ({ ...prev, [step.id]: oIdx }));
                      }}
                      className={`min-h-[44px] text-left px-4 py-2.5 rounded-xl border text-sm transition-all cursor-pointer disabled:cursor-default ${cls}`}
                      style={
                        !submitted && isSelected
                          ? { borderColor: theme.primary, backgroundColor: theme.softBg }
                          : undefined
                      }
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>

              {submitted && chosenOption && (
                <p
                  className={`mt-3 text-xs font-medium rounded-xl px-3.5 py-2.5 ${
                    chosenOption.isAppropriate
                      ? 'bg-[#F2F9EC] text-[#2B580C]'
                      : 'bg-[#FEF3F2] text-[#8F261A]'
                  }`}
                >
                  {chosenOption.feedback}
                </p>
              )}
            </div>
          );
        })}
      </div>

      {/* Writing area */}
      <div className="rounded-2xl bg-white border border-[#E5E8E0] p-5 space-y-3.5">
        <div className="flex items-center gap-2">
          <Feather size={17} style={{ color: theme.primary }} />
          <label
            htmlFor={`writing-${exercise.id}`}
            className="text-sm sm:text-base font-semibold text-[#18222F]"
          >
            {exercise.writingPrompt}
          </label>
        </div>

        {!submitted && exercise.starterChips.length > 0 && (
          <div className="space-y-1.5">
            <p className="text-xs text-[#64748B]">
              Besoin d’un coup de pouce ? Clique sur une amorce pour l’insérer dans ton brouillon :
            </p>
            <div className="flex flex-wrap gap-2">
              {exercise.starterChips.map((chip, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleInsertChip(chip)}
                  className="px-3 py-1.5 rounded-xl border border-[#DCE2D7] bg-[#FAFBF8] hover:bg-white hover:border-[#9CA894] text-xs font-medium text-[#334155] transition-colors cursor-pointer"
                >
                  + {chip}
                </button>
              ))}
            </div>
          </div>
        )}

        <textarea
          id={`writing-${exercise.id}`}
          rows={4}
          value={text}
          disabled={submitted}
          onChange={(e) => {
            setValidationError(null);
            setText(e.target.value);
          }}
          placeholder="Écris tes phrases ici..."
          className="w-full rounded-xl border border-[#CBD4C5] bg-[#FAFBF8] focus:bg-white p-4 text-base text-[#18222F] leading-relaxed resize-y"
        />

        {submitted && (
          <div className="space-y-3 pt-2">
            <h4 className="font-display text-sm font-bold text-[#18222F]">
              Grille de relecture CM2
            </h4>
            <ul className="space-y-2">
              {checkResults.map((res) => (
                <li
                  key={res.checkId}
                  className={`rounded-xl px-4 py-2.5 text-sm flex items-start gap-2.5 ${
                    res.passed
                      ? 'bg-[#F2F9EC] text-[#2B580C]'
                      : 'bg-[#FEF3F2] text-[#8F261A]'
                  }`}
                >
                  {res.passed ? (
                    <CheckCircle2 size={17} className="shrink-0 mt-0.5 text-[#4B8B1E]" />
                  ) : (
                    <XCircle size={17} className="shrink-0 mt-0.5 text-[#C73827]" />
                  )}
                  <div>
                    <span className="font-semibold">{res.label}</span>
                    {!res.passed && (
                      <p className="text-xs mt-0.5 opacity-90">{res.hint}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>

            <div className="rounded-xl bg-[#FAFBF8] border border-[#E2E6DC] p-4">
              <p className="text-xs font-bold text-[#526071] mb-1">
                Exemple de proposition réussie
              </p>
              <p className="text-sm text-[#18222F] whitespace-pre-line leading-relaxed">
                {exercise.modelExample}
              </p>
            </div>
          </div>
        )}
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
            Vérifier mon texte
          </button>
        </div>
      ) : (
        resultMeta && (
          <ExerciseFeedbackBanner
            score={resultMeta.score}
            maxScore={resultMeta.maxScore}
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
