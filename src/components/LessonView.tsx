import { ArrowRight, BookOpen, Lightbulb, AlertTriangle, BookmarkCheck } from 'lucide-react';
import type { ChapterDefinition, DomainDefinition } from '../types/curriculum';
import { LessonDiagram } from './LessonDiagram';

interface LessonViewProps {
  chapter: ChapterDefinition;
  domain: DomainDefinition;
  completedExercisesCount: number;
  onStartExercises: () => void;
}

export function LessonView({
  chapter,
  domain,
  completedExercisesCount,
  onStartExercises,
}: LessonViewProps) {
  const { lesson } = chapter;

  return (
    <article className="space-y-7">
      {/* Discovery situation (Vivre-ensemble context) */}
      <section
        className="rounded-3xl border p-6 sm:p-7 space-y-3"
        style={{
          backgroundColor: domain.theme.softBg,
          borderColor: domain.theme.softBorder,
        }}
      >
        <div
          className="text-xs font-bold flex items-center gap-1.5"
          style={{ color: domain.theme.textAccent }}
        >
          <BookOpen size={15} />
          Pour commencer · {lesson.introSituation.contextLabel}
        </div>
        <blockquote className="font-display text-lg sm:text-xl font-bold text-[#18222F] leading-snug">
          {lesson.introSituation.text}
        </blockquote>
        <p className="text-sm sm:text-base text-[#273444] leading-relaxed">
          {lesson.introSituation.observation}
        </p>
      </section>

      {/* Progressive explanation sections */}
      <div className="space-y-5">
        {lesson.sections.map((section, idx) => (
          <section
            key={idx}
            className="rounded-3xl bg-white border border-[#E5E8E0] p-6 sm:p-7 space-y-4"
          >
            <h2 className="font-display text-xl font-bold text-[#18222F]">
              {section.heading}
            </h2>
            <p className="text-base text-[#334155] leading-relaxed">
              {section.explanation}
            </p>

            {section.bullets && section.bullets.length > 0 && (
              <ul className="space-y-2.5 pt-1">
                {section.bullets.map((bullet, bIdx) => (
                  <li
                    key={bIdx}
                    className="flex items-start gap-2.5 text-sm sm:text-base text-[#18222F] leading-relaxed"
                  >
                    <span
                      aria-hidden="true"
                      className="w-2 h-2 rounded-full mt-2.5 shrink-0"
                      style={{ backgroundColor: domain.theme.primary }}
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            )}

            {section.examples && section.examples.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {section.examples.map((ex, eIdx) => (
                  <div
                    key={eIdx}
                    className="rounded-2xl bg-[#FAFBF8] border border-[#E6E9E1] p-4 space-y-1"
                  >
                    <p className="text-sm sm:text-base font-medium text-[#18222F]">
                      {ex.sentence}
                    </p>
                    {ex.highlight && (
                      <p
                        className="text-xs font-bold"
                        style={{ color: domain.theme.textAccent }}
                      >
                        Repère : {ex.highlight}
                      </p>
                    )}
                    {ex.note && (
                      <p className="text-xs text-[#64748B]">{ex.note}</p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </section>
        ))}
      </div>

      {/* Visual Pedagogical Representation */}
      <LessonDiagram visual={lesson.visual} accentColor={domain.theme.primary} />

      {/* Callouts (À retenir / Astuce / Attention) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {lesson.callouts.map((callout, idx) => {
          const styleMap = {
            retenir: {
              bg: '#F2F9EC',
              border: '#C6E3AF',
              titleColor: '#2E5D0E',
              Icon: BookmarkCheck,
            },
            astuce: {
              bg: '#ECF8F8',
              border: '#B7E2E4',
              titleColor: '#0D6B70',
              Icon: Lightbulb,
            },
            attention: {
              bg: '#FEF8E8',
              border: '#F5DA9A',
              titleColor: '#965A00',
              Icon: AlertTriangle,
            },
          }[callout.kind];

          const Icon = styleMap.Icon;

          return (
            <aside
              key={idx}
              className="rounded-2xl border p-5 space-y-2"
              style={{
                backgroundColor: styleMap.bg,
                borderColor: styleMap.border,
              }}
            >
              <h3
                className="font-display text-base font-bold flex items-center gap-2"
                style={{ color: styleMap.titleColor }}
              >
                <Icon size={18} />
                {callout.title}
              </h3>
              <p className="text-sm text-[#273444] leading-relaxed">
                {callout.content}
              </p>
            </aside>
          );
        })}
      </div>

      {/* Bottom CTA to jump to the 5 interactive exercises */}
      <div className="rounded-3xl bg-white border border-[#E5E8E0] p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="font-display text-lg font-bold text-[#18222F]">
            Prêt pour t’entraîner ?
          </h3>
          <p className="text-sm text-[#526071] mt-0.5">
            Réussis les 5 exercices progressifs pour débloquer le badge « {chapter.badge.title} ».
            {completedExercisesCount > 0
              ? ` Tu en as déjà validé ${completedExercisesCount} sur 5 !`
              : ''}
          </p>
        </div>

        <button
          type="button"
          onClick={onStartExercises}
          className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm text-white transition-transform active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer"
          style={{ backgroundColor: domain.theme.primary }}
        >
          Passer aux 5 exercices
          <ArrowRight size={17} />
        </button>
      </div>
    </article>
  );
}
