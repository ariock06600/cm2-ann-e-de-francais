import type { ChapterDefinition } from '../types/curriculum';
import { LEXIQUE_PART1 } from './lexique_part1';
import { LEXIQUE_PART2 } from './lexique_part2';
import { LEXIQUE_PART3 } from './lexique_part3';

export const LEXIQUE_CHAPTERS: ChapterDefinition[] = [
  ...LEXIQUE_PART1,
  ...LEXIQUE_PART2,
  ...LEXIQUE_PART3,
];
