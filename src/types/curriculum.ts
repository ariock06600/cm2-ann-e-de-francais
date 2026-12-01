export type DomainId =
  | 'grammaire'
  | 'conjugaison'
  | 'orthographe'
  | 'lexique'
  | 'lecture';

export interface DomainTheme {
  primary: string;
  primaryDark: string;
  softBg: string;
  softBorder: string;
  textAccent: string;
  ring: string;
}

export interface DomainDefinition {
  id: DomainId;
  title: string;
  shortTitle: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  theme: DomainTheme;
  bubbleTailSide: 'left' | 'right';
}

export interface LessonCallout {
  kind: 'retenir' | 'astuce' | 'attention';
  title: string;
  content: string;
}

export interface SentenceTokenVisual {
  text: string;
  role?: string;
  color?: 'green' | 'teal' | 'amber' | 'magenta' | 'coral' | 'slate';
}

export type LessonVisual =
  | {
      type: 'sentence_blocks';
      title: string;
      caption?: string;
      rows: {
        label?: string;
        tokens: SentenceTokenVisual[];
      }[];
    }
  | {
      type: 'table';
      title: string;
      caption?: string;
      headers: string[];
      rows: string[][];
    }
  | {
      type: 'word_tree';
      title: string;
      root: string;
      rootLabel: string;
      branches: {
        word: string;
        detail: string;
      }[];
    }
  | {
      type: 'comparison';
      title: string;
      columns: {
        heading: string;
        subtitle: string;
        examples: string[];
        accent: 'green' | 'teal' | 'amber' | 'magenta' | 'coral';
      }[];
    }
  | {
      type: 'steps';
      title: string;
      steps: {
        stepNumber: string;
        heading: string;
        detail: string;
        example: string;
      }[];
    };

export interface LessonSection {
  heading: string;
  explanation: string;
  bullets?: string[];
  examples?: {
    sentence: string;
    highlight?: string;
    note?: string;
  }[];
}

export interface LessonContent {
  introSituation: {
    contextLabel: string;
    text: string;
    observation: string;
  };
  sections: LessonSection[];
  visual: LessonVisual;
  callouts: LessonCallout[];
}

export type ExerciseDifficulty = 1 | 2 | 3;

export interface BaseExercise {
  id: string;
  title: string;
  instruction: string;
  difficulty: ExerciseDifficulty;
  passage?: {
    title: string;
    text: string;
    authorNote?: string;
  };
}

export interface QcmQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface QcmExerciseData extends BaseExercise {
  type: 'qcm';
  questions: QcmQuestion[];
}

export interface VraiFauxItem {
  id: string;
  statement: string;
  isTrue: boolean;
  explanation: string;
}

export interface VraiFauxExerciseData extends BaseExercise {
  type: 'vrai_faux';
  items: VraiFauxItem[];
}

export interface TexteTrousItem {
  id: string;
  before: string;
  after: string;
  hint?: string;
  choices?: string[];
  acceptedAnswers: string[];
  explanation: string;
}

export interface TexteTrousExerciseData extends BaseExercise {
  type: 'texte_trous';
  mode: 'input' | 'choices';
  items: TexteTrousItem[];
}

export interface IdentificationSentence {
  id: string;
  prompt: string;
  tokens: string[];
  targetIndices: number[];
  explanation: string;
}

export interface IdentificationExerciseData extends BaseExercise {
  type: 'identification';
  sentences: IdentificationSentence[];
}

export interface AssociationPair {
  id: string;
  left: string;
  right: string;
  explanation: string;
}

export interface AssociationExerciseData extends BaseExercise {
  type: 'association';
  leftHeader: string;
  rightHeader: string;
  pairs: AssociationPair[];
}

export interface ClassementCategory {
  id: string;
  label: string;
}

export interface ClassementItem {
  id: string;
  text: string;
  categoryId: string;
  explanation: string;
}

export interface ClassementExerciseData extends BaseExercise {
  type: 'classement';
  categories: ClassementCategory[];
  items: ClassementItem[];
}

export interface OrdreItem {
  id: string;
  prompt: string;
  correctOrder: string[];
  explanation: string;
}

export interface OrdreExerciseData extends BaseExercise {
  type: 'ordre';
  items: OrdreItem[];
}

export interface CorrectionItem {
  id: string;
  sentenceBefore: string;
  wrongOrBaseSegment: string;
  sentenceAfter: string;
  hint: string;
  acceptedAnswers: string[];
  explanation: string;
}

export interface CorrectionExerciseData extends BaseExercise {
  type: 'correction';
  items: CorrectionItem[];
}

export interface EcritureChoiceStep {
  id: string;
  prompt: string;
  options: {
    label: string;
    isAppropriate: boolean;
    feedback: string;
  }[];
}

export interface EcritureRuleCheck {
  id: string;
  label: string;
  type: 'min_words' | 'contains_any' | 'punctuation' | 'capital_start' | 'dialogue_dash';
  value?: number | string[];
  hint: string;
}

export interface EcritureGuideeExerciseData extends BaseExercise {
  type: 'ecriture_guidee';
  scenario: string;
  choiceSteps: EcritureChoiceStep[];
  writingPrompt: string;
  starterChips: string[];
  checks: EcritureRuleCheck[];
  modelExample: string;
}

export type ExerciseData =
  | QcmExerciseData
  | VraiFauxExerciseData
  | TexteTrousExerciseData
  | IdentificationExerciseData
  | AssociationExerciseData
  | ClassementExerciseData
  | OrdreExerciseData
  | CorrectionExerciseData
  | EcritureGuideeExerciseData;

export interface BadgeInfo {
  id: string;
  title: string;
  subtitle: string;
  icon:
    | 'shield'
    | 'compass'
    | 'feather'
    | 'spark'
    | 'book'
    | 'heart'
    | 'clock'
    | 'star'
    | 'leaf'
    | 'bridge';
}

export interface ChapterDefinition {
  id: string;
  domainId: DomainId;
  numberLabel: string;
  sectionTitle: string;
  title: string;
  shortDescription: string;
  badge: BadgeInfo;
  lesson: LessonContent;
  exercises: [
    ExerciseData,
    ExerciseData,
    ExerciseData,
    ExerciseData,
    ExerciseData,
  ];
}

export interface ExerciseProgress {
  completed: boolean;
  bestScore: number;
  maxScore: number;
  attempts: number;
  lastPlayedAt: string;
}

export interface ChapterProgress {
  lessonRead: boolean;
  exercises: Record<string, ExerciseProgress>;
  badgeUnlocked: boolean;
  unlockedAt?: string;
}

export interface StudentProgressState {
  version: number;
  xp: number;
  totalAttempts: number;
  lastVisitedChapterId: string | null;
  chapters: Record<string, ChapterProgress>;
}

export interface MilestoneBadge {
  id: string;
  title: string;
  description: string;
  icon: BadgeInfo['icon'];
  accentColor: string;
  isUnlocked: (state: StudentProgressState, chapters: ChapterDefinition[]) => boolean;
}
