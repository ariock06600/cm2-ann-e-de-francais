import type { DomainDefinition } from '../types/curriculum';
import domainGrammaireImg from '../assets/images/domain_grammaire_1796100932387.jpg';
import domainConjugaisonImg from '../assets/images/domain_conjugaison_1796100933873.jpg';
import domainOrthographeImg from '../assets/images/domain_orthographe_1796100934243.jpg';
import domainLexiqueImg from '../assets/images/domain_lexique_1796100935896.jpg';
import domainLectureImg from '../assets/images/domain_lecture_1796100936072.jpg';

export const DOMAINS: DomainDefinition[] = [
  {
    id: 'grammaire',
    title: 'Grammaire',
    shortTitle: 'Grammaire',
    subtitle: 'Classes grammaticales, fonctions et structure de la phrase',
    description:
      'Repère le groupe nominal, le sujet, les compléments d’objet et circonstanciels pour bâtir des phrases claires et précises.',
    image: domainGrammaireImg,
    imageAlt:
      'Deux élèves de CM2 assemblant ensemble des blocs de construction de phrases sur un bureau lumineux',
    bubbleTailSide: 'left',
    theme: {
      primary: '#65B32E',
      primaryDark: '#4B8B1E',
      softBg: '#F2F9EC',
      softBorder: '#CFE7BC',
      textAccent: '#3D7316',
      ring: 'rgba(101, 179, 46, 0.25)',
    },
  },
  {
    id: 'conjugaison',
    title: 'Conjugaison',
    shortTitle: 'Conjugaison',
    subtitle: 'Présent, futur, imparfait, passé composé, passé simple et plus-que-parfait',
    description:
      'Maîtrise tous les temps du programme de CM2 et les terminaisons des verbes pour raconter des histoires d’hier, d’aujourd’hui et de demain.',
    image: domainConjugaisonImg,
    imageAlt:
      'Trois amis de CM2 avançant ensemble sur un chemin du temps entre passé, présent et futur',
    bubbleTailSide: 'right',
    theme: {
      primary: '#17A2A8',
      primaryDark: '#0F7B80',
      softBg: '#ECF8F8',
      softBorder: '#B7E2E4',
      textAccent: '#0D6B70',
      ring: 'rgba(23, 162, 168, 0.25)',
    },
  },
  {
    id: 'orthographe',
    title: 'Orthographe',
    shortTitle: 'Orthographe',
    subtitle: 'Orthographe lexicale, accords dans la phrase et homophones',
    description:
      'Déjoue les pièges des lettres muettes, des accords sujet-verbe, des adjectifs, de -é / -er et des homophones grammaticaux.',
    image: domainOrthographeImg,
    imageAlt:
      'Un élève observant attentivement son cahier avec une loupe et un stylo plume entouré d’étoiles',
    bubbleTailSide: 'right',
    theme: {
      primary: '#E59400',
      primaryDark: '#B87400',
      softBg: '#FEF8E8',
      softBorder: '#F6DC9D',
      textAccent: '#9A6000',
      ring: 'rgba(229, 148, 0, 0.25)',
    },
  },
  {
    id: 'lexique',
    title: 'Lexique',
    shortTitle: 'Lexique',
    subtitle: 'Synonymes, dérivation, dictionnaire, arbres-outils et champs lexicaux',
    description:
      'Enrichis ton vocabulaire grâce aux synonymes, familles de mots, dictionnaire, polysémie, étymologie et arbres-outils de rédaction.',
    image: domainLexiqueImg,
    imageAlt:
      'Deux camarades arrosant ensemble un arbre aux mots qui pousse depuis un dictionnaire ouvert',
    bubbleTailSide: 'left',
    theme: {
      primary: '#DB327E',
      primaryDark: '#B22163',
      softBg: '#FDF0F6',
      softBorder: '#F3C1D8',
      textAccent: '#9E1B56',
      ring: 'rgba(219, 50, 126, 0.25)',
    },
  },
  {
    id: 'lecture',
    title: 'Lecture & Expression',
    shortTitle: 'Lecture',
    subtitle: 'Compréhension de récits, dialogues et rédaction bienveillante',
    description:
      'Comprends les émotions et l’implicite dans des récits de vie de classe, et apprends à rédiger des dialogues et messages respectueux.',
    image: domainLectureImg,
    imageAlt:
      'Trois élèves assis sur des coussins dans une bibliothèque scolaire lisant un livre ensemble en souriant',
    bubbleTailSide: 'left',
    theme: {
      primary: '#E85D2C',
      primaryDark: '#C2461B',
      softBg: '#FEF2ED',
      softBorder: '#F7C9B8',
      textAccent: '#A63A14',
      ring: 'rgba(232, 93, 44, 0.25)',
    },
  },
];

export function getDomainById(id: string): DomainDefinition | undefined {
  return DOMAINS.find((d) => d.id === id);
}
```[cite: 17, 18]

### Étapes rapides
* Remplace le contenu de `src/data/domains.ts` sur GitHub par ce code et valide sur `main`[cite: 13, 18].
* Attends la coche verte dans l'onglet **Actions**, puis fais **Ctrl + Shift + R** sur le site Plume CM2[cite: 13, 16].

Est-ce que les 5 images des domaines s'affichent bien après ça, ou y a-t-il d'autres images ailleurs sur le site qui manquent encore ?
