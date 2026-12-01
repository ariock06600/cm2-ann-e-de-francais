import { useState } from 'react';
import { ArrowRight, CheckCircle2, Search, X } from 'lucide-react';
import type {
  ChapterDefinition,
  DomainDefinition,
  DomainId,
  StudentProgressState,
} from '../types/curriculum';
import { getChapterStats } from '../utils/scoring';

interface ChaptersDirectoryViewProps {
  domains: DomainDefinition[];
  chapters: ChapterDefinition[];
  progress: StudentProgressState;
  onSelectChapter: (chapterId: string) => void;
}

function normalizeSearch(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

export function ChaptersDirectoryView({
  domains,
  chapters,
  progress,
  onSelectChapter,
}: ChaptersDirectoryViewProps) {
  const [selectedDomain, setSelectedDomain] = useState<'all' | DomainId>('all');
  const [query, setQuery] = useState('');

  const normalizedQuery = normalizeSearch(query);

  const filteredChapters = chapters.filter((chapter) => {
    if (selectedDomain !== 'all' && chapter.domainId !== selectedDomain) {
      return false;
    }
    if (!normalizedQuery) return true;
    const haystack = normalizeSearch(
      `${chapter.numberLabel} ${chapter.title} ${chapter.sectionTitle} ${chapter.shortDescription}`,
    );
    return haystack.includes(normalizedQuery);
  });

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <header className="space-y-3">
        <p className="text-sm font-semibold text-[#4B8B1E]">
          Programme complet de français CM2
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#18222F]">
          Tous les chapitres ({chapters.length})
        </h1>
        <p className="text-base text-[#475569] max-w-2xl">
          Accède directement à la leçon et aux 5 exercices de n’importe quelle notion du programme.
        </p>
      </header>

      {/* Interactive Filter Tabs + Instant Search */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Filtrer les chapitres par domaine"
          className="flex flex-wrap items-center gap-2 p-1.5 rounded-2xl bg-[#EFF2EB] w-fit"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedDomain === 'all'}
            onClick={() => setSelectedDomain('all')}
            className={`px-3.5 py-2 rounded-xl text-sm font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
              selectedDomain === 'all'
                ? 'bg-white text-[#18222F] shadow-xs'
                : 'text-[#526071] hover:text-[#18222F]'
            }`}
          >
            Tous ({chapters.length})
          </button>
          {domains.map((domain) => {
            const isActive = selectedDomain === domain.id;
            const count = chapters.filter((c) => c.domainId === domain.id).length;
            return (
              <button
                key={domain.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedDomain(domain.id)}
                className={`px-3.5 py-2 rounded-xl text-sm font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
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

        <div className="relative w-full lg:w-72">
          <Search
            size={16}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#64748B] pointer-events-none"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Rechercher un chapitre (ex. 26, COD)..."
            aria-label="Rechercher un chapitre"
            className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-white border border-[#DCE1D6] text-sm text-[#18222F] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#65B32E] focus:ring-2 focus:ring-[#65B32E]/20"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Effacer la recherche"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#64748B] hover:text-[#18222F] cursor-pointer"
            >
              <X size={15} />
            </button>
          )}
        </div>
      </div>

      {/* Chapter list */}
      {filteredChapters.length === 0 ? (
        <div className="rounded-2xl bg-white border border-[#E5E8E0] p-8 text-center space-y-2">
          <p className="font-display font-bold text-[#18222F]">
            Aucun chapitre ne correspond à « {query} »
          </p>
          <p className="text-sm text-[#526071]">
            Essaie un autre mot-clé ou affiche tous les domaines.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredChapters.map((chapter) => {
            const domain = domains.find((d) => d.id === chapter.domainId)!;
            const stats = getChapterStats(progress, chapter);

            return (
              <button
                key={chapter.id}
                type="button"
                onClick={() => onSelectChapter(chapter.id)}
                className="group text-left rounded-2xl bg-white border border-[#E5E8E0] p-5 hover:border-[#C2CCBA] hover:shadow-sm transition-all flex items-start justify-between gap-4 cursor-pointer"
              >
                <div className="space-y-1.5 flex-1">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold text-[#526071]">
                    <span
                      className="min-w-6 h-6 px-1.5 rounded-full inline-flex items-center justify-center font-display text-[11px] font-extrabold text-white shrink-0 tabular-nums"
                      style={{ backgroundColor: domain.theme.primary }}
                    >
                      {chapter.numberLabel}
                    </span>
                    <span style={{ color: domain.theme.textAccent }}>
                      {domain.title}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{stats.completedCount}/5 exercices</span>
                  </div>

                  <h2 className="font-display text-lg font-bold text-[#18222F] leading-snug">
                    {chapter.title}
                  </h2>
                  <p className="text-sm text-[#526071] leading-relaxed">
                    {chapter.shortDescription}
                  </p>
                </div>

                <div className="flex flex-col items-end justify-between self-stretch shrink-0">
                  {stats.badgeUnlocked ? (
                    <CheckCircle2 size={20} className="text-[#4B8B1E]" />
                  ) : (
                    <ArrowRight
                      size={18}
                      className="text-[#64748B] group-hover:translate-x-0.5 transition-transform"
                    />
                  )}
                  <span className="text-xs font-bold tabular-nums text-[#475569]">
                    {stats.percent} %
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
