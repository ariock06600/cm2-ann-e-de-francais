import { useState } from 'react';
import { Award, CheckCircle2, Lock, RotateCcw } from 'lucide-react';
import type {
  ChapterDefinition,
  DomainDefinition,
  DomainId,
  MilestoneBadge,
  StudentProgressState,
} from '../types/curriculum';
import { getChapterStats, getDomainStats, getGlobalStats } from '../utils/scoring';
import { BadgeArtwork } from './BadgeArtwork';

interface BadgesViewProps {
  domains: DomainDefinition[];
  chapters: ChapterDefinition[];
  milestones: MilestoneBadge[];
  progress: StudentProgressState;
  onSelectChapter: (chapterId: string) => void;
  onResetProgress: () => void;
}

export function BadgesView({
  domains,
  chapters,
  milestones,
  progress,
  onSelectChapter,
  onResetProgress,
}: BadgesViewProps) {
  const [confirmingReset, setConfirmingReset] = useState(false);
  const [selectedDomain, setSelectedDomain] = useState<'all' | DomainId>('all');

  const globalStats = getGlobalStats(progress, chapters);
  const unlockedMilestonesCount = milestones.filter((m) =>
    m.isUnlocked(progress, chapters),
  ).length;
  const visibleChapters =
    selectedDomain === 'all'
      ? chapters
      : chapters.filter((c) => c.domainId === selectedDomain);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-12">
      {/* Header & Global Progression */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 rounded-3xl bg-white border border-[#E5E8E0] p-7 flex flex-col justify-between gap-6">
          <div className="space-y-2">
            <p className="text-sm font-semibold text-[#4B8B1E]">
              Tableau de bord personnel · Sans classement, à ton rythme
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#18222F]">
              Mes badges et mes progrès
            </h1>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              Chaque exercice essayé, chaque erreur comprise et chaque chapitre validé
              fait grandir ton expérience. Tes progrès sont enregistrés uniquement sur cet appareil.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 sm:gap-4 pt-4 border-t border-[#EFF2EB]">
            <div>
              <div className="text-xs font-semibold text-[#64748B] whitespace-nowrap">Expérience</div>
              <div className="font-display text-xl sm:text-2xl font-extrabold text-[#18222F] tabular-nums mt-0.5">
                {globalStats.xp} XP
              </div>
              <div className="text-xs text-[#526071] mt-0.5">
                Niv. {globalStats.levelInfo.level} · {globalStats.levelInfo.title}
              </div>
            </div>
            <div>
              <div className="text-xs font-semibold text-[#64748B] whitespace-nowrap">Exercices</div>
              <div className="font-display text-xl sm:text-2xl font-extrabold text-[#18222F] tabular-nums mt-0.5">
                {globalStats.completedExercises}/{globalStats.totalExercises}
              </div>
              <div className="text-xs text-[#526071] tabular-nums mt-0.5">
                {globalStats.percent} % du parcours
              </div>
            </div>
            <div>
              <div className="text-xs font-semibold text-[#64748B] whitespace-nowrap">Badges</div>
              <div className="font-display text-xl sm:text-2xl font-extrabold text-[#18222F] tabular-nums mt-0.5">
                {globalStats.unlockedChapterBadges + unlockedMilestonesCount}
              </div>
              <div className="text-xs text-[#526071] tabular-nums mt-0.5">
                sur {chapters.length + milestones.length} au total
              </div>
            </div>
          </div>
        </div>

        {/* Per-domain progress bars */}
        <div className="lg:col-span-5 rounded-3xl bg-white border border-[#E5E8E0] p-7 space-y-4">
          <h2 className="font-display text-lg font-bold text-[#18222F]">
            Progression par domaine
          </h2>
          <div className="space-y-4">
            {domains.map((domain) => {
              const stats = getDomainStats(progress, domain.id, chapters);
              return (
                <div key={domain.id} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-[#18222F]">{domain.title}</span>
                    <span
                      className="tabular-nums"
                      style={{ color: domain.theme.textAccent }}
                    >
                      {stats.completedExercises}/{stats.totalExercises} · {stats.percent} %
                    </span>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-[#EEF1EA] overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{
                        width: `${stats.percent}%`,
                        backgroundColor: domain.theme.primary,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Perseverance & Domain Mastery Milestones */}
      <section className="space-y-4">
        <div className="flex items-baseline justify-between gap-2">
          <h2 className="font-display text-2xl font-bold text-[#18222F] flex items-center gap-2">
            <Award size={22} className="text-[#E59400]" />
            Médailles d’effort et de maîtrise
          </h2>
          <span className="text-sm font-semibold text-[#526071] tabular-nums">
            {unlockedMilestonesCount} / {milestones.length} débloquées
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {milestones.map((milestone) => {
            const unlocked = milestone.isUnlocked(progress, chapters);
            return (
              <div
                key={milestone.id}
                className={`rounded-2xl border p-5 flex items-start gap-4 transition-colors ${
                  unlocked
                    ? 'bg-white border-[#D6DEC9]'
                    : 'bg-[#F5F7F2] border-[#E6E9E1] opacity-80'
                }`}
              >
                <BadgeArtwork
                  icon={milestone.icon}
                  accentColor={milestone.accentColor}
                  unlocked={unlocked}
                  size="md"
                />
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5">
                    <h3 className="font-display text-base font-bold text-[#18222F]">
                      {milestone.title}
                    </h3>
                    {unlocked ? (
                      <CheckCircle2 size={15} className="text-[#4B8B1E] shrink-0" />
                    ) : (
                      <Lock size={13} className="text-[#94A3B8] shrink-0" />
                    )}
                  </div>
                  <p className="text-xs text-[#526071] leading-relaxed">
                    {milestone.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Chapter Badges Collection */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
          <h2 className="font-display text-2xl font-bold text-[#18222F]">
            Collection des {chapters.length} badges de chapitres
          </h2>
          <span className="text-sm font-semibold text-[#526071] tabular-nums">
            {globalStats.unlockedChapterBadges} / {chapters.length} obtenus
          </span>
        </div>

        <div
          role="tablist"
          aria-label="Filtrer les badges par domaine"
          className="flex flex-wrap items-center gap-2 p-1.5 rounded-2xl bg-[#EFF2EB] w-fit"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedDomain === 'all'}
            onClick={() => setSelectedDomain('all')}
            className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
              selectedDomain === 'all'
                ? 'bg-white text-[#18222F] shadow-xs'
                : 'text-[#526071] hover:text-[#18222F]'
            }`}
          >
            Tous ({chapters.length})
          </button>
          {domains.map((domain) => {
            const count = chapters.filter((c) => c.domainId === domain.id).length;
            const isActive = selectedDomain === domain.id;
            return (
              <button
                key={domain.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedDomain(domain.id)}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'text-white shadow-xs'
                    : 'text-[#526071] hover:text-[#18222F]'
                }`}
                style={isActive ? { backgroundColor: domain.theme.primary } : undefined}
              >
                {domain.shortTitle} ({count})
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {visibleChapters.map((chapter) => {
            const domain = domains.find((d) => d.id === chapter.domainId)!;
            const stats = getChapterStats(progress, chapter);

            return (
              <button
                key={chapter.id}
                type="button"
                onClick={() => onSelectChapter(chapter.id)}
                className={`text-left rounded-2xl border p-5 flex flex-col justify-between gap-4 transition-all hover:shadow-sm cursor-pointer ${
                  stats.badgeUnlocked
                    ? 'bg-white border-[#D5DEC8]'
                    : 'bg-[#FAFBF8] border-[#E6E9E1] hover:bg-white'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <BadgeArtwork
                    icon={chapter.badge.icon}
                    accentColor={domain.theme.primary}
                    unlocked={stats.badgeUnlocked}
                    size="md"
                  />
                  <span
                    className="text-xs font-bold tabular-nums"
                    style={{
                      color: stats.badgeUnlocked
                        ? '#2F610F'
                        : '#64748B',
                    }}
                  >
                    {stats.completedCount}/5
                  </span>
                </div>

                <div className="space-y-1">
                  <div className="text-xs font-semibold" style={{ color: domain.theme.textAccent }}>
                    {domain.shortTitle} · Ch. {chapter.numberLabel}
                  </div>
                  <h3 className="font-display text-base font-bold text-[#18222F] leading-snug">
                    {chapter.badge.title}
                  </h3>
                  <p className="text-xs text-[#526071] leading-relaxed">
                    {chapter.title}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Local data management (Reset with inline confirmation, no window.confirm) */}
      <section className="rounded-2xl bg-white border border-[#E5E8E0] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-base font-bold text-[#18222F]">
            Réinitialiser ma progression locale
          </h2>
          <p className="text-xs text-[#526071] mt-0.5">
            Utile si un autre élève utilise cet ordinateur ou cette tablette. Aucune donnée n’est envoyée sur Internet.
          </p>
        </div>

        {!confirmingReset ? (
          <button
            type="button"
            onClick={() => setConfirmingReset(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold text-[#526071] bg-[#F3F5F0] hover:bg-[#E7EAE2] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw size={14} />
            Effacer les progrès
          </button>
        ) : (
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                onResetProgress();
                setConfirmingReset(false);
              }}
              className="px-4 py-2.5 rounded-xl text-xs font-bold text-white bg-[#C73827] hover:bg-[#A82C1D] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Confirmer la remise à zéro
            </button>
            <button
              type="button"
              onClick={() => setConfirmingReset(false)}
              className="px-4 py-2.5 rounded-xl text-xs font-semibold text-[#334155] bg-[#F3F5F0] hover:bg-[#E7EAE2] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Annuler
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
