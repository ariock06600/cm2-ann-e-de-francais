import type { ChapterDefinition } from '../types/curriculum';
import { CONJUGAISON_PRESENT_FUTUR } from './conjugaison_present_futur';
import { CONJUGAISON_PASSE_1 } from './conjugaison_passe_1';
import { CONJUGAISON_PASSE_2 } from './conjugaison_passe_2';

export const CONJUGAISON_CHAPTERS: ChapterDefinition[] = [
  ...CONJUGAISON_PRESENT_FUTUR,
  ...CONJUGAISON_PASSE_1,
  ...CONJUGAISON_PASSE_2,
];
