import type { ChapterDefinition } from '../types/curriculum';

export const LEXIQUE_PART1: ChapterDefinition[] = [
  {
    id: 'lex-rev-1',
    domainId: 'lexique',
    numberLabel: 'Rév.',
    sectionTitle: 'Révisions',
    title: 'Les synonymes',
    shortDescription:
      'Remplacer un mot par un synonyme de même classe grammaticale et choisir la nuance la plus précise selon le contexte.',
    badge: {
      id: 'badge-lex-rev-1',
      title: 'Maître des Synonymes',
      subtitle: 'Les synonymes maîtrisés',
      icon: 'leaf',
    },
    lesson: {
      introSituation: {
        contextLabel: 'Révision · Éviter les répétitions',
        text: '« Paul est un bon camarade : il aide son ami, soutient ses copains et encourage ses compagnons. »',
        observation:
          '« camarade, ami, copain, compagnon » ont un sens très proche : ce sont des synonymes qui enrichissent nos phrases.',
      },
      sections: [
        {
          heading: '1. Même sens proche ET même classe grammaticale',
          explanation:
            'Deux synonymes appartiennent TOUJOURS à la même classe grammaticale :',
          bullets: [
            'Nom ↔ Nom : la tristesse / le chagrin · l’entraide / la solidarité.',
            'Verbe ↔ Verbe : rassurer / apaiser / réconforter · écouter / entendre.',
            'Adjectif ↔ Adjectif : courageux / brave · inquiet / soucieux.',
          ],
        },
        {
          heading: '2. Choisir le bon niveau de langue et la bonne nuance',
          explanation:
            'Deux synonymes ne s’emploient pas dans toutes les situations (familier / courant / soutenu : copain / ami / compagnon ; peur / inquiétude / terreur).',
        },
      ],
      visual: {
        type: 'comparison',
        title: 'Nuancer les émotions avec des synonymes',
        columns: [
          { heading: 'Tristesse', subtitle: 'Du plus léger au plus fort', examples: ['peine', 'chagrin', 'détresse'], accent: 'teal' },
          { heading: 'Gentillesse', subtitle: 'Noms & adjectifs précis', examples: ['bienveillance', 'douceur', 'générosité'], accent: 'magenta' },
          { heading: 'Aider (verbes)', subtitle: 'Éviter de répéter « aider »', examples: ['soutenir', 'accompagner', 'épauler'], accent: 'green' },
        ],
      },
      callouts: [
        { kind: 'retenir', title: 'À retenir', content: 'Un verbe a pour synonyme un VERBE, un nom a pour synonyme un NOM, un adjectif a pour synonyme un ADJECTIF !' },
        { kind: 'astuce', title: 'Vérifier par le remplacement', content: 'Essaie de remplacer le mot par son synonyme dans la phrase : si le sens et la grammaire restent justes, c’est gagné !' },
      ],
    },
    exercises: [
      {
        id: 'lex-rev-1-ex-1',
        type: 'association',
        title: 'Associer les paires de synonymes',
        instruction: 'Relie chaque mot à son synonyme de même classe grammaticale.',
        difficulty: 1,
        leftHeader: 'Mot de départ',
        rightHeader: 'Synonyme',
        pairs: [
          { id: 'p1', left: 'consoler (verbe)', right: 'réconforter', explanation: 'Deux verbes signifiant apaiser la peine.' },
          { id: 'p2', left: 'courageux (adjectif)', right: 'vaillant', explanation: 'Deux adjectifs de sens proche.' },
          { id: 'p3', left: 'la moquerie (nom)', right: 'la raillerie', explanation: 'Deux noms féminins synonymes.' },
          { id: 'p4', left: 'calme (adjectif)', right: 'serein', explanation: 'Deux adjectifs exprimant la tranquillité.' },
        ],
      },
      {
        id: 'lex-rev-1-ex-2',
        type: 'qcm',
        title: 'Remplacer un verbe passe-partout (« dire », « faire »)',
        instruction: 'Choisis le synonyme le plus précis dans chaque contexte.',
        difficulty: 1,
        questions: [
          { id: 'q1', prompt: '« Maya … doucement à l’oreille de son amie pour ne pas la gêner. » (synonyme de dire)', options: ['hurle', 'chuchote', 'crie'], correctIndex: 1, explanation: '« chuchoter » signifie parler tout bas.' },
          { id: 'q2', prompt: '« Les élèves … une belle affiche sur le respect. » (synonyme de faire)', options: ['détruisent', 'réalisent', 'oublient'], correctIndex: 1, explanation: '« réaliser » remplace précisément « faire ».' },
          { id: 'q3', prompt: '« L’enseignant … Paul qui avait peur de parler. » (synonyme d’aider)', options: ['encourage', 'ignore', 'écarte'], correctIndex: 0, explanation: '« encourager » redonne confiance.' },
        ],
      },
      {
        id: 'lex-rev-1-ex-3',
        type: 'classement',
        title: 'Regrouper les synonymes par famille de sens',
        instruction: 'Classe chaque mot selon son idée principale.',
        difficulty: 2,
        categories: [
          { id: 'peur', label: 'Synonymes d’inquiet' },
          { id: 'joie', label: 'Synonymes de content' },
        ],
        items: [
          { id: 'c1', text: 'anxieux', categoryId: 'peur', explanation: 'Exprime l’inquiétude.' },
          { id: 'c2', text: 'ravi', categoryId: 'joie', explanation: 'Exprime une grande joie.' },
          { id: 'c3', text: 'soucieux', categoryId: 'peur', explanation: 'Qui a des soucis, inquiet.' },
          { id: 'c4', text: 'enchanté', categoryId: 'joie', explanation: 'Très content.' },
          { id: 'c5', text: 'craintif', categoryId: 'peur', explanation: 'Qui a peur.' },
          { id: 'c6', text: 'joyeux', categoryId: 'joie', explanation: 'Plein de joie.' },
        ],
      },
      {
        id: 'lex-rev-1-ex-4',
        type: 'texte_trous',
        title: 'Choisir le synonyme de même classe grammaticale',
        instruction: 'Remplace le mot entre parenthèses par le bon synonyme.',
        difficulty: 2,
        mode: 'choices',
        items: [
          { id: 't1', before: 'Il a fait preuve de ', after: ' (courage) en prévenant un adulte.', choices: ['brave', 'bravoure', 'oser'], acceptedAnswers: ['bravoure'], explanation: 'Le mot « courage » est un nom → son synonyme doit aussi être un nom : « bravoure ».' },
          { id: 't2', before: 'Cette élève est très ', after: ' (gentille).', choices: ['bienveillance', 'bienveillante', 'aider'], acceptedAnswers: ['bienveillante'], explanation: 'Adjectif féminin → adjectif féminin « bienveillante ».' },
          { id: 't3', before: 'Nous devons ', after: ' (protéger) les plus jeunes.', choices: ['défendre', 'défense', 'protecteur'], acceptedAnswers: ['défendre'], explanation: 'Verbe à l’infinitif → verbe « défendre ».' },
        ],
      },
      {
        id: 'lex-rev-1-ex-5',
        type: 'vrai_faux',
        title: 'Vrai ou faux sur les synonymes',
        instruction: 'Indique si chaque affirmation est vraie ou fausse.',
        difficulty: 3,
        items: [
          { id: 'vf1', statement: '« Amitié » et « amical » sont des synonymes.', isTrue: false, explanation: 'Faux ! Ils sont de la même famille, mais pas de la même classe (nom vs adjectif).' },
          { id: 'vf2', statement: '« Exclure » et « écarter » sont deux verbes synonymes.', isTrue: true, explanation: 'Vrai ! Même classe grammaticale et sens proche.' },
          { id: 'vf3', statement: 'Utiliser des synonymes permet d’éviter les répétitions dans une rédaction.', isTrue: true, explanation: 'Vrai !' },
        ],
      },
    ],
  },
  {
    id: 'lex-rev-2',
    domainId: 'lexique',
    numberLabel: 'Rév.',
    sectionTitle: 'Révisions',
    title: 'Les antonymes',
    shortDescription:
      'Reconnaître et former les antonymes (mots de sens contraire), soit par un mot différent, soit à l’aide d’un préfixe (in-, im-, dé-, mal-).',
    badge: {
      id: 'badge-lex-rev-2',
      title: 'Maître des Contraires',
      subtitle: 'Les antonymes maîtrisés',
      icon: 'compass',
    },
    lesson: {
      introSituation: {
        contextLabel: 'Révision · Deux attitudes opposées',
        text: '« Dans notre école, on remplace l’exclusion par l’inclusion, le mépris par le respect et l’injustice par la justice ! »',
        observation:
          'Des mots de sens contraire s’appellent des antonymes. Comme les synonymes, ils ont toujours la même classe grammaticale !',
      },
      sections: [
        {
          heading: '1. Deux façons de former des antonymes',
          explanation: 'En français, il existe deux grands types d’antonymes :',
          bullets: [
            'Deux mots complètement différents : gentil ≠ méchant · inclure ≠ exclure · parler ≠ se taire · courage ≠ lâcheté.',
            'Un préfixe négatif ajouté devant le même mot : juste ≠ injuste · poli ≠ impoli · honnête ≠ malhonnête · obéir ≠ désobéir.',
          ],
        },
        {
          heading: '2. Attention au préfixe « im- » devant m, b, p !',
          explanation:
            'Devant les lettres m, b et p, « in- » devient « im- » : patient → impatient, poli → impoli, possible → impossible !',
        },
      ],
      visual: {
        type: 'table',
        title: 'Former des contraires avec ou sans préfixe',
        headers: ['Procédé', 'Mot de départ', 'Antonyme (contraire)'],
        rows: [
          ['Mot différent', 'inclure / rassurer / calme', 'exclure / inquiéter / agité'],
          ['Préfixe in- / im-', 'juste / poli / tolérant', 'injuste / impoli / intolérant'],
          ['Préfixe mal- / mé-', 'honnête / content', 'malhonnête / mécontent'],
          ['Préfixe dé- / dés-', 'obéir / accord', 'désobéir / désaccord'],
        ],
      },
      callouts: [
        { kind: 'retenir', title: 'À retenir', content: 'Un antonyme varie selon le contexte ! Le contraire de « une voix douce » est « une voix dure/forte », alors que celui d’un « temps doux » est « un temps froid ».' },
        { kind: 'astuce', title: 'Règle du M-B-P', content: 'Devant m, b, p, on écrit presque toujours « im- » : impoli, impatient, impossible !' },
      ],
    },
    exercises: [
      {
        id: 'lex-rev-2-ex-1',
        type: 'association',
        title: 'Relier les paires d’antonymes',
        instruction: 'Associe chaque mot à son contraire exact.',
        difficulty: 1,
        leftHeader: 'Mot',
        rightHeader: 'Antonyme',
        pairs: [
          { id: 'p1', left: 'inclure', right: 'exclure', explanation: 'Intégrer ≠ mettre à l’écart.' },
          { id: 'p2', left: 'la bienveillance', right: 'la malveillance', explanation: 'Préfixes bien- ≠ mal-.' },
          { id: 'p3', left: 'courageux', right: 'craintif', explanation: 'Deux adjectifs de sens opposé.' },
          { id: 'p4', left: 'apaiser', right: 'aggraver', explanation: 'Calmer ≠ rendre pire.' },
        ],
      },
      {
        id: 'lex-rev-2-ex-2',
        type: 'texte_trous',
        title: 'Former des antonymes avec un préfixe',
        instruction: 'Ajoute le bon préfixe (in-, im-, mal-, dés-) pour former le contraire.',
        difficulty: 1,
        mode: 'input',
        items: [
          { id: 't1', before: 'Une moquerie est toujours ', after: ' (contraire de juste).', hint: 'Préfixe in-', acceptedAnswers: ['injuste'], explanation: 'in + juste = injuste.' },
          { id: 't2', before: 'Couper la parole sans s’excuser est ', after: ' (contraire de poli).', hint: 'Devant p → im-', acceptedAnswers: ['impoli'], explanation: 'im + poli = impoli.' },
          { id: 't3', before: 'Les deux camarades règlent leur ', after: ' (contraire d’accord).', hint: 'Préfixe dés-', acceptedAnswers: ['désaccord'], explanation: 'dés + accord = désaccord.' },
          { id: 't4', before: 'Inventer une rumeur est ', after: ' (contraire d’honnête).', hint: 'Préfixe mal-', acceptedAnswers: ['malhonnête'], explanation: 'mal + honnête = malhonnête.' },
        ],
      },
      {
        id: 'lex-rev-2-ex-3',
        type: 'qcm',
        title: 'Choisir l’antonyme adapté au contexte',
        instruction: 'Lis attentivement la phrase pour choisir le contraire exact.',
        difficulty: 2,
        questions: [
          { id: 'q1', prompt: 'Quel est le contraire de « clair » dans « une règle claire » ?', options: ['sombre', 'confuse', 'noire'], correctIndex: 1, explanation: 'Pour une règle, le contraire de « claire » (compréhensible) est « confuse ».' },
          { id: 'q2', prompt: 'Quel est le contraire de « tolérant » ?', options: ['intolérant', 'imtolérant', 'détolérant'], correctIndex: 0, explanation: 'Préfixe in- devant t → intolérant.' },
          { id: 'q3', prompt: 'Quel est le contraire de « loyal » ?', options: ['illoyal', 'déloyal', 'maloyal'], correctIndex: 1, explanation: 'Préfixe dé- → déloyal.' },
        ],
      },
      {
        id: 'lex-rev-2-ex-4',
        type: 'classement',
        title: 'Synonymes ou antonymes ?',
        instruction: 'Indique si chaque paire rassemble des synonymes ou des antonymes.',
        difficulty: 2,
        categories: [
          { id: 'syn', label: 'Synonymes (sens proche)' },
          { id: 'ant', label: 'Antonymes (sens contraire)' },
        ],
        items: [
          { id: 'c1', text: 'soutenir / aider', categoryId: 'syn', explanation: 'Sens proche.' },
          { id: 'c2', text: 'solidarité / égoïsme', categoryId: 'ant', explanation: 'Sens contraire.' },
          { id: 'c3', text: 'respect / irrespect', categoryId: 'ant', explanation: 'Contraire par préfixe ir-.' },
          { id: 'c4', text: 'apaiser / calmer', categoryId: 'syn', explanation: 'Sens proche.' },
          { id: 'c5', text: 'vérité / mensonge', categoryId: 'ant', explanation: 'Sens contraire.' },
          { id: 'c6', text: 'camarade / copain', categoryId: 'syn', explanation: 'Sens proche.' },
        ],
      },
      {
        id: 'lex-rev-2-ex-5',
        type: 'correction',
        title: 'Corriger les préfixes d’antonymes',
        instruction: 'Corrige l’antonyme mal formé.',
        difficulty: 3,
        items: [
          { id: 'cr1', sentenceBefore: 'Il ne faut pas rester ', wrongOrBaseSegment: 'inpoli', sentenceAfter: ' avec ses camarades.', hint: 'Règle du m, b, p !', acceptedAnswers: ['impoli'], explanation: 'Devant « p », in- devient im- : impoli.' },
          { id: 'cr2', sentenceBefore: 'C’est une attitude ', wrongOrBaseSegment: 'inresponsable', sentenceAfter: ' de partager une rumeur.', hint: 'Devant r, in- devient ir-.', acceptedAnswers: ['irresponsable'], explanation: 'ir + responsable = irresponsable.' },
          { id: 'cr3', sentenceBefore: 'Ce règlement est ', wrongOrBaseSegment: 'inlégal', sentenceAfter: ' ? Non, il est juste !', hint: 'Devant l, in- devient il-.', acceptedAnswers: ['illégal'], explanation: 'il + légal = illégal.' },
        ],
      },
    ],
  },
  {
    id: 'lex-49',
    domainId: 'lexique',
    numberLabel: '49',
    sectionTitle: 'Mieux s’exprimer',
    title: 'Les indicateurs de temps et de lieu',
    shortDescription:
      'Enrichir un récit avec des indicateurs de temps (d’abord, soudain, autrefois, aussitôt) et de lieu (au fond, à gauche, près du banc) pour guider le lecteur.',
    badge: {
      id: 'badge-lex-49',
      title: 'Guide de l’Espace et du Temps',
      subtitle: 'Indicateurs de temps et de lieu maîtrisés',
      icon: 'compass',
    },
    lesson: {
      introSituation: {
        contextLabel: 'Situer son récit · Où et Quand ?',
        text: '« Ce matin-là, au fond de la cour, Paul regardait ses chaussures. Soudain, juste à côté de lui, Inès s’assit. »',
        observation:
          'Grâce aux indicateurs de temps (« Ce matin-là », « Soudain ») et de lieu (« au fond de la cour », « juste à côté de lui »), le lecteur imagine immédiatement la scène !',
      },
      sections: [
        {
          heading: '1. Les indicateurs de temps (chronologie)',
          explanation: 'Ils organisent les étapes d’un récit du début à la fin :',
          bullets: [
            'Début / passé : autrefois, un matin, au début, tout d’abord.',
            'Enchaînement / soudaineté : ensuite, puis, pendant ce temps, soudain, tout à coup, aussitôt.',
            'Fin : enfin, finalement, depuis ce jour.',
          ],
        },
        {
          heading: '2. Les indicateurs de lieu (espace)',
          explanation: 'Ils situent précisément les personnages et les objets : devant, derrière, au milieu de, à l’entrée, au loin, tout près de, sous le préau.',
        },
      ],
      visual: {
        type: 'comparison',
        title: 'Boîte à outils pour situer une scène',
        columns: [
          { heading: 'Indicateurs de temps', subtitle: 'Quand ? Dans quel ordre ?', examples: ['D’abord, ensuite, enfin', 'Soudain, aussitôt', 'Depuis ce jour'], accent: 'teal' },
          { heading: 'Indicateurs de lieu', subtitle: 'Où ? Dans quelle direction ?', examples: ['Au milieu de la cour', 'Tout près du banc', 'En face de l’entrée'], accent: 'magenta' },
        ],
      },
      callouts: [
        { kind: 'retenir', title: 'À retenir', content: 'Varier les indicateurs évite de répéter « et puis… et puis… et après… » dans tes rédactions !' },
        { kind: 'astuce', title: 'Rôle grammatical', content: 'Dans une phrase, les indicateurs de temps et de lieu sont très souvent des compléments circonstanciels (CCT / CCL).' },
      ],
    },
    exercises: [
      {
        id: 'lex-49-ex-1',
        type: 'classement',
        title: 'Indicateur de temps ou indicateur de lieu ?',
        instruction: 'Classe chaque expression dans la bonne catégorie.',
        difficulty: 1,
        categories: [
          { id: 'temps', label: 'Indicateur de temps' },
          { id: 'lieu', label: 'Indicateur de lieu' },
        ],
        items: [
          { id: 'c1', text: 'au fond du couloir', categoryId: 'lieu', explanation: 'Situe dans l’espace.' },
          { id: 'c2', text: 'tout à coup', categoryId: 'temps', explanation: 'Indique un moment soudain.' },
          { id: 'c3', text: 'autrefois', categoryId: 'temps', explanation: 'Situe dans le passé.' },
          { id: 'c4', text: 'en face du préau', categoryId: 'lieu', explanation: 'Situe dans l’espace.' },
          { id: 'c5', text: 'depuis ce jour', categoryId: 'temps', explanation: 'Indique la durée depuis un moment.' },
          { id: 'c6', text: 'tout près de la porte', categoryId: 'lieu', explanation: 'Situe dans l’espace.' },
        ],
      },
      {
        id: 'lex-49-ex-2',
        type: 'texte_trous',
        title: 'Compléter un récit avec les bons indicateurs',
        instruction: 'Choisis l’indicateur de temps ou de lieu adapté au sens.',
        difficulty: 1,
        mode: 'choices',
        items: [
          { id: 't1', before: '', after: ', le nouvel élève n’osait pas entrer dans le jeu.', choices: ['Au début', 'Enfin', 'En face'], acceptedAnswers: ['Au début'], explanation: 'Indique le commencement de l’histoire.' },
          { id: 't2', before: 'Il restait assis ', after: ' du mur de la cour.', choices: ['aussitôt', 'le long', 'hier'], acceptedAnswers: ['le long'], explanation: 'Indicateur de lieu : « le long du mur ».' },
          { id: 't3', before: '', after: ', Samia lui lança le ballon avec un grand sourire.', choices: ['Soudain', 'Autrefois', 'Derrière'], acceptedAnswers: ['Soudain'], explanation: 'Marque le déclenchement de l’action.' },
          { id: 't4', before: '', after: ', ils jouent ensemble à chaque récréation.', choices: ['Depuis ce jour', 'Avant', 'Au loin'], acceptedAnswers: ['Depuis ce jour'], explanation: 'Indique la situation finale durable.' },
        ],
      },
      {
        id: 'lex-49-ex-3',
        type: 'ordre',
        title: 'Remettre un récit dans l’ordre chronologique',
        instruction: 'Aide-toi des indicateurs de temps pour remettre les étapes dans le bon ordre.',
        difficulty: 2,
        items: [
          {
            id: 'o1',
            prompt: 'Chronologie d’une médiation réussie :',
            correctOrder: ['D’abord, deux élèves se disputent dans la cour.', 'Ensuite, la médiatrice les invite dans un coin calme.', 'Puis, chacun explique son ressenti sans crier.', 'Enfin, ils trouvent une solution et retournent jouer.'],
            explanation: 'D’abord → Ensuite → Puis → Enfin.',
          },
          {
            id: 'o2',
            prompt: 'Chronologie d’un accueil bienveillant :',
            correctOrder: ['Ce matin-là, Noa arrive dans sa nouvelle école.', 'Pendant la pause, il hésite devant le terrain.', 'Aussitôt, Léo lui propose une place dans son équipe.', 'Désormais, Noa se sent pleinement intégré.'],
            explanation: 'Ce matin-là → Pendant la pause → Aussitôt → Désormais.',
          },
          {
            id: 'o3',
            prompt: 'Chronologie d’une affiche contre le harcèlement :',
            correctOrder: ['La veille, la classe choisit ses slogans.', 'Le lendemain matin, les groupes dessinent ensemble.', 'À midi, les affiches sèchent sur les tables.', 'L’après-midi, elles décorent le hall de l’école.'],
            explanation: 'La veille → Le lendemain matin → À midi → L’après-midi.',
          },
        ],
      },
      {
        id: 'lex-49-ex-4',
        type: 'identification',
        title: 'Repérer les indicateurs de lieu et de temps',
        instruction: 'Clique sur les mots de l’indicateur demandé.',
        difficulty: 2,
        sentences: [
          { id: 's1', prompt: 'Clique sur l’indicateur de lieu :', tokens: ['Les', 'élèves', 'discutent', 'près', 'du', 'banc.'], targetIndices: [3, 4, 5], explanation: '« près du banc » situe l’action dans l’espace.' },
          { id: 's2', prompt: 'Clique sur l’indicateur de temps :', tokens: ['Le', 'lendemain,', 'toute', 'la', 'classe', 'l’accueille.'], targetIndices: [0, 1], explanation: '« Le lendemain, » situe dans le temps.' },
          { id: 's3', prompt: 'Clique sur l’indicateur de lieu :', tokens: ['Au', 'milieu', 'de', 'la', 'salle,', 'nous', 'formons', 'un', 'cercle.'], targetIndices: [0, 1, 2, 3, 4], explanation: '« Au milieu de la salle, » indique le lieu.' },
        ],
      },
      {
        id: 'lex-49-ex-5',
        type: 'association',
        title: 'Remplacer « et après » par un indicateur plus précis',
        instruction: 'Associe chaque idée au meilleur indicateur de temps.',
        difficulty: 3,
        leftHeader: 'Ce que je veux exprimer',
        rightHeader: 'Indicateur précis',
        pairs: [
          { id: 'p1', left: 'Un événement qui arrive tout de suite', right: 'Aussitôt', explanation: 'Marque l’immédiateté.' },
          { id: 'p2', left: 'Deux actions en même temps', right: 'Pendant ce temps', explanation: 'Marque la simultanéité.' },
          { id: 'p3', left: 'Un changement qui va durer', right: 'Désormais', explanation: 'À partir de maintenant.' },
          { id: 'p4', left: 'La toute dernière étape', right: 'Finalement', explanation: 'Conclut le récit.' },
        ],
      },
    ],
  },
  {
    id: 'lex-50',
    domainId: 'lexique',
    numberLabel: '50',
    sectionTitle: 'Mieux s’exprimer',
    title: 'Construction d’un arbre-outil — Rédaction d’un récit fantastique',
    shortDescription:
      'Construire un arbre-outil de vocabulaire (noms, verbes, adjectifs, indicateurs) pour rédiger un court récit fantastique où la bienveillance triomphe.',
    badge: {
      id: 'badge-lex-50',
      title: 'Conteur du Fantastique',
      subtitle: 'Arbre-outil récit fantastique maîtrisé',
      icon: 'spark',
    },
    lesson: {
      introSituation: {
        contextLabel: 'Atelier arbre-outil · Récit fantastique',
        text: '« Dans une cour ordinaire, un banc de bois se mit soudain à briller dès qu’un élève vint réconforter un camarade isolé… »',
        observation:
          'Dans un récit fantastique, un élément étrange ou magique surgit dans le monde réel ! Un arbre-outil rassemble tous les mots précis par classe grammaticale avant d’écrire.',
      },
      sections: [
        {
          heading: '1. Qu’est-ce qu’un arbre-outil de vocabulaire ?',
          explanation:
            'Avant de rédiger un récit, on dessine un arbre-outil autour d’un thème : le tronc porte le thème, et chaque branche regroupe des mots précis (noms, verbes, adjectifs, indicateurs de temps/lieu).',
        },
        {
          heading: '2. Les ingrédients du récit fantastique',
          explanation: 'Pour créer le mystère, associe un décor réel (l’école, la bibliothèque) à un phénomène étrange (une lumière douce, un livre qui murmure, une ombre qui disparaît grâce au courage).',
        },
      ],
      visual: {
        type: 'word_tree',
        title: 'Arbre-outil : le récit fantastique bienveillant',
        root: 'Récit fantastique',
        rootLabel: 'Thème de l’arbre-outil',
        branches: [
          { word: 'Noms (mystère)', detail: 'lueur, murmure, prodige, ombre, talisman' },
          { word: 'Verbes (surgir)', detail: 'scintiller, frissonner, apparaître, s’illuminer' },
          { word: 'Adjectifs (ambiance)', detail: 'étrange, lumineux, mystérieux, rassurant' },
          { word: 'Indicateurs', detail: 'tout à coup, au crépuscule, au fond de la cour' },
        ],
      },
      callouts: [
        { kind: 'retenir', title: 'À retenir', content: 'Un bon arbre-outil classe toujours les mots par NATURE (noms, verbes, adjectifs, indicateurs) pour t’aider à construire des phrases riches !' },
        { kind: 'astuce', title: 'Créer le contraste', content: 'Commence par un moment tout à fait ordinaire à l’imparfait, puis utilise « Soudain » + un verbe du fantastique au passé simple !' },
      ],
    },
    exercises: [
      {
        id: 'lex-50-ex-1',
        type: 'classement',
        title: 'Construire les branches de l’arbre-outil',
        instruction: 'Range chaque mot du récit fantastique sur la bonne branche de l’arbre.',
        difficulty: 1,
        categories: [
          { id: 'nom', label: 'Branche Noms' },
          { id: 'verbe', label: 'Branche Verbes' },
          { id: 'adj', label: 'Branche Adjectifs' },
        ],
        items: [
          { id: 'c1', text: 'une lueur', categoryId: 'nom', explanation: 'Nom commun féminin.' },
          { id: 'c2', text: 'scintiller', categoryId: 'verbe', explanation: 'Verbe à l’infinitif (briller légèrement).' },
          { id: 'c3', text: 'mystérieux', categoryId: 'adj', explanation: 'Adjectif qualificatif.' },
          { id: 'c4', text: 'un prodige', categoryId: 'nom', explanation: 'Nom commun masculin (fait extraordinaire).' },
          { id: 'c5', text: 'frissonner', categoryId: 'verbe', explanation: 'Verbe d’action.' },
          { id: 'c6', text: 'lumineux', categoryId: 'adj', explanation: 'Adjectif qualificatif.' },
        ],
      },
      {
        id: 'lex-50-ex-2',
        type: 'association',
        title: 'Préciser le sens des mots du fantastique',
        instruction: 'Relie chaque mot de l’arbre-outil à sa définition.',
        difficulty: 1,
        leftHeader: 'Mot de l’arbre-outil',
        rightHeader: 'Définition',
        pairs: [
          { id: 'p1', left: 'une lueur', right: 'une faible lumière douce', explanation: 'Lumière discrète.' },
          { id: 'p2', left: 'un prodige', right: 'un événement extraordinaire', explanation: 'Phénomène merveilleux.' },
          { id: 'p3', left: 's’évanouir (ombre)', right: 'disparaître peu à peu', explanation: 'S’effacer doucement.' },
          { id: 'p4', left: 'stupéfait', right: 'très étonné, surpris', explanation: 'Synonyme d’émerveillé / sidéré.' },
        ],
      },
      {
        id: 'lex-50-ex-3',
        type: 'texte_trous',
        title: 'Enrichir un début de récit fantastique',
        instruction: 'Complète ce récit avec les mots précis de l’arbre-outil.',
        difficulty: 2,
        mode: 'choices',
        items: [
          { id: 't1', before: 'Au fond de la bibliothèque, un vieux livre ', after: ' d’une lumière dorée.', choices: ['scintillait', 'mangeait', 'criait'], acceptedAnswers: ['scintillait'], explanation: 'Verbe précis exprimant une lumière douce.' },
          { id: 't2', before: '', after: ', une voix bienveillante murmura le prénom du nouvel élève.', choices: ['Tout à coup', 'Hier soir', 'Jamais'], acceptedAnswers: ['Tout à coup'], explanation: 'Indicateur de soudaineté typique du fantastique.' },
          { id: 't3', before: 'Devant ce ', after: ', Paul et Maya échangèrent un regard rassuré.', choices: ['prodige', 'cahier', 'cartable'], acceptedAnswers: ['prodige'], explanation: '« prodige » désigne un événement extraordinaire.' },
        ],
      },
      {
        id: 'lex-50-ex-4',
        type: 'qcm',
        title: 'Repérer ce qui rend un récit fantastique',
        instruction: 'Choisis la meilleure réponse pour préparer ta rédaction.',
        difficulty: 2,
        questions: [
          { id: 'q1', prompt: 'Comment démarre souvent un récit fantastique ?', options: ['Dans un lieu quotidien et réaliste (comme l’école)', 'Avec une liste de courses', 'Par un calcul mathématique'], correctIndex: 0, explanation: 'Le fantastique fait surgir l’étrange au cœur du réel.' },
          { id: 'q2', prompt: 'Quel adjectif crée le mieux une atmosphère étrange ?', options: ['ordinaire', 'mystérieux', 'habituel'], correctIndex: 1, explanation: '« mystérieux » évoque l’inconnu.' },
          { id: 'q3', prompt: 'Quel temps utilise-t-on pour l’événement étrange qui surgit ?', options: ['Le passé simple (ex. : apparut)', 'L’impératif'], correctIndex: 0, explanation: 'Le passé simple marque l’événement soudain.' },
        ],
      },
      {
        id: 'lex-50-ex-5',
        type: 'ecriture_guidee',
        title: 'Atelier d’écriture : un court récit fantastique solidaire',
        instruction: 'Utilise les mots de ton arbre-outil pour imaginer un objet magique dans l’école qui aide un élève isolé à se faire des amis.',
        difficulty: 3,
        scenario: 'Dans la cour de ton école, un banc ou un cahier se met soudain à briller d’une lueur étrange chaque fois qu’un élève fait preuve de bienveillance.',
        choiceSteps: [
          {
            id: 'st1',
            prompt: 'Étape 1 : Quel indicateur choisis-tu pour faire surgir l’événement fantastique ?',
            options: [
              { label: '« Soudain, au fond de la cour… »', isAppropriate: true, feedback: 'Parfait ! Tu associes un indicateur de soudaineté et un lieu précis.' },
              { label: '« Et puis voilà… »', isAppropriate: false, feedback: 'Utilise plutôt un indicateur précis comme « Soudain » ou « Tout à coup ».' },
            ],
          },
          {
            id: 'st2',
            prompt: 'Étape 2 : Quel effet positif a ton objet mystérieux ?',
            options: [
              { label: 'Il éclaire l’élève isolé et invite les autres à venir lui parler.', isAppropriate: true, feedback: 'Super idée ! L’imaginaire fantastique met en valeur la solidarité.' },
              { label: 'Il punit méchamment toute la classe.', isAppropriate: false, feedback: 'Privilégions un dénouement positif et bienveillant.' },
            ],
          },
        ],
        writingPrompt: 'Écris 2 ou 3 phrases de récit fantastique en utilisant au moins un mot de l’arbre-outil (soudain, lueur, étrange, mystérieux, scintiller, prodige, ami, cour…) :',
        starterChips: [
          'Ce matin-là, au fond de la cour,',
          'Soudain, une lueur mystérieuse',
          'se mit à scintiller près du banc.',
          'Émerveillés, les camarades vinrent aussitôt aider leur ami.',
        ],
        checks: [
          { id: 'c1', label: 'Commencer par une majuscule', type: 'capital_start', hint: 'Pense à la majuscule au début de ta phrase.' },
          { id: 'c2', label: 'Terminer par un point (. ! ou ?)', type: 'punctuation', hint: 'Ajoute une ponctuation finale.' },
          { id: 'c3', label: 'Écrire au moins 12 mots', type: 'min_words', value: 12, hint: 'Développe un peu ton récit (12 mots minimum).' },
          { id: 'c4', label: 'Utiliser au moins un mot de l’arbre-outil fantastique', type: 'contains_any', value: ['soudain', 'lueur', 'mystérieu', 'étrange', 'scintill', 'prodige', 'magi', 'lumière', 'brill'], hint: 'Ajoute un mot comme « soudain », « lueur », « mystérieux » ou « scintiller ».' },
        ],
        modelExample: 'Ce matin-là, au fond de la cour, Paul restait seul sur le banc. Soudain, une lueur mystérieuse se mit à scintiller autour de lui. Émerveillés par ce prodige, ses camarades s’approchèrent pour l’inviter à jouer.',
      },
    ],
  },
  {
    id: 'lex-51',
    domainId: 'lexique',
    numberLabel: '51',
    sectionTitle: 'La dérivation',
    title: 'Les familles de mots',
    shortDescription:
      'Reconnaître le radical commun d’une famille de mots, repérer les intrus et utiliser la famille pour comprendre le sens ou l’orthographe.',
    badge: {
      id: 'badge-lex-51',
      title: 'Jardinier des Familles de Mots',
      subtitle: 'Familles de mots maîtrisées',
      icon: 'leaf',
    },
    lesson: {
      introSituation: {
        contextLabel: 'Un même tronc, plusieurs branches !',
        text: '« Respect, respecter, respectueux, respectueusement, irrespect : tous ces mots partagent le même radical “respect” ! »',
        observation:
          'Une famille de mots rassemble tous les mots formés à partir d’un même radical et partageant une idée commune.',
      },
      sections: [
        {
          heading: '1. Radical identique ET lien de sens obligatoire',
          explanation:
            'Attention aux faux amis ! Pour appartenir à la même famille, deux mots doivent avoir le même radical ET un rapport de sens :',
          bullets: [
            'Même famille : ami, amitié, amical, amicalement (tous liés au lien d’amitié).',
            'Faux ami (intrus) : « amidon » commence par « ami- », mais n’a aucun rapport avec l’amitié !',
          ],
        },
        {
          heading: '2. Le radical peut légèrement varier',
          explanation:
            'Parfois le radical change un peu selon son origine latine : cœur / courage / encourager · fleur / floral · mer / marin.',
        },
      ],
      visual: {
        type: 'word_tree',
        title: 'Famille du radical « respect »',
        root: 'RESPECT',
        rootLabel: 'Radical commun',
        branches: [
          { word: 'respecter', detail: 'Verbe (action)' },
          { word: 'respectueux', detail: 'Adjectif (+ suffixe -ueux)' },
          { word: 'respectueusement', detail: 'Adverbe (+ -ment)' },
          { word: 'irrespect', detail: 'Nom contraire (préfixe ir-)' },
        ],
      },
      callouts: [
        { kind: 'retenir', title: 'À retenir', content: 'Une famille de mots contient des mots de classes grammaticales différentes : noms, verbes, adjectifs et adverbes !' },
        { kind: 'astuce', title: 'Aide précieuse en orthographe', content: 'Connaître la famille de mots aide à orthographier les lettres muettes (grand → grandir ; respect → respecter).' },
      ],
    },
    exercises: [
      {
        id: 'lex-51-ex-1',
        type: 'qcm',
        title: 'Chasser l’intrus de la famille',
        instruction: 'Repère le seul mot qui N’appartient PAS à la même famille (attention aux faux amis !).',
        difficulty: 1,
        questions: [
          { id: 'q1', prompt: 'Famille de « ami » : ami, amical, amitié, amidon', options: ['amical', 'amitié', 'amidon'], correctIndex: 2, explanation: '« amidon » (substance végétale) n’a aucun lien de sens avec ami !' },
          { id: 'q2', prompt: 'Famille de « calme » : calmer, calmement, calmar, accalmie', options: ['calmer', 'calmar', 'accalmie'], correctIndex: 1, explanation: '« calmar » est un animal marin : aucun rapport avec le calme.' },
          { id: 'q3', prompt: 'Famille de « terre » : terrain, enterrer, terreur, terrestre', options: ['terrain', 'terreur', 'terrestre'], correctIndex: 1, explanation: '« terreur » vient de la peur, pas de la terre !' },
        ],
      },
      {
        id: 'lex-51-ex-2',
        type: 'classement',
        title: 'Regrouper les mots par famille',
        instruction: 'Classe chaque mot dans sa vraie famille.',
        difficulty: 1,
        categories: [
          { id: 'courage', label: 'Famille de COURAGE' },
          { id: 'parler', label: 'Famille de PAROLE' },
        ],
        items: [
          { id: 'c1', text: 'encourager', categoryId: 'courage', explanation: 'Donner du courage.' },
          { id: 'c2', text: 'parler', categoryId: 'parler', explanation: 'Verbe de la famille de parole.' },
          { id: 'c3', text: 'découragement', categoryId: 'courage', explanation: 'Perte de courage.' },
          { id: 'c4', text: 'pourparlers', categoryId: 'parler', explanation: 'Discussions pour trouver un accord.' },
          { id: 'c5', text: 'courageusement', categoryId: 'courage', explanation: 'Adverbe de la famille de courage.' },
          { id: 'c6', text: 'parleur', categoryId: 'parler', explanation: 'Celui qui parle.' },
        ],
      },
      {
        id: 'lex-51-ex-3',
        type: 'texte_trous',
        title: 'Compléter la famille avec le bon mot',
        instruction: 'Écris un mot de la même famille correspondant à la classe grammaticale demandée.',
        difficulty: 2,
        mode: 'input',
        items: [
          { id: 't1', before: 'Famille de « solidaire » → le nom féminin : la ', after: '.', hint: 'solidar...', acceptedAnswers: ['solidarité'], explanation: 'solidaire → la solidarité.' },
          { id: 't2', before: 'Famille de « tolérance » → l’adjectif masculin : ', after: '.', hint: 'tolér...', acceptedAnswers: ['tolérant'], explanation: 'tolérance → tolérant.' },
          { id: 't3', before: 'Famille de « secours » → le verbe : ', after: '.', hint: 'secour...', acceptedAnswers: ['secourir'], explanation: 'secours → secourir.' },
        ],
      },
      {
        id: 'lex-51-ex-4',
        type: 'association',
        title: 'Relier les mots au radical variable',
        instruction: 'Associe chaque mot courant au mot savant de la même famille.',
        difficulty: 2,
        leftHeader: 'Mot courant',
        rightHeader: 'Même famille (radical variable)',
        pairs: [
          { id: 'p1', left: 'cœur', right: 'cordial (chaleureux)', explanation: 'Du latin cor (cœur).' },
          { id: 'p2', left: 'frère', right: 'fraternité', explanation: 'Du latin frater (frère).' },
          { id: 'p3', left: 'école', right: 'scolaire', explanation: 'Du latin schola (école).' },
          { id: 'p4', left: 'voix', right: 'vocal', explanation: 'Du latin vox (voix).' },
        ],
      },
      {
        id: 'lex-51-ex-5',
        type: 'vrai_faux',
        title: 'Vrai ou faux sur les familles de mots',
        instruction: 'Indique si chaque affirmation est vraie ou fausse.',
        difficulty: 3,
        items: [
          { id: 'vf1', statement: '« Écolier », « école » et « scolaire » appartiennent à la même famille.', isTrue: true, explanation: 'Vrai ! Même origine et même sens autour de l’école.' },
          { id: 'vf2', statement: '« Paix » et « pays » appartiennent à la même famille parce qu’ils commencent par pa-.', isTrue: false, explanation: 'Faux ! Aucun lien de sens : pa- seul n’est pas un radical commun.' },
          { id: 'vf3', statement: 'Tous les mots d’une même famille ont obligatoirement la même classe grammaticale.', isTrue: false, explanation: 'Faux ! On y trouve des noms, des verbes, des adjectifs et des adverbes.' },
        ],
      },
    ],
  },
  {
    id: 'lex-52',
    domainId: 'lexique',
    numberLabel: '52',
    sectionTitle: 'La dérivation',
    title: 'Construction d’un arbre-outil — Rédaction d’un récit mythologique',
    shortDescription:
      'Construire un arbre-outil de mots dérivés et mythologiques (héros, épreuve, courage, protecteur) pour rédiger un court épisode mythologique.',
    badge: {
      id: 'badge-lex-52',
      title: 'Aède Mythologique',
      subtitle: 'Arbre-outil récit mythologique maîtrisé',
      icon: 'star',
    },
    lesson: {
      introSituation: {
        contextLabel: 'Atelier arbre-outil · Récit mythologique',
        text: '« Dans l’Antiquité, une jeune héroïne préféra la ruse et l’entraide à la violence pour surmonter une redoutable épreuve. »',
        observation:
          'Les récits mythologiques racontent les aventures de héros et d’héroïnes qui surmontent des épreuves grâce au courage, à la sagesse et à la solidarité.',
      },
      sections: [
        {
          heading: '1. Enrichir son arbre-outil grâce aux familles de mots',
          explanation:
            'Dans un récit mythologique, une seule famille de mots te donne plusieurs outils prêts à l’emploi : héros / héroïne / héroïque · courage / courageux / encourager · protéger / protection / protecteur.',
        },
        {
          heading: '2. Le vocabulaire propre à la mythologie',
          explanation:
            'Noms (divinité, oracle, labyrinthe, épreuve, bouclier), adjectifs (intrépide, sage, loyal, redoutable) et verbes (affronter, franchir, triompher, délivrer).',
        },
      ],
      visual: {
        type: 'word_tree',
        title: 'Arbre-outil : le récit mythologique',
        root: 'Héros & Sagesse',
        rootLabel: 'Cœur du récit',
        branches: [
          { word: 'Famille de « héros »', detail: 'héros, héroïne, héroïque, héroïsme' },
          { word: 'Famille de « protéger »', detail: 'protéger, protecteur, protection' },
          { word: 'Noms mythologiques', detail: 'épreuve, oracle, labyrinthe, cité, bouclier' },
          { word: 'Adjectifs', detail: 'intrépide, sage, loyal, solidaire' },
        ],
      },
      callouts: [
        { kind: 'retenir', title: 'À retenir', content: 'Dans la mythologie, les vrais héros ne gagnent pas seulement par la force : la ruse, l’écoute (comme Ulysse ou Ariane) et l’entraide sont leurs plus grandes qualités !' },
        { kind: 'astuce', title: 'Raconter au passé', content: 'Utilise le passé simple (« franchit », « décida », « aida ») et l’imparfait (« régnait », « brillait »).' },
      ],
    },
    exercises: [
      {
        id: 'lex-52-ex-1',
        type: 'association',
        title: 'Connaître les mots clés de la mythologie',
        instruction: 'Relie chaque mot mythologique à sa définition.',
        difficulty: 1,
        leftHeader: 'Mot mythologique',
        rightHeader: 'Signification',
        pairs: [
          { id: 'p1', left: 'intrépide', right: 'qui ne recule pas devant le danger', explanation: 'Synonyme de très courageux.' },
          { id: 'p2', left: 'un oracle', right: 'un message ou conseil des dieux', explanation: 'Prédiction dans l’Antiquité.' },
          { id: 'p3', left: 'un labyrinthe', right: 'un réseau complexe de couloirs', explanation: 'Célèbre mythe du fil d’Ariane.' },
          { id: 'p4', left: 'triompher', right: 'remporter la victoire sur une épreuve', explanation: 'Réussir avec brio.' },
        ],
      },
      {
        id: 'lex-52-ex-2',
        type: 'classement',
        title: 'Remplir les branches de l’arbre mythologique',
        instruction: 'Classe les mots dérivés selon leur classe grammaticale.',
        difficulty: 1,
        categories: [
          { id: 'nom', label: 'Noms' },
          { id: 'adj', label: 'Adjectifs' },
          { id: 'verbe', label: 'Verbes' },
        ],
        items: [
          { id: 'c1', text: 'héroïsme', categoryId: 'nom', explanation: 'Nom masculin (famille de héros).' },
          { id: 'c2', text: 'héroïque', categoryId: 'adj', explanation: 'Adjectif qualificatif.' },
          { id: 'c3', text: 'délivrer', categoryId: 'verbe', explanation: 'Verbe du 1er groupe.' },
          { id: 'c4', text: 'sagesse', categoryId: 'nom', explanation: 'Nom féminin (famille de sage).' },
          { id: 'c5', text: 'loyal', categoryId: 'adj', explanation: 'Adjectif (fidèle, honnête).' },
          { id: 'c6', text: 'affronter', categoryId: 'verbe', explanation: 'Verbe du 1er groupe.' },
        ],
      },
      {
        id: 'lex-52-ex-3',
        type: 'texte_trous',
        title: 'Compléter un épisode mythologique avec la dérivation',
        instruction: 'Complète avec le mot dérivé qui convient.',
        difficulty: 2,
        mode: 'choices',
        items: [
          { id: 't1', before: 'Grâce au fil d’Ariane, le jeune ', after: ' retrouva la sortie du labyrinthe.', choices: ['héros', 'héroïque', 'héroïsme'], acceptedAnswers: ['héros'], explanation: 'Nom masculin singulier : héros.' },
          { id: 't2', before: 'La déesse Athéna accorda sa ', after: ' aux voyageurs solidaires.', choices: ['protéger', 'protection', 'protecteur'], acceptedAnswers: ['protection'], explanation: 'Nom féminin après « sa » : protection.' },
          { id: 't3', before: 'Son acte ', after: ' sauva toute la cité.', choices: ['héros', 'héroïque', 'héroïne'], acceptedAnswers: ['héroïque'], explanation: 'Adjectif qualifiant « acte » : héroïque.' },
        ],
      },
      {
        id: 'lex-52-ex-4',
        type: 'vrai_faux',
        title: 'Vrai ou faux sur le récit mythologique',
        instruction: 'Indique si chaque affirmation est vraie ou fausse.',
        difficulty: 2,
        items: [
          { id: 'vf1', statement: '« Héros », « héroïne » et « héroïque » appartiennent à la même famille de mots.', isTrue: true, explanation: 'Vrai !' },
          { id: 'vf2', statement: 'Dans un récit mythologique, l’entraide entre deux personnages (comme Ariane et Thésée) peut permettre de vaincre une épreuve.', isTrue: true, explanation: 'Vrai !' },
          { id: 'vf3', statement: 'L’adjectif « loyal » signifie « qui trahit ses amis ».', isTrue: false, explanation: 'Faux ! « loyal » signifie fidèle, juste et honnête.' },
        ],
      },
      {
        id: 'lex-52-ex-5',
        type: 'ecriture_guidee',
        title: 'Atelier d’écriture : un court épisode mythologique d’entraide',
        instruction: 'Rédige 2 à 3 phrases où un héros ou une héroïne surmonte une épreuve grâce à la sagesse et à l’entraide.',
        difficulty: 3,
        scenario: 'Dans la Grèce antique, un jeune héros est perdu devant une épreuve difficile. Une amie sage lui tend un fil d’or ou un précieux conseil pour l’aider.',
        choiceSteps: [
          {
            id: 'st1',
            prompt: 'Étape 1 : Quelle qualité permet à tes personnages de réussir ?',
            options: [
              { label: 'La sagesse, le courage et l’entraide.', isAppropriate: true, feedback: 'Excellent choix, fidèle aux grands mythes antiques !' },
              { label: 'Se moquer du voyageur perdu.', isAppropriate: false, feedback: 'Un vrai héros mythologique fait preuve de noblesse et de loyauté.' },
            ],
          },
          {
            id: 'st2',
            prompt: 'Étape 2 : Quels temps conviennent à ton récit mythologique ?',
            options: [
              { label: 'L’imparfait et le passé simple.', isAppropriate: true, feedback: 'Exact ! Ce sont les temps classiques du récit.' },
              { label: 'Uniquement l’impératif.', isAppropriate: false, feedback: 'Pour raconter une histoire, on préfère le passé simple et l’imparfait.' },
            ],
          },
        ],
        writingPrompt: 'Rédige ton court passage mythologique en employant au moins un mot de ton arbre-outil (héros, héroïne, sagesse, épreuve, labyrinthe, protection, intrépide, triompher) :',
        starterChips: [
          'Autrefois, une héroïne intrépide',
          'affronta une redoutable épreuve.',
          'Grâce à la sagesse et à l’entraide de son ami,',
          'elle triompha avec courage.',
        ],
        checks: [
          { id: 'c1', label: 'Commencer par une majuscule', type: 'capital_start', hint: 'Pense à la majuscule initiale.' },
          { id: 'c2', label: 'Terminer par un point (. ! ?)', type: 'punctuation', hint: 'Ajoute une ponctuation finale.' },
          { id: 'c3', label: 'Écrire au moins 12 mots', type: 'min_words', value: 12, hint: 'Développe en au moins 12 mots.' },
          { id: 'c4', label: 'Employer un mot de l’arbre-outil mythologique', type: 'contains_any', value: ['héros', 'héroï', 'sagesse', 'épreuve', 'labyrinthe', 'protect', 'intrépide', 'triomph', 'cité', 'oracle'], hint: 'Intègre un mot comme « héroïne », « épreuve », « sagesse » ou « triompher ».' },
        ],
        modelExample: 'Autrefois, une héroïne intrépide devait traverser un grand labyrinthe. Grâce à la sagesse et à la protection de son ami loyal, elle surmonta l’épreuve et triompha sans violence.',
      },
    ],
  },
];
