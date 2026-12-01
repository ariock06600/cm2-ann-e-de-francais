import type { ChapterDefinition, DomainId, MilestoneBadge } from '../types/curriculum';
import { GRAMMAIRE_CHAPTERS } from './grammaire';
import { CONJUGAISON_CHAPTERS } from './conjugaison';
import { ORTHOGRAPHE_CHAPTERS } from './orthographe';
import { LEXIQUE_CHAPTERS } from './lexique';
import { LECTURE_CHAPTERS } from './lecture';
import { DOMAINS } from './domains';

export { DOMAINS, getDomainById } from './domains';

export const ALL_CHAPTERS: ChapterDefinition[] = [
  ...GRAMMAIRE_CHAPTERS,
  ...CONJUGAISON_CHAPTERS,
  ...ORTHOGRAPHE_CHAPTERS,
  ...LEXIQUE_CHAPTERS,
  ...LECTURE_CHAPTERS,
];

export function getChaptersByDomain(domainId: DomainId): ChapterDefinition[] {
  return ALL_CHAPTERS.filter((c) => c.domainId === domainId);
}

export function getChapterById(chapterId: string): ChapterDefinition | undefined {
  return ALL_CHAPTERS.find((c) => c.id === chapterId);
}

export const MILESTONE_BADGES: MilestoneBadge[] = [
  {
    id: 'milestone-first-step',
    title: 'Premier Élan',
    description: 'Valider ton tout premier exercice de français CM2.',
    icon: 'star',
    accentColor: '#65B32E',
    isUnlocked: (state) =>
      Object.values(state.chapters).some((ch) =>
        Object.values(ch.exercises).some((ex) => ex.completed),
      ),
  },
  {
    id: 'milestone-perseverance',
    title: 'Esprit Persévérant',
    description: 'Recommencer un exercice pour t’améliorer ou réaliser 5 essais au total.',
    icon: 'heart',
    accentColor: '#E85D2C',
    isUnlocked: (state) =>
      state.totalAttempts >= 5 ||
      Object.values(state.chapters).some((ch) =>
        Object.values(ch.exercises).some((ex) => ex.attempts >= 2),
      ),
  },
  {
    id: 'milestone-curious',
    title: 'Explorateur Curieux',
    description: 'Lire des leçons dans au moins 3 domaines différents du français.',
    icon: 'compass',
    accentColor: '#17A2A8',
    isUnlocked: (state, chapters) => {
      const readDomains = new Set<DomainId>();
      for (const ch of chapters) {
        if (state.chapters[ch.id]?.lessonRead) {
          readDomains.add(ch.domainId);
        }
      }
      return readDomains.size >= 3;
    },
  },
  {
    id: 'milestone-ambassador',
    title: 'Ambassadeur du Respect',
    description: 'Valider 5 chapitres complets sur la plateforme.',
    icon: 'shield',
    accentColor: '#DB327E',
    isUnlocked: (state, chapters) =>
      chapters.filter((c) => state.chapters[c.id]?.badgeUnlocked).length >= 5,
  },
  ...DOMAINS.map(
    (domain): MilestoneBadge => ({
      id: `milestone-domain-${domain.id}`,
      title: `Maître ${domain.shortTitle}`,
      description: `Débloquer tous les badges du domaine ${domain.title}.`,
      icon: 'spark',
      accentColor: domain.theme.primary,
      isUnlocked: (state, chapters) => {
        const domainCh = chapters.filter((c) => c.domainId === domain.id);
        return (
          domainCh.length > 0 &&
          domainCh.every((c) => state.chapters[c.id]?.badgeUnlocked)
        );
      },
    }),
  ),
];
