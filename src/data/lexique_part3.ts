import type { ChapterDefinition } from '../types/curriculum';

export const LEXIQUE_PART3: ChapterDefinition[] = [
  {
    id: 'lex-60',
    domainId: 'lexique',
    numberLabel: '60',
    sectionTitle: 'L’homonymie',
    title: 'Les homonymes lexicaux',
    shortDescription:
      'Reconnaître et orthographier sans erreur les homonymes lexicaux (cour/cours/court, voix/voie, pair/paire/père, saut/seau/sot, verre/vert/vers).',
    badge: {
      id: 'badge-lex-60',
      title: 'As des Homonymes',
      subtitle: 'Homonymes lexicaux maîtrisés',
      icon: 'spark',
    },
    lesson: {
      introSituation: {
        contextLabel: 'Même prononciation, mots différents !',
        text: '« Dans la cour, Paul court vers ses amis après le cours de sport. Sa voix douce nous met sur la bonne voie ! »',
        observation:
          'Des homonymes sont des mots différents qui se prononcent pareil (homophones), et parfois s’écrivent pareil (homographes, comme « un avocat » le fruit et le métier).',
      },
      sections: [
        {
          heading: '1. Homonymes les plus utiles à l’école',
          explanation: 'Regarde le contexte et la classe grammaticale pour choisir la bonne orthographe :',
          bullets: [
            'la cour (de récréation) · le cours (la leçon, un cours d’eau) · court (adjectif ou verbe courir).',
            'la voix (qui parle, qui chante) · la voie (le chemin) · il voit (verbe voir).',
            'le compte (calcul, compte rendu) · le conte (histoire merveilleuse) · le comte (seigneur).',
            'vers (préposition : direction) · vert (couleur) · un verre (à boire) · un ver (de terre).',
          ],
        },
        {
          heading: '2. Comment ne plus confondre deux homonymes ?',
          explanation:
            'Utilise le sens de la phrase, la classe grammaticale (nom, verbe, adjectif, préposition) et la famille de mots (voix → vocal ; cour → courette ; court → courir).',
        },
      ],
      visual: {
        type: 'table',
        title: 'Les grands groupes d’homonymes en CM2',
        headers: ['Son', 'Homonymes & sens', 'Exemple'],
        rows: [
          ['[kuʁ]', 'cour (récréation) · cours (leçon) · court (verbe/adj.)', 'Il court dans la cour après le cours.'],
          ['[vwa]', 'voix (parler) · voie (chemin) · voit (voir)', 'Elle voit que sa voix rassure.'],
          ['[kɔ̃t]', 'conte (histoire) · compte (calcul) · comte (noble)', 'Je compte lire un conte.'],
          ['[vɛʁ]', 'vers (direction) · vert (couleur) · verre (boire)', 'Il avance vers le banc vert.'],
        ],
      },
      callouts: [
        { kind: 'retenir', title: 'À retenir', content: '« La cour de récréation » ne prend JAMAIS de -s ni de -t au singulier !' },
        { kind: 'astuce', title: 'Homonyme vs Polysémie', content: 'Un mot polysémique a UN seul article dans le dictionnaire (sens proches) ; deux homonymes ont DEUX articles séparés (mots d’origines différentes) !' },
      ],
    },
    exercises: [
      {
        id: 'lex-60-ex-1',
        type: 'texte_trous',
        title: 'Choisir entre cour, cours et court',
        instruction: 'Complète chaque phrase avec le bon homonyme.',
        difficulty: 1,
        mode: 'choices',
        items: [
          { id: 't1', before: 'Dans la ', after: ' de l’école, tous les enfants jouent ensemble.', choices: ['cour', 'cours', 'court'], acceptedAnswers: ['cour'], explanation: 'La cour de récréation (sans s ni t).' },
          { id: 't2', before: 'Léo ', after: ' prévenir le surveillant.', choices: ['cour', 'cours', 'court'], acceptedAnswers: ['court'], explanation: 'Verbe courir (3e pers. sing.) : il court.' },
          { id: 't3', before: 'Pendant le ', after: ' de français, nous rédigeons la charte.', choices: ['cour', 'cours', 'court'], acceptedAnswers: ['cours'], explanation: 'Le cours (la leçon) prend toujours un -s.' },
          { id: 't4', before: 'Nous avons écrit un ', after: ' message d’amitié.', choices: ['cour', 'cours', 'court'], acceptedAnswers: ['court'], explanation: 'Adjectif (féminin : courte) → court.' },
        ],
      },
      {
        id: 'lex-60-ex-2',
        type: 'texte_trous',
        title: 'Choisir entre voix/voie/voit et vers/vert/verre',
        instruction: 'Observe bien le sens de chaque phrase.',
        difficulty: 1,
        mode: 'choices',
        items: [
          { id: 't1', before: 'La médiatrice parle d’une ', after: ' douce et posée.', choices: ['voix', 'voie', 'voit'], acceptedAnswers: ['voix'], explanation: 'La voix (pour parler) → -x.' },
          { id: 't2', before: 'Maya marche ', after: ' le banc pour saluer Paul.', choices: ['vers', 'vert', 'verre'], acceptedAnswers: ['vers'], explanation: 'Préposition de direction → vers.' },
          { id: 't3', before: 'Cette classe est sur la bonne ', after: ' pour mieux vivre ensemble.', choices: ['voix', 'voie', 'voit'], acceptedAnswers: ['voie'], explanation: 'La voie (le chemin) → -e.' },
          { id: 't4', before: 'Il lui apporte un ', after: ' d’eau après sa chute.', choices: ['vers', 'vert', 'verre'], acceptedAnswers: ['verre'], explanation: 'Le récipient pour boire → verre.' },
        ],
      },
      {
        id: 'lex-60-ex-3',
        type: 'association',
        title: 'Relier chaque homonyme à sa définition',
        instruction: 'Associe chaque mot à son sens exact.',
        difficulty: 2,
        leftHeader: 'Homonyme',
        rightHeader: 'Sens',
        pairs: [
          { id: 'p1', left: 'un conte', right: 'un récit merveilleux', explanation: 'Raconter un conte.' },
          { id: 'p2', left: 'un compte', right: 'un calcul ou un compte rendu', explanation: 'Compter.' },
          { id: 'p3', left: 'un saut', right: 'l’action de sauter', explanation: 'Famille : sauter.' },
          { id: 'p4', left: 'un seau', right: 'un récipient avec une anse', explanation: 'Seau d’eau.' },
        ],
      },
      {
        id: 'lex-60-ex-4',
        type: 'correction',
        title: 'Corriger les homonymes confondus',
        instruction: 'Remplace l’homonyme fautif par le mot qui convient au sens.',
        difficulty: 2,
        items: [
          { id: 'cr1', sentenceBefore: 'À la récréation, les enfants jouent dans la ', wrongOrBaseSegment: 'cours', sentenceAfter: '.', hint: 'Lieu de l’école (sans -s).', acceptedAnswers: ['cour'], explanation: 'La cour de récréation.' },
          { id: 'cr2', sentenceBefore: 'Elle ', wrongOrBaseSegment: 'conte', sentenceAfter: ' sur ses amis pour l’aider.', hint: 'Verbe compter (avoir confiance).', acceptedAnswers: ['compte'], explanation: 'Elle compte sur ses amis.' },
          { id: 'cr3', sentenceBefore: 'Il élève la ', wrongOrBaseSegment: 'voie', sentenceAfter: ' pour dire stop aux moqueries.', hint: 'Ce qui sort de la bouche.', acceptedAnswers: ['voix'], explanation: 'Élever la voix.' },
        ],
      },
      {
        id: 'lex-60-ex-5',
        type: 'qcm',
        title: 'Défi : choisir le bon trio d’homonymes !',
        instruction: 'Sélectionne la seule phrase parfaitement orthographiée.',
        difficulty: 3,
        questions: [
          { id: 'q1', prompt: 'Quelle phrase est sans faute ?', options: ['Il avance vert le banc dans la cours.', 'Il avance vers le banc vert dans la cour.', 'Il avance verre le banc vert dans la cour.'], correctIndex: 1, explanation: 'vers (préposition) · vert (couleur) · cour (récréation).' },
          { id: 'q2', prompt: 'Quelle phrase est sans faute ?', options: ['Ma mère a vu la mer ce matin.', 'Ma mer a vu la mère ce matin.', 'Ma maire a vu la mère ce matin.'], correctIndex: 0, explanation: 'mère (maman) · mer (océan).' },
          { id: 'q3', prompt: 'Quelle phrase est sans faute ?', options: ['Je mets mes livres sur la table en mai.', 'Je mai mes livres sur la table en mets.', 'Je mes mets livres sur la table en mai.'], correctIndex: 0, explanation: 'mets (verbe mettre) · mes (déterminant) · mai (mois).' },
        ],
      },
    ],
  },
  {
    id: 'lex-61',
    domainId: 'lexique',
    numberLabel: '61',
    sectionTitle: 'L’homonymie',
    title: 'Construction de deux arbres-outils — Rédaction d’un texte descriptif',
    shortDescription:
      'Construire deux arbres-outils (lieu accueillant + perceptions sensorielles) pour rédiger un texte descriptif précis en évitant les confusions d’homonymes.',
    badge: {
      id: 'badge-lex-61',
      title: 'Peintre des Lieux',
      subtitle: 'Arbres-outils descriptifs maîtrisés',
      icon: 'feather',
    },
    lesson: {
      introSituation: {
        contextLabel: 'Atelier deux arbres-outils · Décrire un lieu de l’école',
        text: '« Au fond de la cour ensoleillée, près du mur couvert d’affiches colorées, se trouve le banc de l’amitié où résonnent des voix joyeuses. »',
        observation:
          'Pour faire « voir » un lieu au lecteur, on combine deux arbres-outils : 1) les éléments du décor et leur place, 2) les couleurs, bruits et atmosphère !',
      },
      sections: [
        {
          heading: '1. Organiser sa description dans l’espace',
          explanation:
            'Guide le regard du lecteur avec des indicateurs de lieu (au premier plan, au milieu, à gauche, au fond) et des verbes variés (s’étendre, se dresser, illuminer, résonner — évite de répéter « il y a » !).',
        },
        {
          heading: '2. Faire appel aux sens (vue, ouïe) et vérifier ses homonymes',
          explanation:
            'Précise les couleurs (vert, doré, lumineux), les sons (voix, rires, murmures) et veille aux homonymes fréquents dans une description (cour/cours, vert/vers, mur/mûr).',
        },
      ],
      visual: {
        type: 'word_tree',
        title: 'Arbres-outils : décrire un lieu accueillant',
        root: 'Texte descriptif',
        rootLabel: 'Décrire avec précision',
        branches: [
          { word: 'Arbre 1 · Repères', detail: 'au premier plan, sous le préau, au centre, le long du mur' },
          { word: 'Arbre 1 · Verbes', detail: 'se dresser, s’étendre, briller, résonner, abriter' },
          { word: 'Arbre 2 · Couleurs/Vue', detail: 'lumineux, coloré, verdoyant, spacieux, accueillant' },
          { word: 'Arbre 2 · Sons/Ambiance', detail: 'voix douces, rires joyeux, calme, chaleureux' },
        ],
      },
      callouts: [
        { kind: 'retenir', title: 'À retenir', content: 'Un bon texte descriptif évite de répéter « il y a » en utilisant des verbes précis (se dresse, brille, s’étend, résonne) et des adjectifs bien accordés !' },
        { kind: 'astuce', title: 'Relecture homonymes', content: 'Dans la description d’une école, vérifie toujours : « la cour » (sans s), « des voix » (-x), « un mur » (sans accent circonflexe) !' },
      ],
    },
    exercises: [
      {
        id: 'lex-61-ex-1',
        type: 'classement',
        title: 'Classer les mots dans les deux arbres descriptifs',
        instruction: 'Range chaque élément dans l’arbre 1 (Espace & position) ou l’arbre 2 (Sens & atmosphère).',
        difficulty: 1,
        categories: [
          { id: 'espace', label: 'Arbre 1 : Espace & position' },
          { id: 'sens', label: 'Arbre 2 : Couleurs, sons & ambiance' },
        ],
        items: [
          { id: 'c1', text: 'au premier plan', categoryId: 'espace', explanation: 'Repère spatial.' },
          { id: 'c2', text: 'ensoleillé', categoryId: 'sens', explanation: 'Perception visuelle.' },
          { id: 'c3', text: 'chaleureux', categoryId: 'sens', explanation: 'Atmosphère ressentie.' },
          { id: 'c4', text: 'le long du mur', categoryId: 'espace', explanation: 'Position dans l’espace.' },
          { id: 'c5', text: 'des voix joyeuses', categoryId: 'sens', explanation: 'Perception auditive.' },
          { id: 'c6', text: 'sous le préau', categoryId: 'espace', explanation: 'Repère de lieu.' },
        ],
      },
      {
        id: 'lex-61-ex-2',
        type: 'qcm',
        title: 'Remplacer le verbe trop vague « il y a »',
        instruction: 'Choisis le verbe descriptif le plus riche pour chaque phrase.',
        difficulty: 1,
        questions: [
          { id: 'q1', prompt: '« Au milieu de la cour, [il y a] un grand tilleul. »', options: ['se dresse', 'mange', 'parle'], correctIndex: 0, explanation: '« se dresse » donne une image vivante de l’arbre.' },
          { id: 'q2', prompt: '« Dans la cour, [il y a] les rires des amis. »', options: ['résonnent', 'dorment', 'tracent'], correctIndex: 0, explanation: '« résonnent » évoque le son.' },
          { id: 'q3', prompt: '« Sur le mur, [il y a] nos affiches multicolores. »', options: ['s’étalent', 'couraient', 'écoutent'], correctIndex: 0, explanation: '« s’étalent » montre la place occupée sur le mur.' },
        ],
      },
      {
        id: 'lex-61-ex-3',
        type: 'texte_trous',
        title: 'Vérifier les homonymes dans une description',
        instruction: 'Choisis l’homonyme exact dans cette description de l’école.',
        difficulty: 2,
        mode: 'choices',
        items: [
          { id: 't1', before: 'Au centre de la ', after: ', un grand banc vert accueille les enfants.', choices: ['cour', 'cours', 'court'], acceptedAnswers: ['cour'], explanation: 'La cour de l’école.' },
          { id: 't2', before: 'Le ', after: ' de la bibliothèque est décoré de dessins.', choices: ['mur', 'mûr'], acceptedAnswers: ['mur'], explanation: '« mur » (paroi) ≠ « mûr » (fruit prêt à manger).' },
          { id: 't3', before: 'On entend les ', after: ' calmes des élèves qui lisent.', choices: ['voix', 'voies'], acceptedAnswers: ['voix'], explanation: 'Les voix (sons).' },
        ],
      },
      {
        id: 'lex-61-ex-4',
        type: 'association',
        title: 'Associer chaque adjectif descriptif à un élément de l’école',
        instruction: 'Relie chaque nom à l’adjectif qui le décrit le mieux.',
        difficulty: 2,
        leftHeader: 'Élément décrit',
        rightHeader: 'Adjectif précis',
        pairs: [
          { id: 'p1', left: 'une cour', right: 'spacieuse et ensoleillée', explanation: 'Décrit la taille et la lumière.' },
          { id: 'p2', left: 'une bibliothèque', right: 'calme et lumineuse', explanation: 'Décrit l’ambiance.' },
          { id: 'p3', left: 'des affiches', right: 'colorées et lisibles', explanation: 'Décrit l’aspect visuel.' },
          { id: 'p4', left: 'un accueil', right: 'chaleureux et sincère', explanation: 'Décrit la qualité humaine.' },
        ],
      },
      {
        id: 'lex-61-ex-5',
        type: 'ecriture_guidee',
        title: 'Atelier d’écriture : décrire le coin le plus accueillant de l’école',
        instruction: 'Rédige 2 à 3 phrases décrivant un lieu agréable de ton école (la cour, le banc de l’amitié ou la bibliothèque).',
        difficulty: 3,
        scenario: 'Un nouvel élève va arriver lundi. Tu lui décris l’endroit le plus accueillant de l’école pour qu’il se sente vite chez lui.',
        choiceSteps: [
          {
            id: 'st1',
            prompt: 'Étape 1 : Comment éviter de répéter « il y a » ?',
            options: [
              { label: 'En utilisant des verbes précis (se dresse, brille, résonne) et des repères de lieu.', isAppropriate: true, feedback: 'Parfait ! Ta description sera vivante et imagée.' },
              { label: 'En commençant toutes les phrases par « Il y a… ».', isAppropriate: false, feedback: 'Varier les verbes rend le texte beaucoup plus agréable à lire.' },
            ],
          },
          {
            id: 'st2',
            prompt: 'Étape 2 : Quel temps est le plus adapté à une description actuelle ?',
            options: [
              { label: 'Le présent de l’indicatif.', isAppropriate: true, feedback: 'Exact ! Pour décrire l’école aujourd’hui, le présent est idéal.' },
              { label: 'Le plus-que-parfait.', isAppropriate: false, feedback: 'Pour une description présente, utilise le présent.' },
            ],
          },
        ],
        writingPrompt: 'Décris ce lieu accueillant en utilisant au moins un mot des arbres-outils (cour, lumineux, chaleureux, accueillant, coloré, calme, voix, préau, se dresse) :',
        starterChips: [
          'Au fond de la cour ensoleillée,',
          'se dresse le banc vert de l’amitié.',
          'Des affiches colorées décorent le mur',
          'et des voix joyeuses résonnent sous le préau.',
        ],
        checks: [
          { id: 'c1', label: 'Commencer par une majuscule', type: 'capital_start', hint: 'Pense à la majuscule.' },
          { id: 'c2', label: 'Terminer par un point', type: 'punctuation', hint: 'Ajoute un point final.' },
          { id: 'c3', label: 'Écrire au moins 12 mots', type: 'min_words', value: 12, hint: 'Développe ta description (12 mots minimum).' },
          { id: 'c4', label: 'Employer un mot des arbres-outils descriptifs', type: 'contains_any', value: ['cour', 'lumineu', 'chaleureu', 'accueillant', 'coloré', 'calme', 'voix', 'préau', 'ensoleill', 'dresse', 'résonn'], hint: 'Intègre un mot comme « cour », « lumineux », « coloré » ou « voix ».' },
        ],
        modelExample: 'Au fond de la cour ensoleillée, le banc de l’amitié accueille tous les élèves. Sur le mur brillent des affiches colorées, et des voix joyeuses résonnent sous le préau.',
      },
    ],
  },
  {
    id: 'lex-62',
    domainId: 'lexique',
    numberLabel: '62',
    sectionTitle: 'Le champ lexical',
    title: 'Le champ lexical',
    shortDescription:
      'Identifier et constituer un champ lexical (ensemble de noms, verbes et adjectifs qui évoquent un même thème, comme l’amitié, les émotions ou le respect).',
    badge: {
      id: 'badge-lex-62',
      title: 'Tisseur de Champs Lexicaux',
      subtitle: 'Le champ lexical maîtrisé',
      icon: 'leaf',
    },
    lesson: {
      introSituation: {
        contextLabel: 'Même thème, racines différentes !',
        text: '« Entraide, sourire, écouter, solidaire, camarade, confiant, partager : ces mots n’ont pas le même radical, mais ils évoquent tous le thème de l’amitié ! »',
        observation:
          'Un champ lexical regroupe TOUS les mots (noms, verbes, adjectifs) qui se rapportent à une même idée ou un même thème.',
      },
      sections: [
        {
          heading: '1. Ne pas confondre champ lexical et famille de mots !',
          explanation: 'C’est une distinction clé de CM2 :',
          bullets: [
            'Famille de mots = même RADICAL (ami, amitié, amical).',
            'Champ lexical = même THÈME, même avec des radicaux différents (ami, partager, sourire, confiant, solidaire, écouter).',
          ],
        },
        {
          heading: '2. À quoi sert un champ lexical ?',
          explanation:
            'En lecture, repérer un champ lexical aide à comprendre l’émotion ou le sujet caché d’un texte. En rédaction, il permet d’enrichir son vocabulaire !',
        },
      ],
      visual: {
        type: 'comparison',
        title: 'Deux champs lexicaux du vivre-ensemble',
        columns: [
          { heading: 'Champ lexical de l’entraide', subtitle: 'Noms · Verbes · Adjectifs', examples: ['soutien, équipe, main tendue', 'aider, rassurer, coopérer', 'solidaire, bienveillant, uni'], accent: 'green' },
          { heading: 'Champ lexical des émotions', subtitle: 'Noms · Verbes · Adjectifs', examples: ['joie, inquiétude, soulagement', 'frissonner, sourire, s’apaiser', 'triste, confiant, serein'], accent: 'magenta' },
        ],
      },
      callouts: [
        { kind: 'retenir', title: 'À retenir', content: 'Un champ lexical mélange librement noms, verbes et adjectifs autour d’un même thème !' },
        { kind: 'astuce', title: 'Détecter l’émotion d’un texte', content: 'Si un texte contient « pâle, trembler, gorge serrée, fuir », le champ lexical de la PEUR te montre l’émotion du personnage même si le mot « peur » n’est pas écrit !' },
      ],
    },
    exercises: [
      {
        id: 'lex-62-ex-1',
        type: 'classement',
        title: 'Trier deux champs lexicaux',
        instruction: 'Range chaque mot dans le bon champ lexical.',
        difficulty: 1,
        categories: [
          { id: 'amitie', label: 'Champ lexical de l’amitié' },
          { id: 'ecole', label: 'Champ lexical de la classe' },
        ],
        items: [
          { id: 'c1', text: 'partager', categoryId: 'amitie', explanation: 'Évoque l’amitié.' },
          { id: 'c2', text: 'tableau', categoryId: 'ecole', explanation: 'Objet de la classe.' },
          { id: 'c3', text: 'complice', categoryId: 'amitie', explanation: 'Qualifie des amis.' },
          { id: 'c4', text: 'cahier', categoryId: 'ecole', explanation: 'Matériel scolaire.' },
          { id: 'c5', text: 'réconforter', categoryId: 'amitie', explanation: 'Geste d’amitié.' },
          { id: 'c6', text: 'leçon', categoryId: 'ecole', explanation: 'Lié à la classe.' },
        ],
      },
      {
        id: 'lex-62-ex-2',
        type: 'qcm',
        title: 'Identifier le thème d’un champ lexical',
        instruction: 'Quel thème rassemble chaque liste de mots ?',
        difficulty: 1,
        questions: [
          { id: 'q1', prompt: '« chagrin, larmes, isolé, soupirer, abattu »', options: ['La joie', 'La tristesse', 'Le sport'], correctIndex: 1, explanation: 'Tous ces mots évoquent la tristesse.' },
          { id: 'q2', prompt: '« oser, braver, téméraire, affronter, audace »', options: ['Le courage', 'La musique', 'La météo'], correctIndex: 0, explanation: 'Champ lexical du courage.' },
          { id: 'q3', prompt: '« écouter, dialoguer, médiation, accord, s’excuser »', options: ['La réconciliation / le dialogue', 'La cuisine', 'Le voyage'], correctIndex: 0, explanation: 'Champ lexical du dialogue et de la réconciliation.' },
        ],
      },
      {
        id: 'lex-62-ex-3',
        type: 'identification',
        title: 'Repérer les mots d’un champ lexical dans une phrase',
        instruction: 'Clique sur les mots qui appartiennent au champ lexical demandé.',
        difficulty: 2,
        sentences: [
          { id: 's1', prompt: 'Clique sur les 3 mots du champ lexical du RESPECT :', tokens: ['La', 'politesse,', 'l’écoute', 'et', 'la', 'tolérance', 'unissent', 'la', 'cour.'], targetIndices: [1, 2, 5], explanation: '« politesse », « écoute » et « tolérance » évoquent le respect.' },
          { id: 's2', prompt: 'Clique sur les 2 mots du champ lexical de la PEUR :', tokens: ['Paul', 'tremble', 'et', 'reste', 'inquiet', 'devant', 'le', 'portail.'], targetIndices: [1, 4], explanation: '« tremble » (verbe) et « inquiet » (adjectif) expriment la peur.' },
          { id: 's3', prompt: 'Clique sur les 3 mots du champ lexical de la JOIE :', tokens: ['Un', 'sourire', 'radieux', 'illumine', 'son', 'visage', 'heureux.'], targetIndices: [1, 2, 6], explanation: '« sourire », « radieux » et « heureux ».' },
        ],
      },
      {
        id: 'lex-62-ex-4',
        type: 'qcm',
        title: 'Chasser l’intrus du champ lexical',
        instruction: 'Repère le seul mot qui n’appartient PAS au champ lexical donné.',
        difficulty: 2,
        questions: [
          { id: 'q1', prompt: 'Champ lexical de la solidarité : entraide, soutien, égoïsme, coopération', options: ['entraide', 'égoïsme', 'coopération'], correctIndex: 1, explanation: '« égoïsme » est le contraire de la solidarité !' },
          { id: 'q2', prompt: 'Champ lexical du calme : serein, apaisé, tranquillité, vacarme', options: ['serein', 'tranquillité', 'vacarme'], correctIndex: 2, explanation: '« vacarme » signifie grand bruit.' },
          { id: 'q3', prompt: 'Champ lexical du dialogue : discuter, répondre, écouter, bâiller', options: ['discuter', 'bâiller', 'écouter'], correctIndex: 1, explanation: '« bâiller » appartient plutôt au champ lexical du sommeil/fatigue.' },
        ],
      },
      {
        id: 'lex-62-ex-5',
        type: 'vrai_faux',
        title: 'Champ lexical ou famille de mots ?',
        instruction: 'Indique si chaque affirmation est vraie ou fausse.',
        difficulty: 3,
        items: [
          { id: 'vf1', statement: '« Ami, rassurer, sourire, solidaire » forment une famille de mots.', isTrue: false, explanation: 'Faux ! Ils n’ont pas le même radical : ils forment un CHAMP LEXICAL.' },
          { id: 'vf2', statement: 'Un champ lexical peut contenir des noms, des verbes et des adjectifs.', isTrue: true, explanation: 'Vrai !' },
          { id: 'vf3', statement: 'Tous les mots d’une famille de mots appartiennent aussi au même champ lexical.', isTrue: true, explanation: 'Vrai ! Car ils partagent le même thème.' },
        ],
      },
    ],
  },
  {
    id: 'lex-63',
    domainId: 'lexique',
    numberLabel: '63',
    sectionTitle: 'Le champ lexical',
    title: 'Construction de deux arbres-outils — Rédaction d’un récit sportif',
    shortDescription:
      'Construire deux arbres-outils autour des champs lexicaux du sport et du fair-play (esprit d’équipe, encouragement) pour rédiger un récit sportif solidaire.',
    badge: {
      id: 'badge-lex-63',
      title: 'Champion du Fair-Play',
      subtitle: 'Arbres-outils récit sportif maîtrisés',
      icon: 'star',
    },
    lesson: {
      introSituation: {
        contextLabel: 'Atelier deux arbres-outils · Récit sportif & fair-play',
        text: '« Au dernier tour du relais, Léo trébucha. Sans hésiter, son coéquipier et même un adversaire s’arrêtèrent pour l’aider à se relever sous les applaudissements ! »',
        observation:
          'Un récit sportif vivant mêle deux champs lexicaux : 1) l’action sportive (course, passe, victoire, terrain), 2) le fair-play et l’esprit d’équipe (encourager, solidarité, respect) !',
      },
      sections: [
        {
          heading: '1. Arbre-outil n°1 : le champ lexical de l’effort sportif',
          explanation: 'Noms (relais, terrain, sifflet, arbitre, score, passe), verbes (sprinter, dribbler, lancer, franchir), adjectifs (rapide, endurant, concentré).',
        },
        {
          heading: '2. Arbre-outil n°2 : le champ lexical du fair-play',
          explanation: 'En sport, on ne se moque jamais d’un élève qui rate un tir ou court moins vite : esprit d’équipe, coéquipier, encourager, féliciter, loyal, respectueux, applaudir.',
        },
      ],
      visual: {
        type: 'word_tree',
        title: 'Arbres-outils : le récit sportif et le fair-play',
        root: 'Récit sportif',
        rootLabel: 'Effort + Esprit d’équipe',
        branches: [
          { word: 'Arbre 1 · Action', detail: 'relais, ballon, terrain, arbitre, ligne d’arrivée' },
          { word: 'Arbre 1 · Verbes', detail: 'sprinter, passer, encourager, franchir, rebondir' },
          { word: 'Arbre 2 · Fair-play', detail: 'esprit d’équipe, loyauté, respect, applaudissements' },
          { word: 'Arbre 2 · Adjectifs', detail: 'loyal, solidaire, déterminé, fier, collectif' },
        ],
      },
      callouts: [
        { kind: 'retenir', title: 'À retenir', content: 'Le fair-play, c’est jouer selon les règles, respecter l’arbitre et ses adversaires, et encourager chaque membre de l’équipe !' },
        { kind: 'astuce', title: 'Donner du rythme', content: 'Des phrases courtes et des verbes d’action précis (s’élance, transmet, encourage, applaudit) rendent le récit sportif passionnant !' },
      ],
    },
    exercises: [
      {
        id: 'lex-63-ex-1',
        type: 'classement',
        title: 'Remplir les deux arbres-outils sportifs',
        instruction: 'Range chaque mot dans le champ lexical de l’action sportive ou celui du fair-play.',
        difficulty: 1,
        categories: [
          { id: 'action', label: 'Arbre 1 : Action sportive' },
          { id: 'fairplay', label: 'Arbre 2 : Fair-play & équipe' },
        ],
        items: [
          { id: 'c1', text: 'sprinter', categoryId: 'action', explanation: 'Verbe d’action sportive.' },
          { id: 'c2', text: 'féliciter', categoryId: 'fairplay', explanation: 'Attitude respectueuse.' },
          { id: 'c3', text: 'un relais', categoryId: 'action', explanation: 'Épreuve sportive.' },
          { id: 'c4', text: 'la loyauté', categoryId: 'fairplay', explanation: 'Valeur du fair-play.' },
          { id: 'c5', text: 'le sifflet', categoryId: 'action', explanation: 'Objet du terrain.' },
          { id: 'c6', text: 'encourager', categoryId: 'fairplay', explanation: 'Soutenir ses coéquipiers.' },
        ],
      },
      {
        id: 'lex-63-ex-2',
        type: 'texte_trous',
        title: 'Compléter un reportage sportif solidaire',
        instruction: 'Choisis les mots précis issus des champs lexicaux du sport et du fair-play.',
        difficulty: 1,
        mode: 'choices',
        items: [
          { id: 't1', before: 'Au coup de ', after: ' de l’arbitre, le match amical commence.', choices: ['sifflet', 'cahier', 'crayon'], acceptedAnswers: ['sifflet'], explanation: 'Mot du champ lexical du sport.' },
          { id: 't2', before: 'Même quand Tom manque sa passe, ses ', after: ' l’encouragent aussitôt.', choices: ['coéquipiers', 'dictionnaires', 'tableaux'], acceptedAnswers: ['coéquipiers'], explanation: 'Mot du champ lexical de l’équipe.' },
          { id: 't3', before: 'À la fin, les deux équipes se serrent la main avec ', after: '.', choices: ['fair-play', 'colère', 'moquerie'], acceptedAnswers: ['fair-play'], explanation: 'Esprit sportif et respectueux.' },
        ],
      },
      {
        id: 'lex-63-ex-3',
        type: 'association',
        title: 'Relier les verbes sportifs à leur sens',
        instruction: 'Associe chaque verbe à sa signification.',
        difficulty: 2,
        leftHeader: 'Verbe',
        rightHeader: 'Sens',
        pairs: [
          { id: 'p1', left: 'transmettre le témoin', right: 'passer le bâton au coureur suivant', explanation: 'Action du relais.' },
          { id: 'p2', left: 'persévérer', right: 'continuer son effort malgré la fatigue', explanation: 'Ne pas abandonner.' },
          { id: 'p3', left: 'applaudir', right: 'saluer une belle action', explanation: 'Signe de respect.' },
          { id: 'p4', left: 'coopérer', right: 'jouer en passe plutôt que tout seul', explanation: 'Jeu collectif.' },
        ],
      },
      {
        id: 'lex-63-ex-4',
        type: 'qcm',
        title: 'Comprendre l’esprit d’équipe',
        instruction: 'Choisis la phrase qui utilise le mieux le champ lexical du fair-play.',
        difficulty: 2,
        questions: [
          { id: 'q1', prompt: 'Quel adjectif caractérise un joueur qui respecte les règles et ses adversaires ?', options: ['loyal', 'tricheur', 'moqueur'], correctIndex: 0, explanation: 'Un joueur loyal joue honnêtement.' },
          { id: 'q2', prompt: 'Quel mot n’appartient PAS au champ lexical du sport collectif ?', options: ['passe', 'équipe', 'solitaire'], correctIndex: 2, explanation: '« solitaire » s’oppose à « collectif ».' },
          { id: 'q3', prompt: 'Que fait une équipe solidaire si un joueur rate un but ?', options: ['Elle lui crie dessus', 'Elle l’encourage pour la prochaine action', 'Elle l’exclut du terrain'], correctIndex: 1, explanation: 'L’encouragement renforce la confiance.' },
        ],
      },
      {
        id: 'lex-63-ex-5',
        type: 'ecriture_guidee',
        title: 'Atelier d’écriture : un récit sportif plein de fair-play',
        instruction: 'Raconte en 2 ou 3 phrases un moment de sport à l’école où l’entraide a compté plus que le score.',
        difficulty: 3,
        scenario: 'Pendant une course de relais ou un match de ballon en EPS, un élève hésite ou tombe. Ses coéquipiers réagissent avec un superbe esprit d’équipe.',
        choiceSteps: [
          {
            id: 'st1',
            prompt: 'Étape 1 : Quels deux champs lexicaux vas-tu combiner ?',
            options: [
              { label: 'Le champ lexical du sport + le champ lexical du fair-play.', isAppropriate: true, feedback: 'Parfait ! C’est l’objectif de tes deux arbres-outils.' },
              { label: 'Uniquement la liste des fautes des autres.', isAppropriate: false, feedback: 'Mets en valeur l’effort et l’esprit d’équipe.' },
            ],
          },
          {
            id: 'st2',
            prompt: 'Étape 2 : Quelle attitude montres-tu dans ton récit ?',
            options: [
              { label: 'Encourager, passer le ballon à chacun et féliciter tout le monde.', isAppropriate: true, feedback: 'Bravo ! C’est le vrai esprit sportif.' },
              { label: 'Se moquer de celui qui court moins vite.', isAppropriate: false, feedback: 'Chacun progresse à son rythme et mérite du respect.' },
            ],
          },
        ],
        writingPrompt: 'Rédige ton court récit sportif avec au moins un mot des arbres-outils (relais, terrain, ballon, équipe, coéquipier, encourager, fair-play, applaudir, loyal) :',
        starterChips: [
          'Sur le terrain, pendant la course de relais,',
          'Paul a trébuché près de la ligne.',
          'Aussitôt, ses coéquipiers l’ont encouragé',
          'et toute la classe a applaudi ce beau geste de fair-play !',
        ],
        checks: [
          { id: 'c1', label: 'Commencer par une majuscule', type: 'capital_start', hint: 'Pense à la majuscule.' },
          { id: 'c2', label: 'Terminer par un point (. ! ?)', type: 'punctuation', hint: 'Ajoute une ponctuation finale.' },
          { id: 'c3', label: 'Écrire au moins 12 mots', type: 'min_words', value: 12, hint: 'Développe en au moins 12 mots.' },
          { id: 'c4', label: 'Employer un mot des arbres-outils sport & fair-play', type: 'contains_any', value: ['relais', 'terrain', 'ballon', 'équipe', 'coéquipier', 'encourag', 'fair-play', 'applaud', 'loyal', 'match', 'course'], hint: 'Ajoute un mot comme « terrain », « équipe », « coéquipier » ou « fair-play ».' },
        ],
        modelExample: 'Sur le terrain, pendant le relais de CM2, Sam a failli abandonner. Ses coéquipiers l’ont aussitôt encouragé et toute la classe a applaudi ce magnifique exemple de fair-play !',
      },
    ],
  },
  {
    id: 'lex-64',
    domainId: 'lexique',
    numberLabel: '64',
    sectionTitle: 'La composition et l’origine des mots',
    title: 'La composition et l’origine des mots',
    shortDescription:
      'Comprendre les mots composés (porte-parole, vivre-ensemble, arc-en-ciel) et l’origine des mots français (latin, grec : bio-, télé-, philo-, -logue, et emprunts).',
    badge: {
      id: 'badge-lex-64',
      title: 'Explorateur d’Étymologie',
      subtitle: 'Composition et origine des mots maîtrisées',
      icon: 'compass',
    },
    lesson: {
      introSituation: {
        contextLabel: 'D’où viennent nos mots ?',
        text: '« Un porte-parole défend le vivre-ensemble ; téléphone (grec : loin + voix) permet d’appeler le 3018 ; empathie vient du grec (ressentir avec) ! »',
        observation:
          'Beaucoup de mots sont fabriqués en assemblant deux mots (mots composés) ou des racines venues du grec ancien, du latin ou d’autres langues du monde !',
      },
      sections: [
        {
          heading: '1. Les mots composés',
          explanation:
            'Un mot composé est formé de deux ou plusieurs mots réunis par un trait d’union (porte-parole, vivre-ensemble, arc-en-ciel), soudés (portefeuille, bonjour) ou séparés (pomme de terre, salle de classe).',
        },
        {
          heading: '2. L’origine des mots (l’étymologie)',
          explanation: 'La langue française s’est enrichie de nombreuses origines :',
          bullets: [
            'Le latin (majorité du français) : amicus → ami · schola → école · frater → frère.',
            'Le grec ancien (sciences & idées) : télé- (loin), bio- (vie), photo- (lumière), -graphe (écrire), poly- (plusieurs).',
            'Les emprunts aux langues étrangères : algèbre / zéro (arabe), piano / bravo (italien), fair-play / sport (anglais), judo / origami (japonais).',
          ],
        },
      ],
      visual: {
        type: 'table',
        title: 'Racines grecques célèbres à reconnaître',
        headers: ['Élément grec', 'Sens', 'Mots français'],
        rows: [
          ['télé-', 'au loin', 'téléphone (voix au loin), télévision'],
          ['bio-', 'la vie', 'biographie (écrire une vie), biologie'],
          ['poly-', 'plusieurs', 'polysémie (plusieurs sens), polygone'],
          ['-phone / -graphe', 'voix / écrire', 'francophone, orthographe (écrire droit)'],
        ],
      },
      callouts: [
        { kind: 'retenir', title: 'À retenir', content: '« Orthographe » vient du grec ortho (droit, juste) + graphein (écrire) : l’art d’écrire justement !' },
        { kind: 'astuce', title: 'Une langue qui voyage', content: 'Le français s’enrichit depuis toujours de mots venus du monde entier : la diversité des langues est une richesse, comme la diversité dans la classe !' },
      ],
    },
    exercises: [
      {
        id: 'lex-64-ex-1',
        type: 'association',
        title: 'Décoder des mots d’origine grecque',
        instruction: 'Relie chaque mot savant à la traduction de ses racines grecques.',
        difficulty: 1,
        leftHeader: 'Mot français',
        rightHeader: 'Sens des racines grecques',
        pairs: [
          { id: 'p1', left: 'biographie', right: 'vie + écrire', explanation: 'bio (vie) + graphie (écrire).' },
          { id: 'p2', left: 'téléphone', right: 'loin + voix', explanation: 'télé (loin) + phone (voix).' },
          { id: 'p3', left: 'polysémie', right: 'plusieurs + sens', explanation: 'poly (plusieurs) + sème (sens).' },
          { id: 'p4', left: 'orthographe', right: 'droit/juste + écrire', explanation: 'ortho (droit) + graphe (écrire).' },
        ],
      },
      {
        id: 'lex-64-ex-2',
        type: 'classement',
        title: 'Mot simple, mot dérivé ou mot composé ?',
        instruction: 'Classe chaque mot selon son mode de formation.',
        difficulty: 1,
        categories: [
          { id: 'comp', label: 'Mot composé' },
          { id: 'deriv', label: 'Mot dérivé (préfixe/suffixe)' },
        ],
        items: [
          { id: 'c1', text: 'porte-parole', categoryId: 'comp', explanation: 'Verbe porter + nom parole.' },
          { id: 'c2', text: 'vivre-ensemble', categoryId: 'comp', explanation: 'Verbe vivre + adverbe ensemble.' },
          { id: 'c3', text: 'respectueux', categoryId: 'deriv', explanation: 'Radical respect + suffixe -ueux.' },
          { id: 'c4', text: 'arc-en-ciel', categoryId: 'comp', explanation: 'Trois mots reliés par traits d’union.' },
          { id: 'c5', text: 'injustice', categoryId: 'deriv', explanation: 'Préfixe in- + justice.' },
          { id: 'c6', text: 'portefeuille', categoryId: 'comp', explanation: 'Deux mots soudés (porte + feuille).' },
        ],
      },
      {
        id: 'lex-64-ex-3',
        type: 'qcm',
        title: 'Trouver la langue d’origine des emprunts',
        instruction: 'D’où viennent ces mots courants du français ?',
        difficulty: 2,
        questions: [
          { id: 'q1', prompt: 'De quelle langue vient le mot « fair-play » (esprit sportif) ?', options: ['De l’anglais', 'Du japonais', 'De l’italien'], correctIndex: 0, explanation: 'De l’anglais « fair play » (jeu loyal).' },
          { id: 'q2', prompt: 'De quelle langue vient le mot « bravo » ?', options: ['De l’italien', 'Du grec ancien', 'De l’allemand'], correctIndex: 0, explanation: 'Emprunté à l’italien (« courageux, excellent »).' },
          { id: 'q3', prompt: 'De quelle langue viennent « zéro » et « algèbre » ?', options: ['De l’arabe', 'De l’anglais', 'Du russe'], correctIndex: 0, explanation: 'Transmis par les savants de langue arabe.' },
        ],
      },
      {
        id: 'lex-64-ex-4',
        type: 'texte_trous',
        title: 'Deviner le sens grâce aux racines',
        instruction: 'Complète chaque phrase avec le bon mot composé ou savant.',
        difficulty: 2,
        mode: 'choices',
        items: [
          { id: 't1', before: 'La déléguée est la ', after: ' de toute la classe devant le directeur.', choices: ['porte-parole', 'arc-en-ciel', 'portefeuille'], acceptedAnswers: ['porte-parole'], explanation: 'Celle qui porte la parole du groupe.' },
          { id: 't2', before: 'Un ', after: ' est une personne qui parle français (franco + voix).', choices: ['francophone', 'photographe', 'biologiste'], acceptedAnswers: ['francophone'], explanation: 'franco + phone (voix/langue).' },
          { id: 't3', before: 'Une ', after: ' rassemble des livres (biblio = livre + thèque = armoire).', choices: ['bibliothèque', 'télévision', 'géographie'], acceptedAnswers: ['bibliothèque'], explanation: 'biblio (livre) + thèque (lieu où l’on range).' },
        ],
      },
      {
        id: 'lex-64-ex-5',
        type: 'vrai_faux',
        title: 'Vrai ou faux sur la composition et l’origine',
        instruction: 'Vérifie tes acquis.',
        difficulty: 3,
        items: [
          { id: 'vf1', statement: '« Bonjour » est à l’origine un mot composé (bon + jour) devenu soudé.', isTrue: true, explanation: 'Vrai !' },
          { id: 'vf2', statement: 'La racine grecque « biblio- » signifie « eau ».', isTrue: false, explanation: 'Faux ! « biblio- » signifie « livre » (l’eau, c’est « hydro- »).' },
          { id: 'vf3', statement: 'La majorité des mots français viennent du latin.', isTrue: true, explanation: 'Vrai !' },
        ],
      },
    ],
  },
  {
    id: 'lex-65',
    domainId: 'lexique',
    numberLabel: '65',
    sectionTitle: 'La composition et l’origine des mots',
    title: 'Construction de deux arbres-outils — Rédaction d’un récit d’aventures',
    shortDescription:
      'Construire deux arbres-outils (expédition & entraide d’équipage) en mobilisant mots composés et vocabulaire d’origine variée pour rédiger un récit d’aventures.',
    badge: {
      id: 'badge-lex-65',
      title: 'Capitaine de l’Aventure',
      subtitle: 'Arbres-outils récit d’aventures maîtrisés',
      icon: 'compass',
    },
    lesson: {
      introSituation: {
        contextLabel: 'Atelier deux arbres-outils · Récit d’aventures',
        text: '« Muni d’une longue-vue et d’une boussole, l’équipage franchit le pont suspendu en s’entraidant pour ne laisser personne derrière ! »',
        observation:
          'Dans un récit d’aventures, le suspense vient des obstacles… et la réussite vient de la cohésion de l’équipage !',
      },
      sections: [
        {
          heading: '1. Arbre-outil n°1 : l’expédition et les obstacles',
          explanation: 'Mots composés et mots voyageurs : longue-vue, sac à dos, boussole (italien), kayak (inuit), jungle (hindi), boussole, bousculer, explorer, franchir.',
        },
        {
          heading: '2. Arbre-outil n°2 : la solidarité de l’équipage',
          explanation: 'Coéquipier, entraide, confiance, rassurer, guider, tendre la corde, réussir ensemble, courageux, vigilant.',
        },
      ],
      visual: {
        type: 'word_tree',
        title: 'Arbres-outils : le récit d’aventures solidaire',
        root: 'Récit d’aventures',
        rootLabel: 'Exploration & Solidarité',
        branches: [
          { word: 'Arbre 1 · Équipement', detail: 'longue-vue, boussole, sac à dos, carte, lampe-torche' },
          { word: 'Arbre 1 · Action', detail: 'explorer, franchir, escalader, découvrir, naviguer' },
          { word: 'Arbre 2 · Équipage', detail: 'entraide, confiance, vigilance, chef-d’équipe' },
          { word: 'Arbre 2 · Adjectifs', detail: 'audacieux, solidaire, vigilant, déterminé' },
        ],
      },
      callouts: [
        { kind: 'retenir', title: 'À retenir', content: 'Beaucoup de mots d’aventure sont des emprunts venus des pays explorés : kayak (inuit), boussole (italien), safari (swahili), hamac (taïno) !' },
        { kind: 'astuce', title: 'Créer du suspense', content: 'Place un obstacle imprévu (« Soudain, le sentier s’effondra… ») puis montre comment les personnages coopèrent pour le franchir !' },
      ],
    },
    exercises: [
      {
        id: 'lex-65-ex-1',
        type: 'classement',
        title: 'Classer les mots dans les deux arbres d’aventures',
        instruction: 'Range chaque mot dans l’arbre 1 (Expédition) ou l’arbre 2 (Solidarité d’équipage).',
        difficulty: 1,
        categories: [
          { id: 'exp', label: 'Arbre 1 : Expédition & obstacles' },
          { id: 'sol', label: 'Arbre 2 : Solidarité d’équipage' },
        ],
        items: [
          { id: 'c1', text: 'une longue-vue', categoryId: 'exp', explanation: 'Objet composé d’exploration.' },
          { id: 'c2', text: 'la confiance', categoryId: 'sol', explanation: 'Lien entre coéquipiers.' },
          { id: 'c3', text: 'escalader', categoryId: 'exp', explanation: 'Action pour franchir un obstacle.' },
          { id: 'c4', text: 'guider un ami', categoryId: 'sol', explanation: 'Geste d’entraide.' },
          { id: 'c5', text: 'une boussole', categoryId: 'exp', explanation: 'Instrument d’orientation.' },
          { id: 'c6', text: 'vigilant', categoryId: 'sol', explanation: 'Attentif à la sécurité de chacun.' },
        ],
      },
      {
        id: 'lex-65-ex-2',
        type: 'association',
        title: 'Découvrir l’origine des mots d’aventure',
        instruction: 'Associe chaque mot voyageur à son sens.',
        difficulty: 1,
        leftHeader: 'Mot d’aventure',
        rightHeader: 'Définition',
        pairs: [
          { id: 'p1', left: 'une longue-vue', right: 'lunette pour observer au loin', explanation: 'Mot composé (longue + vue).' },
          { id: 'p2', left: 'un bivouac', right: 'campement temporaire en plein air', explanation: 'Emprunté à l’allemand.' },
          { id: 'p3', left: 'un kayak', right: 'petite embarcation légère à pagaie', explanation: 'Emprunté à l’inuit.' },
          { id: 'p4', left: 'un équipage', right: 'groupe uni menant une expédition', explanation: 'Famille d’équipe.' },
        ],
      },
      {
        id: 'lex-65-ex-3',
        type: 'texte_trous',
        title: 'Compléter une scène d’aventure',
        instruction: 'Choisis le mot précis de l’arbre-outil pour chaque blanc.',
        difficulty: 2,
        mode: 'choices',
        items: [
          { id: 't1', before: 'Grâce à sa ', after: ', Nora repéra le sentier sécurisé de l’autre côté de la rivière.', choices: ['longue-vue', 'règle', 'gomme'], acceptedAnswers: ['longue-vue'], explanation: 'Mot composé précis.' },
          { id: 't2', before: 'L’', after: ' décida d’avancer au rythme du plus jeune.', choices: ['équipage', 'orage', 'nuage'], acceptedAnswers: ['équipage'], explanation: 'Groupe solidaire en expédition.' },
          { id: 't3', before: 'Ensemble, ils réussirent à ', after: ' le pont de bois sans crainte.', choices: ['franchir', 'dormir', 'effacer'], acceptedAnswers: ['franchir'], explanation: 'Verbe précis d’aventure.' },
        ],
      },
      {
        id: 'lex-65-ex-4',
        type: 'qcm',
        title: 'Réussir un récit d’aventures',
        instruction: 'Choisis la bonne réponse.',
        difficulty: 2,
        questions: [
          { id: 'q1', prompt: 'Lequel de ces mots est un mot composé ?', options: ['lampe-torche', 'aventure', 'courage'], correctIndex: 0, explanation: 'Deux noms réunis par un trait d’union.' },
          { id: 'q2', prompt: 'Que fait un équipage solidaire face à un obstacle ?', options: ['Il laisse le plus lent seul', 'Il s’entraide pour que tout le monde passe', 'Il se dispute'], correctIndex: 1, explanation: 'La cohésion protège tout le groupe.' },
          { id: 'q3', prompt: 'Quel adjectif convient le mieux pour un explorateur attentif aux dangers ?', options: ['vigilant', 'distrait', 'imprudent'], correctIndex: 0, explanation: '« vigilant » = attentif et prudent.' },
        ],
      },
      {
        id: 'lex-65-ex-5',
        type: 'ecriture_guidee',
        title: 'Atelier d’écriture : franchir un obstacle en équipe',
        instruction: 'Rédige 2 à 3 phrases d’un récit d’aventures où deux amis coopèrent pour surmonter un obstacle.',
        difficulty: 3,
        scenario: 'Pendant une course d’orientation ou une exploration imaginaire, un obstacle bloque le passage. L’équipage s’entraide avec confiance.',
        choiceSteps: [
          {
            id: 'st1',
            prompt: 'Étape 1 : Quel outil ou mot composé peux-tu glisser dans ta scène ?',
            options: [
              { label: 'Une boussole, une longue-vue ou un sac à dos.', isAppropriate: true, feedback: 'Super ! Cela ancre tout de suite le récit dans l’aventure.' },
              { label: 'Aucun détail précis.', isAppropriate: false, feedback: 'Les détails précis font voyager le lecteur !' },
            ],
          },
          {
            id: 'st2',
            prompt: 'Étape 2 : Comment se résout l’obstacle ?',
            options: [
              { label: 'En s’entraidant et en rassurant celui qui hésite.', isAppropriate: true, feedback: 'Parfait ! C’est la force d’un équipage uni.' },
              { label: 'En laissant un camarade derrière.', isAppropriate: false, feedback: 'Un équipage solidaire ne laisse jamais personne de côté.' },
            ],
          },
        ],
        writingPrompt: 'Écris ton court passage d’aventure avec au moins un mot des arbres-outils (boussole, longue-vue, équipage, franchir, explorer, entraide, confiance, vigilant) :',
        starterChips: [
          'Avec leur boussole et leur longue-vue,',
          'les deux explorateurs arrivèrent devant un ruisseau.',
          'Grâce à leur entraide et leur confiance,',
          'ils franchirent l’obstacle tous ensemble !',
        ],
        checks: [
          { id: 'c1', label: 'Commencer par une majuscule', type: 'capital_start', hint: 'N’oublie pas la majuscule.' },
          { id: 'c2', label: 'Terminer par une ponctuation finale', type: 'punctuation', hint: 'Ajoute un point ou un point d’exclamation.' },
          { id: 'c3', label: 'Écrire au moins 12 mots', type: 'min_words', value: 12, hint: 'Développe en au moins 12 mots.' },
          { id: 'c4', label: 'Employer un mot des arbres-outils d’aventure', type: 'contains_any', value: ['boussole', 'longue-vue', 'équipage', 'franchir', 'explor', 'entraide', 'confiance', 'vigilant', 'obstacle', 'sac à dos'], hint: 'Ajoute un mot comme « boussole », « équipage », « franchir » ou « entraide ».' },
        ],
        modelExample: 'Avec leur boussole et leur longue-vue, les amis explorateurs repérèrent un sentier difficile. Grâce à leur entraide et leur confiance, tout l’équipage franchit l’obstacle avec fierté !',
      },
    ],
  },
  {
    id: 'lex-66',
    domainId: 'lexique',
    numberLabel: '66',
    sectionTitle: 'Récapitulatif',
    title: 'La forêt de mots : construction d’outils',
    shortDescription:
      'Mobiliser tous les outils lexicaux du CM2 (synonymes, antonymes, familles, préfixes/suffixes, polysémie, champs lexicaux) pour bâtir sa « forêt de mots » et écrire avec richesse.',
    badge: {
      id: 'badge-lex-66',
      title: 'Gardien de la Forêt de Mots',
      subtitle: 'Récapitulatif Lexique CM2 maîtrisé',
      icon: 'leaf',
    },
    lesson: {
      introSituation: {
        contextLabel: 'Grand récapitulatif · Tous tes outils réunis !',
        text: '« En reliant plusieurs arbres-outils (émotions, dialogue, entraide, respect), tu crées une véritable forêt de mots prête pour toutes tes rédactions de CM2 et de 6e ! »',
        observation:
          'Chaque notion étudiée en Lexique (synonymes, antonymes, dérivation, polysémie, champ lexical, composition) est un outil concret pour mieux lire et mieux écrire.',
      },
      sections: [
        {
          heading: '1. Comment construire sa « forêt de mots » ?',
          explanation: 'Pour préparer n’importe quel texte, réunis 4 outils complémentaires :',
          bullets: [
            'Des synonymes pour éviter les répétitions (dire → murmurer, proposer, rassurer).',
            'Des antonymes pour créer des contrastes (exclusion ≠ inclusion ; peur ≠ sérénité).',
            'Des familles de mots avec préfixes/suffixes (respect / respecter / respectueux / irrespect).',
            'Des champs lexicaux riches (noms, verbes, adjectifs liés au thème).',
          ],
        },
        {
          heading: '2. Relire et améliorer un premier jet',
          explanation:
            'Une fois ton texte écrit, ta forêt de mots t’aide à remplacer les mots vagues (« truc, faire, gentil ») par des mots exacts et imagés !',
        },
      ],
      visual: {
        type: 'word_tree',
        title: 'La forêt de mots du vivre-ensemble (Récapitulatif CM2)',
        root: 'Forêt de mots CM2',
        rootLabel: 'Tous les outils du lexique',
        branches: [
          { word: 'Synonymes', detail: 'aider → soutenir, épauler, réconforter' },
          { word: 'Antonymes', detail: 'injuste ≠ juste · exclure ≠ accueillir' },
          { word: 'Dérivation', detail: 'co-opérer, bien-veill-ance, tolér-ant' },
          { word: 'Champs lexicaux', detail: 'dialogue, émotions, courage, médiation, respect' },
        ],
      },
      callouts: [
        { kind: 'retenir', title: 'À retenir', content: 'Avoir un vocabulaire riche, c’est pouvoir nommer précisément ses émotions, défendre ses idées avec calme et mieux comprendre les autres !' },
        { kind: 'astuce', title: 'Prêt pour la 6e !', content: 'Continue d’enrichir ton carnet personnel de mots dès que tu découvres un joli mot en lecture.' },
      ],
    },
    exercises: [
      {
        id: 'lex-66-ex-1',
        type: 'association',
        title: 'Reconnaître chaque outil lexical',
        instruction: 'Associe chaque exemple à la notion de lexique correspondante.',
        difficulty: 1,
        leftHeader: 'Exemple',
        rightHeader: 'Outil lexical',
        pairs: [
          { id: 'p1', left: 'apaiser / calmer', right: 'Synonymes', explanation: 'Même sens proche.' },
          { id: 'p2', left: 'juste / injuste', right: 'Antonymes (avec préfixe)', explanation: 'Sens contraire.' },
          { id: 'p3', left: 'cour (école) / cours (leçon)', right: 'Homonymes lexicaux', explanation: 'Même son, sens différents.' },
          { id: 'p4', left: 'écoute, sourire, équipe, respect', right: 'Champ lexical', explanation: 'Même thème sans même radical.' },
        ],
      },
      {
        id: 'lex-66-ex-2',
        type: 'classement',
        title: 'Classer les outils pour améliorer un texte',
        instruction: 'Indique si chaque mot est formé par dérivation (préfixe/suffixe) ou par composition.',
        difficulty: 2,
        categories: [
          { id: 'deriv', label: 'Dérivation (préfixe / suffixe)' },
          { id: 'comp', label: 'Composition (2+ mots assemblés)' },
        ],
        items: [
          { id: 'c1', text: 'porte-parole', categoryId: 'comp', explanation: 'porte + parole.' },
          { id: 'c2', text: 'encouragement', categoryId: 'deriv', explanation: 'en- + courage + -ment.' },
          { id: 'c3', text: 'vivre-ensemble', categoryId: 'comp', explanation: 'vivre + ensemble.' },
          { id: 'c4', text: 'irrespectueux', categoryId: 'deriv', explanation: 'ir- + respect + -ueux.' },
          { id: 'c5', text: 'arc-en-ciel', categoryId: 'comp', explanation: 'arc + en + ciel.' },
          { id: 'c6', text: 'médiatrice', categoryId: 'deriv', explanation: 'Radical + suffixe -trice.' },
        ],
      },
      {
        id: 'lex-66-ex-3',
        type: 'qcm',
        title: 'Grand quiz récapitulatif de Lexique CM2',
        instruction: 'Mobilise toutes tes connaissances en vocabulaire.',
        difficulty: 2,
        questions: [
          { id: 'q1', prompt: 'Quel outil permet de comprendre « briser la glace » ?', options: ['Le sens figuré (polysémie)', 'Les mots-repères', 'Le suffixe diminutif'], correctIndex: 0, explanation: 'Sens imagé d’une expression.' },
          { id: 'q2', prompt: 'Dans « coéquipier », que signifie le préfixe « co- » ?', options: ['Contre', 'Avec / ensemble', 'Avant'], correctIndex: 1, explanation: 'Qui fait partie de la même équipe.' },
          { id: 'q3', prompt: 'Sous quelle forme cherche-t-on « bienveillantes » dans le dictionnaire ?', options: ['bienveillant', 'bienveillance', 'bienveillantes'], correctIndex: 0, explanation: 'Adjectif au masculin singulier.' },
        ],
      },
      {
        id: 'lex-66-ex-4',
        type: 'texte_trous',
        title: 'Améliorer un paragraphe grâce à la forêt de mots',
        instruction: 'Remplace chaque mot vague entre parenthèses par un mot précis.',
        difficulty: 2,
        mode: 'choices',
        items: [
          { id: 't1', before: 'Quand un élève est triste, il faut le ', after: ' (aider).', choices: ['réconforter', 'truc', 'faire'], acceptedAnswers: ['réconforter'], explanation: 'Verbe précis et chaleureux.' },
          { id: 't2', before: 'Nous rédigeons une ', after: ' (chose) pour garantir le respect.', choices: ['charte', 'machin', 'truc'], acceptedAnswers: ['charte'], explanation: 'Nom exact.' },
          { id: 't3', before: 'C’est une classe vraiment ', after: ' (bien).', choices: ['solidaire', 'truc', 'chose'], acceptedAnswers: ['solidaire'], explanation: 'Adjectif précis.' },
        ],
      },
      {
        id: 'lex-66-ex-5',
        type: 'ecriture_guidee',
        title: 'Défi final : rédiger avec ta forêt de mots !',
        instruction: 'Écris un court texte (2-3 phrases) présentant ce qui rend une école chaleureuse et sans harcèlement en mobilisant un vocabulaire riche.',
        difficulty: 3,
        scenario: 'Pour conclure ton parcours de Lexique CM2, tu écris un petit texte inspirant pour les futurs élèves de CM2 de ton école.',
        choiceSteps: [
          {
            id: 'st1',
            prompt: 'Étape 1 : Quelle stratégie rend ton texte le plus riche ?',
            options: [
              { label: 'Varier les synonymes, employer des mots précis et des adjectifs nuancés.', isAppropriate: true, feedback: 'Bravo ! Tu utilises toute ta forêt de mots.' },
              { label: 'Répéter « gentil » et « faire » dans chaque phrase.', isAppropriate: false, feedback: 'Pioche dans tes synonymes et champs lexicaux !' },
            ],
          },
          {
            id: 'st2',
            prompt: 'Étape 2 : Quel message central veux-tu transmettre ?',
            options: [
              { label: 'L’écoute, l’entraide et le courage de parler protègent tout le monde.', isAppropriate: true, feedback: 'Magnifique message, clair et rassurant !' },
              { label: 'Chacun doit se débrouiller tout seul.', isAppropriate: false, feedback: 'Ensemble, on est toujours plus forts contre le harcèlement.' },
            ],
          },
        ],
        writingPrompt: 'Rédige ton texte avec au moins 2 mots riches de ta forêt de mots (solidarité, bienveillance, entraide, réconforter, respectueux, courage, dialogue, accueillir, médiation) :',
        starterChips: [
          'Dans notre école, la bienveillance et la solidarité',
          'permettent d’accueillir chaque élève avec respect.',
          'Quand un camarade a besoin d’aide,',
          'nous choisissons toujours le dialogue et l’entraide.',
        ],
        checks: [
          { id: 'c1', label: 'Commencer par une majuscule', type: 'capital_start', hint: 'Pense à la majuscule.' },
          { id: 'c2', label: 'Terminer par une ponctuation finale', type: 'punctuation', hint: 'Ajoute un point final.' },
          { id: 'c3', label: 'Écrire au moins 15 mots', type: 'min_words', value: 15, hint: 'Développe en au moins 15 mots.' },
          { id: 'c4', label: 'Utiliser des mots riches de ta forêt de mots', type: 'contains_any', value: ['solidarité', 'bienveillan', 'entraide', 'réconfort', 'respect', 'courage', 'dialogue', 'accueill', 'médiation', 'toléran'], hint: 'Intègre des mots riches comme « solidarité », « bienveillance », « entraide » ou « dialogue ».' },
        ],
        modelExample: 'Dans notre école, la bienveillance et la solidarité permettent d’accueillir chaque camarade avec respect. Face aux moqueries, nous choisissons toujours le courage, le dialogue et l’entraide.',
      },
    ],
  },
];
