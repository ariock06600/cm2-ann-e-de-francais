import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import type {
  ChapterDefinition,
  DomainDefinition,
  StudentProgressState,
} from '../types/curriculum';
import { getChapterStats, getDomainStats } from '../utils/scoring';
import { BadgeArtwork } from './BadgeArtwork';
import { DomainSpeechBubble } from './DomainSpeechBubble';

interface DomainViewProps {
  domain: DomainDefinition;
  chapters: ChapterDefinition[];
  progress: StudentProgressState;
  onBackHome: () => void;
  onSelectChapter: (chapterId: string) => void;
}

export function DomainView({
  domain,
  chapters,
  progress,
  onBackHome,
  onSelectChapter,
}: DomainViewProps) {
  const domainStats = getDomainStats(progress, domain.id, chapters);

  // Preserve textbook sub-section grouping order
  const sections: { title: string; items: ChapterDefinition[] }[] = [];
  for (const ch of chapters) {
    let group = sections.find((s) => s.title === ch.sectionTitle);
    if (!group) {
      group = { title: ch.sectionTitle, items: [] };
      sections.push(group);
    }
    group.items.push(ch);
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-10">
      {/* Breadcrumb */}
      <nav aria-label="Fil d’Ariane" className="flex items-center gap-2 text-sm">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-1.5 font-semibold text-[#526071] hover:text-[#18222F] transition-colors cursor-pointer"
        >
          <ArrowLeft size={16} />
          Accueil
        </button>
        <span aria-hidden="true" className="text-[#94A3B8]">
          /
        </span>
        <span className="font-semibold text-[#18222F]">{domain.title}</span>
      </nav>

      {/* Domain Header Banner */}
      <section
        className="rounded-3xl border p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
        style={{
          backgroundColor: domain.theme.softBg,
          borderColor: domain.theme.softBorder,
        }}
      >
        <div className="space-y-4 max-w-2xl">
          <DomainSpeechBubble domain={domain} size="lg" />
          <p className="text-base text-[#273444] leading-relaxed pt-1">
            {domain.description}
          </p>
        </div>

        <div className="w-full lg:w-72 rounded-2xl bg-white/90 border border-[#E5E8E0] p-5 space-y-3 shrink-0">
          <div className="flex items-baseline justify-between">
            <span className="text-xs font-semibold text-[#526071]">
              Progression {domain.shortTitle}
            </span>
            <span
              className="font-display text-xl font-extrabold tabular-nums"
              style={{ color: domain.theme.textAccent }}
            >
              {domainStats.percent} %
            </span>
          </div>
          <div className="h-2.5 w-full rounded-full bg-[#EDF0E9] overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-300"
              style={{
                width: `${domainStats.percent}%`,
                backgroundColor: domain.theme.primary,
              }}
            />
          </div>
          <p className="text-xs text-[#526071] tabular-nums">
            {domainStats.completedExercises} / {domainStats.totalExercises} exercices ·{' '}
            {domainStats.completedChapters} / {domainStats.totalChapters} badges obtenus
          </p>
        </div>
      </section>

      {/* Chapters grouped by textbook section */}
      <div className="space-y-9">
        {sections.map((section) => (
          <section key={section.title} className="space-y-4">
            <h2 className="font-display text-xl font-bold text-[#18222F] border-b border-[#E6E9E1] pb-2">
              {section.title}
            </h2>

            <div
              className={
                section.items.length === 1
                  ? 'grid grid-cols-1 gap-5'
                  : 'grid grid-cols-1 md:grid-cols-2 gap-5'
              }
            >
              {section.items.map((chapter) => {
                const stats = getChapterStats(progress, chapter);
                const isSingle = section.items.length === 1;

                return (
                  <button
                    key={chapter.id}
                    type="button"
                    onClick={() => onSelectChapter(chapter.id)}
                    className={`group text-left rounded-3xl bg-white border border-[#E5E8E0] p-6 hover:border-[#C2CCBA] hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 cursor-pointer ${
                      isSingle
                        ? 'flex flex-col md:flex-row md:items-center justify-between gap-6'
                        : 'flex flex-col justify-between gap-5'
                    }`}
                  >
                    <div
                      className={`flex items-start justify-between gap-4 ${
                        isSingle ? 'flex-1' : ''
                      }`}
                    >
                      <div className="space-y-2">
                        <div className="flex items-center gap-2.5">
                          <span
                            className="min-w-8 h-8 px-2 rounded-full inline-flex items-center justify-center font-display text-xs font-extrabold text-white shrink-0 tabular-nums"
                            style={{ backgroundColor: domain.theme.primary }}
                          >
                            {chapter.numberLabel}
                          </span>
                          <span className="text-xs font-semibold text-[#64748B]">
                            Leçon + 5 exercices
                            {stats.badgeUnlocked ? ' · Chapitre validé' : ''}
                          </span>
                        </div>
                        <h3 className="font-display text-xl font-bold text-[#18222F] leading-snug">
                          {chapter.title}
                        </h3>
                        <p
                          className={`text-sm text-[#475569] leading-relaxed ${
                            isSingle ? 'max-w-xl' : ''
                          }`}
                        >
                          {chapter.shortDescription}
                        </p>
                      </div>

                      <div className="flex flex-col items-center gap-1 shrink-0">
                        <BadgeArtwork
                          icon={chapter.badge.icon}
                          accentColor={domain.theme.primary}
                          unlocked={stats.badgeUnlocked}
                          size="md"
                        />
                        <span className="text-[11px] font-semibold text-[#64748B] text-center max-w-[84px] leading-tight">
                          {stats.badgeUnlocked ? chapter.badge.title : 'Badge à gagner'}
                        </span>
                      </div>
                    </div>

                    <div
                      className={`space-y-3 ${
                        isSingle
                          ? 'pt-3 border-t border-[#EFF2EB] md:pt-0 md:border-t-0 md:border-l md:pl-6 md:w-72 shrink-0'
                          : 'pt-3 border-t border-[#EFF2EB]'
                      }`}
                    >
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between text-xs font-semibold">
                          <span className="text-[#526071]">
                            {stats.lessonRead ? 'Leçon consultée' : 'Leçon à découvrir'}
                          </span>
                          <span
                            className="tabular-nums"
                            style={{ color: domain.theme.textAccent }}
                          >
                            {stats.completedCount} / {stats.totalCount} exercices ({stats.percent} %)
                          </span>
                        </div>
                        <div className="h-2 w-full rounded-full bg-[#EEF1EA] overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all duration-300"
                            style={{
                              width: `${stats.percent}%`,
                              backgroundColor: domain.theme.primary,
                            }}
                          />
                        </div>
                      </div>

                      <div
                        className="inline-flex items-center gap-1.5 text-sm font-bold group-hover:translate-x-0.5 transition-transform"
                        style={{ color: domain.theme.textAccent }}
                      >
                        {stats.badgeUnlocked ? (
                          <>
                            <CheckCircle2 size={16} />
                            Réviser ce chapitre
                          </>
                        ) : stats.completedCount > 0 ? (
                          <>
                            Continuer le chapitre
                            <ArrowRight size={16} />
                          </>
                        ) : (
                          <>
                            Ouvrir la leçon
                            <ArrowRight size={16} />
                          </>
                        )}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
