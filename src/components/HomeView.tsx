import { useState } from 'react';
import { ArrowRight, Award, BookOpenCheck, ShieldCheck } from 'lucide-react';
import type {
  ChapterDefinition,
  DomainDefinition,
  DomainId,
  StudentProgressState,
} from '../types/curriculum';
import { getDomainStats, getGlobalStats } from '../utils/scoring';
import { DomainSpeechBubble } from './DomainSpeechBubble';

interface HomeViewProps {
  domains: DomainDefinition[];
  chapters: ChapterDefinition[];
  progress: StudentProgressState;
  onSelectDomain: (domainId: DomainId) => void;
  onOpenBadges: () => void;
}

function DomainIllustration({ domain }: { domain: DomainDefinition }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className="w-full h-full flex flex-col items-center justify-center p-6 text-center"
        style={{ backgroundColor: domain.theme.softBg }}
      >
        <BookOpenCheck size={36} style={{ color: domain.theme.primary }} />
        <span
          className="font-display font-bold text-base mt-2"
          style={{ color: domain.theme.textAccent }}
        >
          {domain.title}
        </span>
      </div>
    );
  }

  return (
    <img
      src={domain.image}
      alt={domain.imageAlt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
    />
  );
}

export function HomeView({
  domains,
  chapters,
  progress,
  onSelectDomain,
  onOpenBadges,
}: HomeViewProps) {
  const globalStats = getGlobalStats(progress, chapters);
  const coreDomains = domains.slice(0, 4);
  const featuredDomain = domains[4];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-12">
      {/* Hero section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
        <div className="lg:col-span-7 space-y-4">
          <p className="text-sm font-semibold text-[#4B8B1E]">
            Français CM2 · Cycle 3 · Parcours interactif et bienveillant
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#18222F] leading-[1.12]">
            Apprendre le français en CM2, cultiver le respect chaque jour.
          </h1>
          <p className="text-base sm:text-lg text-[#475569] leading-relaxed max-w-2xl">
            Choisis un domaine pour découvrir des leçons illustrées, réussir 5 exercices
            variés par chapitre et collectionner tes badges — à travers des situations
            de vie de classe qui encouragent l’entraide et préviennent le harcèlement scolaire.
          </p>
        </div>

        {/* Overall progress summary card */}
        <div className="lg:col-span-5">
          <div className="rounded-3xl bg-white border border-[#E5E8E0] p-6 space-y-4">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-[#64748B]">
                  Niveau {globalStats.levelInfo.level} · {globalStats.levelInfo.title}
                </p>
                <p className="font-display text-2xl font-extrabold text-[#18222F] mt-0.5 tabular-nums">
                  {globalStats.xp} XP
                </p>
              </div>
              <button
                type="button"
                onClick={onOpenBadges}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-[#18222F] bg-[#F3F5F0] hover:bg-[#E8ECE2] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Award size={15} className="text-[#E59400]" />
                <span>
                  Mes badges (<span className="tabular-nums">{globalStats.unlockedChapterBadges}/{globalStats.totalChapterBadges}</span>)
                </span>
              </button>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs font-semibold text-[#526071]">
                <span>Progression générale CM2</span>
                <span className="tabular-nums text-[#18222F]">
                  {globalStats.completedExercises} / {globalStats.totalExercises} exercices ({globalStats.percent} %)
                </span>
              </div>
              <div className="h-2.5 w-full rounded-full bg-[#EDF0E9] overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#65B32E] transition-all duration-300"
                  style={{ width: `${globalStats.percent}%` }}
                />
              </div>
            </div>

            <p className="text-xs text-[#64748B] flex items-center gap-1.5 pt-1">
              <ShieldCheck size={15} className="text-[#4B8B1E] shrink-0" />
              100 % anonyme : aucun compte requis, tes progrès restent sur cet appareil.
            </p>
          </div>
        </div>
      </section>

      {/* Level 1: Domain Selection */}
      <section aria-labelledby="domains-heading" className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
          <h2
            id="domains-heading"
            className="font-display text-2xl sm:text-3xl font-bold text-[#18222F]"
          >
            Choisis ton domaine de français
          </h2>
          <p className="text-sm text-[#526071] tabular-nums">
            {domains.length} domaines · {chapters.length} chapitres · {globalStats.totalExercises} exercices interactifs
          </p>
        </div>

        {/* 2x2 grid for the 4 textbook domains */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {coreDomains.map((domain) => {
            const stats = getDomainStats(progress, domain.id, chapters);

            return (
              <button
                key={domain.id}
                type="button"
                onClick={() => onSelectDomain(domain.id)}
                className="group text-left rounded-3xl bg-white border border-[#E5E8E0] overflow-hidden hover:border-[#C5CEBE] hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 flex flex-col cursor-pointer"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F4F6F1]">
                  <DomainIllustration domain={domain} />
                  <div className="absolute top-4 left-4">
                    <DomainSpeechBubble domain={domain} size="sm" />
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                  <div>
                    <div className="text-xs font-semibold text-[#64748B]">
                      {stats.totalChapters} chapitres · {stats.totalExercises} exercices
                    </div>
                    <h3 className="font-display text-xl font-bold text-[#18222F] mt-1">
                      {domain.subtitle}
                    </h3>
                    <p className="text-sm text-[#475569] mt-2 leading-relaxed">
                      {domain.description}
                    </p>
                  </div>

                  <div className="space-y-3 pt-2 border-t border-[#EFF2EB]">
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs font-semibold">
                        <span className="text-[#526071]">
                          Progression du domaine
                        </span>
                        <span
                          className="tabular-nums"
                          style={{ color: domain.theme.textAccent }}
                        >
                          {stats.completedChapters}/{stats.totalChapters} chapitres · {stats.percent} %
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
                      Explorer les chapitres
                      <ArrowRight size={16} />
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* 5th domain: Lecture & Expression (wide balanced horizontal card) */}
        {featuredDomain && (() => {
          const stats = getDomainStats(progress, featuredDomain.id, chapters);
          return (
            <button
              type="button"
              onClick={() => onSelectDomain(featuredDomain.id)}
              className="group w-full text-left rounded-3xl bg-white border border-[#E5E8E0] overflow-hidden hover:border-[#C5CEBE] hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 grid grid-cols-1 lg:grid-cols-12 items-stretch cursor-pointer"
            >
              <div className="relative lg:col-span-5 aspect-[16/10] lg:aspect-auto overflow-hidden bg-[#F4F6F1]">
                <DomainIllustration domain={featuredDomain} />
                <div className="absolute top-4 left-4">
                  <DomainSpeechBubble domain={featuredDomain} size="sm" />
                </div>
              </div>

              <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div>
                  <div className="text-xs font-semibold text-[#64748B]">
                    {stats.totalChapters} chapitres · {stats.totalExercises} exercices · Ateliers d’écriture guidée
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#18222F] mt-1.5">
                    {featuredDomain.subtitle}
                  </h3>
                  <p className="text-sm sm:text-base text-[#475569] mt-2.5 leading-relaxed max-w-2xl">
                    {featuredDomain.description}
                  </p>
                </div>

                <div className="space-y-3 pt-4 border-t border-[#EFF2EB]">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-semibold">
                      <span className="text-[#526071]">
                        Progression du domaine
                      </span>
                      <span
                        className="tabular-nums"
                        style={{ color: featuredDomain.theme.textAccent }}
                      >
                        {stats.completedChapters}/{stats.totalChapters} chapitres · {stats.percent} %
                      </span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-[#EEF1EA] overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{
                          width: `${stats.percent}%`,
                          backgroundColor: featuredDomain.theme.primary,
                        }}
                      />
                    </div>
                  </div>

                  <div
                    className="inline-flex items-center gap-1.5 text-sm font-bold group-hover:translate-x-0.5 transition-transform"
                    style={{ color: featuredDomain.theme.textAccent }}
                  >
                    Ouvrir Lecture &amp; Expression
                    <ArrowRight size={16} />
                  </div>
                </div>
              </div>
            </button>
          );
        })()}
      </section>
    </div>
  );
}
