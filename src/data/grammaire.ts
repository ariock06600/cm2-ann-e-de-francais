import type { ChapterDefinition } from '../types/curriculum';
import { GRAMMAIRE_REVISIONS } from './grammaire_revisions';
import { GRAMMAIRE_CLASSES } from './grammaire_classes';
import { GRAMMAIRE_FONCTIONS_1 } from './grammaire_fonctions_1';
import { GRAMMAIRE_FONCTIONS_2 } from './grammaire_fonctions_2';

export const GRAMMAIRE_CHAPTERS: ChapterDefinition[] = [
  ...GRAMMAIRE_REVISIONS,
  ...GRAMMAIRE_CLASSES,
  ...GRAMMAIRE_FONCTIONS_1,
  ...GRAMMAIRE_FONCTIONS_2,
];
