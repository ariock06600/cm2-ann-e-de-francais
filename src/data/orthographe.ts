import type { ChapterDefinition } from '../types/curriculum';
import { ORTHOGRAPHE_LEXICALE } from './orthographe_lexicale';
import { ORTHOGRAPHE_NOMS_VERBES } from './orthographe_noms_verbes';
import { ORTHOGRAPHE_ADJECTIFS } from './orthographe_adjectifs';
import { ORTHOGRAPHE_HOMOPHONES } from './orthographe_homophones';

export const ORTHOGRAPHE_CHAPTERS: ChapterDefinition[] = [
  ...ORTHOGRAPHE_LEXICALE,
  ...ORTHOGRAPHE_NOMS_VERBES,
  ...ORTHOGRAPHE_ADJECTIFS,
  ...ORTHOGRAPHE_HOMOPHONES,
];
