import type { ChapterDefinition } from '../types/curriculum';

export const GRAMMAIRE_FONCTIONS_1: ChapterDefinition[] = [
  {
    id: 'gram-6',
    domainId: 'grammaire',
    numberLabel: '6',
    sectionTitle: 'Les fonctions',
    title: 'Le sujet',
    shortDescription:
      'Identifier le sujet du verbe grâce à la question « Qui est-ce qui… ? » et reconnaître sa nature (GN, nom propre, pronom).',
    badge: {
      id: 'badge-gram-6',
      title: 'Détective du Sujet',
      subtitle: 'Le sujet maîtrisé',
      icon: 'compass',
    },
    lesson: {
      introSituation: {
        contextLabel: 'Observation · Une histoire d’entraide',
        text: '« Les élèves de CM2 accueillent le nouveau camarade. Ils préparent ensemble un jeu coopératif. »',
        observation:
          'Pour trouver qui fait l’action d’accueillir, on demande : « Qui est-ce qui accueille ? » → Ce sont « Les élèves de CM2 ».',
      },
      sections: [
        {
          heading: '1. Comment identifier le sujet ?',
          explanation:
            'Le sujet commande l’accord du verbe. On le repère facilement avec deux méthodes :',
          bullets: [
            'Poser la question « Qui est-ce qui + verbe ? » ou « Qu’est-ce qui + verbe ? ».',
            'Encadrer le sujet par « C’est … qui » ou « Ce sont … qui ».',
          ],
          examples: [
            {
              sentence: 'Ce sont les médiateurs qui apaisent la discussion.',
              highlight: 'les médiateurs',
              note: 'Sujet du verbe « apaisent ».',
            },
          ],
        },
        {
          heading: '2. Les différentes natures du sujet',
          explanation:
            'Le sujet n’a pas toujours la même classe grammaticale :',
          bullets: [
            'Un nom propre : « Inès soutient son voisin. »',
            'Un groupe nominal (GN) : « Toute la classe applaudit ce geste. »',
            'Un pronom personnel : « Nous respectons nos différences. »',
            'Un verbe à l’infinitif : « Écouter rassure un ami triste. »',
          ],
        },
      ],
      visual: {
        type: 'sentence_blocks',
        title: 'Le duo Sujet + Verbe',
        rows: [
          {
            label: 'Sujet GN',
            tokens: [
              { text: 'Les amis de Paul', role: 'Sujet (GN)', color: 'green' },
              { text: 'restent', role: 'Verbe conjugué', color: 'teal' },
              { text: 'près de lui.', role: 'Complément', color: 'slate' },
            ],
          },
          {
            label: 'Sujet pronom',
            tokens: [
              { text: 'Elles', role: 'Sujet (Pronom)', color: 'green' },
              { text: 'préviennent', role: 'Verbe conjugué', color: 'teal' },
              { text: 'un adulte.', role: 'Complément', color: 'slate' },
            ],
          },
        ],
      },
      callouts: [
        {
          kind: 'retenir',
          title: 'À retenir',
          content:
            'Le sujet est un constituant essentiel de la phrase : on ne peut ni le supprimer, ni le remplacer sans vérifier l’accord du verbe.',
        },
        {
          kind: 'astuce',
          title: 'Vérifier par le remplacement',
          content:
            'Remplace le sujet par « il/elle » ou « ils/elles » pour choisir immédiatement la bonne terminaison du verbe !',
        },
      ],
    },
    exercises: [
      {
        id: 'gram-6-ex-1',
        type: 'identification',
        title: 'Repérer le sujet du verbe',
        instruction: 'Clique sur tous les mots qui composent le sujet dans chaque phrase.',
        difficulty: 1,
        sentences: [
          {
            id: 's1',
            prompt: 'Qui est-ce qui encourage le groupe ?',
            tokens: ['La', 'maîtresse', 'encourage', 'chaque', 'élève.'],
            targetIndices: [0, 1],
            explanation: 'C’est « La maîtresse » qui encourage.',
          },
          {
            id: 's2',
            prompt: 'Qui est-ce qui invite Noa ?',
            tokens: ['Les', 'joueurs', 'invitent', 'Noa', 'dans', 'l’équipe.'],
            targetIndices: [0, 1],
            explanation: 'Ce sont « Les joueurs » qui invitent.',
          },
          {
            id: 's3',
            prompt: 'Qui est-ce qui refuse les moqueries ?',
            tokens: ['Nous', 'refusons', 'les', 'moqueries', 'à', 'l’école.'],
            targetIndices: [0],
            explanation: 'Le sujet est le pronom personnel « Nous ».',
          },
          {
            id: 's4',
            prompt: 'Qu’est-ce qui apaise le conflit ?',
            tokens: ['Un', 'dialogue', 'calme', 'apaise', 'le', 'conflit.'],
            targetIndices: [0, 1, 2],
            explanation: 'Le sujet est tout le GN enrichi « Un dialogue calme ».',
          },
        ],
      },
      {
        id: 'gram-6-ex-2',
        type: 'classement',
        title: 'Identifier la nature du sujet',
        instruction: 'Classe chaque sujet souligné selon sa nature grammaticale.',
        difficulty: 1,
        categories: [
          { id: 'gn', label: 'Groupe nominal' },
          { id: 'np', label: 'Nom propre' },
          { id: 'pr', label: 'Pronom' },
        ],
        items: [
          { id: 'c1', text: 'SAMIA écoute son amie.', categoryId: 'np', explanation: '« Samia » est un nom propre.' },
          { id: 'c2', text: 'LE NOUVEL ÉLÈVE sourit.', categoryId: 'gn', explanation: '« Le nouvel élève » est un groupe nominal.' },
          { id: 'c3', text: 'VOUS partagez les ballons.', categoryId: 'pr', explanation: '« Vous » est un pronom personnel.' },
          { id: 'c4', text: 'TOM aide sa voisine.', categoryId: 'np', explanation: '« Tom » est un nom propre.' },
          { id: 'c5', text: 'CES PAROLES rassurent.', categoryId: 'gn', explanation: '« Ces paroles » est un groupe nominal.' },
          { id: 'c6', text: 'ILS préviennent le directeur.', categoryId: 'pr', explanation: '« Ils » est un pronom personnel.' },
        ],
      },
      {
        id: 'gram-6-ex-3',
        type: 'qcm',
        title: 'Choisir le bon pronom de remplacement',
        instruction: 'Par quel pronom personnel peux-tu remplacer le sujet de chaque phrase ?',
        difficulty: 2,
        questions: [
          {
            id: 'q1',
            prompt: '« Ma sœur et moi » préparons une affiche sur le respect.',
            options: ['ils', 'nous', 'vous', 'elles'],
            correctIndex: 1,
            explanation: '« … et moi » se remplace toujours par « nous ».',
          },
          {
            id: 'q2',
            prompt: '« Léo et toi » accueillez les plus petits.',
            options: ['ils', 'nous', 'vous', 'tu'],
            correctIndex: 2,
            explanation: '« … et toi » se remplace toujours par « vous ».',
          },
          {
            id: 'q3',
            prompt: '« L’entraide et la politesse » rendent la cour agréable.',
            options: ['elle', 'il', 'elles', 'ils'],
            correctIndex: 2,
            explanation: 'Deux noms féminins coordonnés → « elles ».',
          },
        ],
      },
      {
        id: 'gram-6-ex-4',
        type: 'texte_trous',
        title: 'Accorder le verbe avec son sujet',
        instruction: 'Complète avec le sujet qui correspond à la terminaison du verbe.',
        difficulty: 2,
        mode: 'choices',
        items: [
          {
            id: 't1',
            before: '',
            after: ' rassurent leur camarade inquiète.',
            choices: ['La déléguée', 'Les déléguées', 'Tu'],
            acceptedAnswers: ['Les déléguées'],
            explanation: '« rassurent » (-ent) exige un sujet à la 3e personne du pluriel.',
          },
          {
            id: 't2',
            before: '',
            after: ' écoutes toujours avec bienveillance.',
            choices: ['Tu', 'Il', 'Nous'],
            acceptedAnswers: ['Tu'],
            explanation: 'La terminaison -es correspond à « Tu ».',
          },
          {
            id: 't3',
            before: '',
            after: ' organisons une semaine de la fraternité.',
            choices: ['Les élèves', 'Nous', 'Vous'],
            acceptedAnswers: ['Nous'],
            explanation: 'La terminaison -ons correspond à « Nous ».',
          },
        ],
      },
      {
        id: 'gram-6-ex-5',
        type: 'vrai_faux',
        title: 'Vrai ou faux sur le sujet',
        instruction: 'Indique si chaque affirmation est vraie ou fausse.',
        difficulty: 3,
        items: [
          {
            id: 'vf1',
            statement: 'Dans « Partager son jeu crée de belles amitiés », le sujet du verbe « crée » est l’infinitif « Partager son jeu ».',
            isTrue: true,
            explanation: 'Vrai ! Qu’est-ce qui crée de belles amitiés ? « Partager son jeu ».',
          },
          {
            id: 'vf2',
            statement: 'Le sujet est toujours le tout premier mot de la phrase.',
            isTrue: false,
            explanation: 'Faux ! Un complément peut se placer avant le sujet (« Chaque matin, Léo salue sa classe. »).',
          },
          {
            id: 'vf3',
            statement: 'Un sujet peut être composé de plusieurs mots dans un groupe nominal.',
            isTrue: true,
            explanation: 'Vrai ! Exemple : « Tous les élèves de notre école ».',
          },
        ],
      },
    ],
  },
  {
    id: 'gram-7',
    domainId: 'grammaire',
    numberLabel: '7',
    sectionTitle: 'Les fonctions',
    title: 'Le sujet : cas particuliers',
    shortDescription:
      'Repérer le sujet lorsqu’il est inversé (après le verbe), éloigné du verbe, partagé par plusieurs verbes ou composé de plusieurs noms.',
    badge: {
      id: 'badge-gram-7',
      title: 'Maître des Sujets Pièges',
      subtitle: 'Cas particuliers du sujet maîtrisés',
      icon: 'star',
    },
    lesson: {
      introSituation: {
        contextLabel: 'Enquête grammaticale · Sujets cachés !',
        text: '« Dans la cour résonnent les rires des enfants. Maya, très attentive aux autres, écoute son amie et la réconforte. »',
        observation:
          'Dans la 1re phrase, le sujet « les rires des enfants » est placé APRÈS le verbe ! Dans la 2e, « Maya » est éloigné du verbe et commande DEUX verbes (« écoute » et « réconforte »).',
      },
      sections: [
        {
          heading: '1. Le sujet inversé (placé après le verbe)',
          explanation:
            'Le sujet peut se trouver après le verbe dans trois situations fréquentes en CM2 :',
          bullets: [
            'Dans une phrase interrogative : « Viens-tu jouer avec nous ? »',
            'Dans une incise de dialogue : « Merci beaucoup ! répondit Paul. »',
            'Après un complément de lieu en tête de phrase : « Près du préau discutent deux amies. »',
          ],
        },
        {
          heading: '2. Sujet éloigné, sujet commun et sujets multiples',
          explanation:
            'Garde toujours le réflexe de poser la question « Qui est-ce qui… ? » :',
          bullets: [
            'Sujet séparé du verbe par un pronom écran ou un groupe : « Les élèves, malgré la pluie, jouent ensemble. » / « La directrice les écoute. » (sujet = La directrice, pas « les » !).',
            'Un même sujet pour plusieurs verbes : « Noa sourit, salue sa voisine et ouvre son cahier. »',
            'Plusieurs sujets pour un seul verbe : « Emma et Lucas préparent le débat. » → verbe au pluriel !',
          ],
        },
      ],
      visual: {
        type: 'sentence_blocks',
        title: 'Les 3 pièges du sujet à déjouer',
        rows: [
          {
            label: 'Sujet inversé',
            tokens: [
              { text: 'Dans la salle', role: 'Lieu', color: 'slate' },
              { text: 'entrent', role: 'Verbe (pluriel)', color: 'teal' },
              { text: 'les délégués.', role: 'Sujet inversé', color: 'green' },
            ],
          },
          {
            label: 'Pronom écran',
            tokens: [
              { text: 'L’enseignante', role: 'Sujet (sing.)', color: 'green' },
              { text: 'les', role: 'Pronom écran (COD)', color: 'coral' },
              { text: 'rassure.', role: 'Verbe (sing.)', color: 'teal' },
            ],
          },
        ],
      },
      callouts: [
        {
          kind: 'attention',
          title: 'Attention au pronom écran !',
          content:
            'Dans « Le maître les félicite », c’est « Le maître » qui félicite (singulier) : « les » est un pronom complément, pas le sujet !',
        },
        {
          kind: 'retenir',
          title: 'À retenir',
          content:
            'Dans un sujet avec complément du nom (« Le groupe des élèves avance »), le verbe s’accorde avec le nom noyau (« Le groupe » → singulier).',
        },
      ],
    },
    exercises: [
      {
        id: 'gram-7-ex-1',
        type: 'identification',
        title: 'Débusquer le sujet inversé',
        instruction: 'Clique sur le sujet (placé après le verbe !) dans chaque phrase.',
        difficulty: 1,
        sentences: [
          {
            id: 's1',
            prompt: 'Qui est-ce qui arrive ?',
            tokens: ['Dans', 'le', 'couloir', 'arrivent', 'les', 'médiateurs.'],
            targetIndices: [4, 5],
            explanation: 'Ce sont « les médiateurs » qui arrivent (sujet inversé).',
          },
          {
            id: 's2',
            prompt: 'Qui est-ce qui répond ?',
            tokens: ['« Oui,', 'avec', 'plaisir ! »', 'répondit', 'Clara.'],
            targetIndices: [4],
            explanation: 'Dans cette incise de dialogue, le sujet inversé est « Clara ».',
          },
          {
            id: 's3',
            prompt: 'Qui est-ce qui joue ?',
            tokens: ['Sous', 'le', 'préau', 'jouent', 'trois', 'amis.'],
            targetIndices: [4, 5],
            explanation: 'Le sujet inversé est « trois amis ».',
          },
        ],
      },
      {
        id: 'gram-7-ex-2',
        type: 'qcm',
        title: 'Déjouer le pronom écran et le sujet éloigné',
        instruction: 'Trouve le véritable sujet du verbe souligné.',
        difficulty: 2,
        questions: [
          {
            id: 'q1',
            prompt: '« La directrice les ÉCOUTE avec attention. » Qui est le sujet de « écoute » ?',
            options: ['les', 'La directrice', 'attention'],
            correctIndex: 1,
            explanation: 'Qui est-ce qui écoute ? « La directrice » ! « les » est un pronom écran (COD).',
          },
          {
            id: 'q2',
            prompt: '« Les amis de Léo, très solidaires, L’AIDENT chaque jour. » Quel est le sujet de « aident » ?',
            options: ['Léo', 'l’', 'Les amis de Léo'],
            correctIndex: 2,
            explanation: 'Ce sont « Les amis de Léo » qui aident (pluriel → aident).',
          },
          {
            id: 'q3',
            prompt: '« Le groupe des délégués PRÉPARE la réunion. » Avec quel nom noyau s’accorde « prépare » ?',
            options: ['délégués', 'groupe', 'réunion'],
            correctIndex: 1,
            explanation: 'C’est « Le groupe » (singulier) qui prépare.',
          },
        ],
      },
      {
        id: 'gram-7-ex-3',
        type: 'texte_trous',
        title: 'Accorder le verbe malgré le piège',
        instruction: 'Choisis la forme verbale qui s’accorde avec le vrai sujet.',
        difficulty: 2,
        mode: 'choices',
        items: [
          {
            id: 't1',
            before: 'Près du banc ',
            after: ' deux camarades souriants.',
            choices: ['discute', 'discutent'],
            acceptedAnswers: ['discutent'],
            explanation: 'Sujet inversé pluriel « deux camarades souriants » → discutent.',
          },
          {
            id: 't2',
            before: 'Samia les ',
            after: ' à rejoindre le jeu.',
            choices: ['invite', 'invitent'],
            acceptedAnswers: ['invite'],
            explanation: 'Le sujet est « Samia » (singulier), pas « les » → invite.',
          },
          {
            id: 't3',
            before: 'Nora et son frère ',
            after: ' toujours les plus jeunes.',
            choices: ['protège', 'protègent'],
            acceptedAnswers: ['protègent'],
            explanation: 'Deux sujets coordonnés par « et » → pluriel : protègent.',
          },
          {
            id: 't4',
            before: 'Le chef d’équipe ',
            after: ' le ballon à tout le monde.',
            choices: ['passe', 'passent'],
            acceptedAnswers: ['passe'],
            explanation: 'Le noyau du sujet est « Le chef » (singulier) → passe.',
          },
        ],
      },
      {
        id: 'gram-7-ex-4',
        type: 'classement',
        title: 'Reconnaître le cas particulier du sujet',
        instruction: 'Indique quel cas particulier est illustré par chaque phrase.',
        difficulty: 2,
        categories: [
          { id: 'inv', label: 'Sujet inversé' },
          { id: 'mult', label: 'Plusieurs sujets / verbes' },
          { id: 'ecr', label: 'Sujet éloigné / pronom écran' },
        ],
        items: [
          { id: 'c1', text: '« Viens ici ! » lança Adam.', categoryId: 'inv', explanation: '« Adam » est placé après le verbe.' },
          { id: 'c2', text: 'Tom et Inès organisent le tournoi.', categoryId: 'mult', explanation: 'Deux sujets pour un seul verbe.' },
          { id: 'c3', text: 'La maîtresse les félicite.', categoryId: 'ecr', explanation: 'Le pronom « les » sépare sujet et verbe.' },
          { id: 'c4', text: 'Sur le mur brillent nos affiches.', categoryId: 'inv', explanation: '« nos affiches » est placé après le verbe.' },
          { id: 'c5', text: 'Paul s’assoit, respire et sourit.', categoryId: 'mult', explanation: 'Un même sujet commande trois verbes.' },
          { id: 'c6', text: 'Léo, depuis lundi, aide Noa.', categoryId: 'ecr', explanation: '« depuis lundi » éloigne le sujet du verbe.' },
        ],
      },
      {
        id: 'gram-7-ex-5',
        type: 'correction',
        title: 'Corriger les accords pièges',
        instruction: 'Corrige le verbe mal accordé en repérant d’abord le vrai sujet.',
        difficulty: 3,
        items: [
          {
            id: 'cr1',
            sentenceBefore: 'Le surveillant les ',
            wrongOrBaseSegment: 'rassurent',
            sentenceAfter: ' immédiatement.',
            hint: 'Qui est-ce qui rassure ? Le surveillant (singulier).',
            acceptedAnswers: ['rassure'],
            explanation: 'Le sujet est « Le surveillant » (singulier) → rassure.',
          },
          {
            id: 'cr2',
            sentenceBefore: 'Dans la classe ',
            wrongOrBaseSegment: 'règne',
            sentenceAfter: ' la joie et le calme.',
            hint: 'Sujet inversé multiple : « la joie et le calme ».',
            acceptedAnswers: ['règnent'],
            explanation: 'Deux sujets inversés → pluriel : règnent.',
          },
          {
            id: 'cr3',
            sentenceBefore: 'Elle les ',
            wrongOrBaseSegment: 'encouragent',
            sentenceAfter: ' avant l’exposé.',
            hint: 'Le sujet est « Elle », pas « les ».',
            acceptedAnswers: ['encourage'],
            explanation: 'Sujet « Elle » → encourage.',
          },
        ],
      },
    ],
  },
  {
    id: 'gram-8',
    domainId: 'grammaire',
    numberLabel: '8',
    sectionTitle: 'Les fonctions',
    title: 'Les fonctions de l’adjectif : épithète et attribut',
    shortDescription:
      'Distinguer l’adjectif épithète (dans le GN, collé au nom) de l’adjectif attribut du sujet (séparé par un verbe d’état).',
    badge: {
      id: 'badge-gram-8',
      title: 'As de l’Épithète et l’Attribut',
      subtitle: 'Fonctions de l’adjectif maîtrisées',
      icon: 'spark',
    },
    lesson: {
      introSituation: {
        contextLabel: 'Deux places, deux fonctions !',
        text: '« Une élève courageuse intervient. Son camarade devient calme. »',
        observation:
          '« courageuse » fait partie du groupe nominal à côté de « élève » (épithète). « calme » est séparé du sujet par le verbe d’état « devient » (attribut du sujet).',
      },
      sections: [
        {
          heading: '1. L’adjectif épithète',
          explanation:
            'L’adjectif épithète est placé directement à côté du nom qu’il qualifie (avant ou après), à l’intérieur du groupe nominal. On peut souvent le supprimer sans rendre la phrase incorrecte :',
          examples: [
            { sentence: 'Un petit mot gentil aide beaucoup.', highlight: 'petit · gentil (épithètes)' },
          ],
        },
        {
          heading: '2. L’adjectif attribut du sujet',
          explanation:
            'L’adjectif attribut du sujet est relié au sujet par un verbe d’état (être, paraître, sembler, devenir, rester, demeurer, avoir l’air). Il est essentiel : on ne peut pas le supprimer !',
          examples: [
            { sentence: 'Les élèves semblent soulagés.', highlight: 'soulagés (attribut du sujet)' },
          ],
        },
      ],
      visual: {
        type: 'comparison',
        title: 'Épithète ou Attribut du sujet ?',
        columns: [
          {
            heading: 'Épithète',
            subtitle: 'Dans le GN, collé au nom',
            examples: [
              'une amie fidèle',
              'des paroles rassurantes',
              'Supprimable sans casser la phrase',
            ],
            accent: 'green',
          },
          {
            heading: 'Attribut du sujet',
            subtitle: 'Après un verbe d’état',
            examples: [
              'Cette amie reste fidèle.',
              'Ses paroles sont rassurantes.',
              'Impossible à supprimer',
            ],
            accent: 'amber',
          },
        ],
      },
      callouts: [
        {
          kind: 'retenir',
          title: 'À retenir',
          content:
            'Qu’il soit épithète ou attribut du sujet, l’adjectif s’accorde toujours en genre et en nombre avec le nom ou le sujet qu’il qualifie.',
        },
        {
          kind: 'astuce',
          title: 'Le test du verbe « être »',
          content:
            'Pour repérer un verbe d’état (sembler, paraître, devenir, rester…), vérifie si tu peux le remplacer par « être » : « Il paraît rassuré » = « Il est rassuré » → attribut !',
        },
      ],
    },
    exercises: [
      {
        id: 'gram-8-ex-1',
        type: 'classement',
        title: 'Épithète ou attribut du sujet ?',
        instruction: 'Classe chaque adjectif en MAJUSCULES selon sa fonction dans la phrase.',
        difficulty: 1,
        categories: [
          { id: 'epi', label: 'Adjectif épithète' },
          { id: 'att', label: 'Attribut du sujet' },
        ],
        items: [
          { id: 'c1', text: 'Une classe SOLIDAIRE protège chacun.', categoryId: 'epi', explanation: 'Collé au nom « classe » dans le GN.' },
          { id: 'c2', text: 'Notre classe reste SOLIDAIRE.', categoryId: 'att', explanation: 'Placé après le verbe d’état « reste ».' },
          { id: 'c3', text: 'Paul semble SOULAGÉ après l’échange.', categoryId: 'att', explanation: 'Placé après le verbe d’état « semble ».' },
          { id: 'c4', text: 'Un geste BIENVEILLANT change la journée.', categoryId: 'epi', explanation: 'Collé au nom « geste ».' },
          { id: 'c5', text: 'Ces remarques sont INJUSTES.', categoryId: 'att', explanation: 'Relié au sujet par le verbe « sont ».' },
          { id: 'c6', text: 'Les NOUVEAUX élèves visitent la salle.', categoryId: 'epi', explanation: 'Placé juste avant le nom « élèves ».' },
        ],
      },
      {
        id: 'gram-8-ex-2',
        type: 'identification',
        title: 'Repérer l’adjectif attribut du sujet',
        instruction: 'Clique uniquement sur l’adjectif attribut du sujet dans chaque phrase.',
        difficulty: 1,
        sentences: [
          {
            id: 's1',
            prompt: 'Clique sur l’attribut du sujet :',
            tokens: ['Ce', 'jeune', 'camarade', 'paraît', 'timide.'],
            targetIndices: [4],
            explanation: '« timide » est attribut après « paraît » ; « jeune » est épithète.',
          },
          {
            id: 's2',
            prompt: 'Clique sur l’attribut du sujet :',
            tokens: ['Les', 'bonnes', 'idées', 'deviennent', 'utiles.'],
            targetIndices: [4],
            explanation: '« utiles » est attribut après « deviennent » ; « bonnes » est épithète.',
          },
          {
            id: 's3',
            prompt: 'Clique sur l’attribut du sujet :',
            tokens: ['Notre', 'grande', 'cour', 'reste', 'accueillante.'],
            targetIndices: [4],
            explanation: '« accueillante » est attribut après « reste ».',
          },
        ],
      },
      {
        id: 'gram-8-ex-3',
        type: 'qcm',
        title: 'Bien distinguer les deux fonctions',
        instruction: 'Réponds précisément aux questions sur l’épithète et l’attribut.',
        difficulty: 2,
        questions: [
          {
            id: 'q1',
            prompt: 'Dans « Le nouvel élève a l’air confiant », quelle est la fonction de « confiant » ?',
            options: ['Épithète', 'Attribut du sujet', 'Complément du nom'],
            correctIndex: 1,
            explanation: '« avoir l’air » est une locution verbale d’état → « confiant » est attribut du sujet.',
          },
          {
            id: 'q2',
            prompt: 'Dans la même phrase (« Le nouvel élève a l’air confiant »), quelle est la fonction de « nouvel » ?',
            options: ['Épithète', 'Attribut du sujet', 'Sujet'],
            correctIndex: 0,
            explanation: '« nouvel » est collé au nom « élève » dans le GN → épithète.',
          },
          {
            id: 'q3',
            prompt: 'Peut-on supprimer l’adjectif attribut du sujet dans « Maya est courageuse » ?',
            options: ['Oui, la phrase garde un sens complet', 'Non, la phrase devient incomplète'],
            correctIndex: 1,
            explanation: '« Maya est. » n’a pas de sens : l’attribut du sujet est essentiel.',
          },
        ],
      },
      {
        id: 'gram-8-ex-4',
        type: 'texte_trous',
        title: 'Transformer une épithète en attribut du sujet',
        instruction: 'Complète la seconde phrase en transformant l’adjectif épithète en attribut bien accordé.',
        difficulty: 2,
        mode: 'input',
        items: [
          {
            id: 't1',
            before: 'Une attitude respectueuse → Cette attitude est ',
            after: '.',
            hint: 'Féminin singulier',
            acceptedAnswers: ['respectueuse'],
            explanation: 'Attribut du sujet féminin singulier « Cette attitude » → respectueuse.',
          },
          {
            id: 't2',
            before: 'Des enfants rassurés → Ces enfants semblent ',
            after: '.',
            hint: 'Masculin pluriel',
            acceptedAnswers: ['rassurés'],
            explanation: 'Attribut du sujet masculin pluriel « Ces enfants » → rassurés.',
          },
          {
            id: 't3',
            before: 'Des paroles apaisantes → Tes paroles demeurent ',
            after: '.',
            hint: 'Féminin pluriel',
            acceptedAnswers: ['apaisantes'],
            explanation: 'Attribut du sujet féminin pluriel « Tes paroles » → apaisantes.',
          },
        ],
      },
      {
        id: 'gram-8-ex-5',
        type: 'vrai_faux',
        title: 'Vrai ou faux : épithète et attribut',
        instruction: 'Indique si chaque affirmation grammaticale est vraie ou fausse.',
        difficulty: 3,
        items: [
          {
            id: 'vf1',
            statement: 'Dans « Les délégués choisissent un slogan clair », « clair » est attribut du sujet.',
            isTrue: false,
            explanation: 'Faux ! « choisir » n’est pas un verbe d’état : « clair » est épithète du nom « slogan ».',
          },
          {
            id: 'vf2',
            statement: 'Un même groupe nominal peut contenir deux adjectifs épithètes.',
            isTrue: true,
            explanation: 'Vrai ! Exemple : « un grand sourire sincère ».',
          },
          {
            id: 'vf3',
            statement: 'Dans « Elle devient attentive », « attentive » est attribut du sujet « Elle ».',
            isTrue: true,
            explanation: 'Vrai ! « devenir » est un verbe d’état.',
          },
        ],
      },
    ],
  },
  {
    id: 'gram-9',
    domainId: 'grammaire',
    numberLabel: '9',
    sectionTitle: 'Les fonctions',
    title: 'Le complément du nom',
    shortDescription:
      'Repérer et construire un complément du nom (CDN) introduit par une préposition (de, à, en, sans, pour…) pour enrichir un nom.',
    badge: {
      id: 'badge-gram-9',
      title: 'Orfèvre du Complément du Nom',
      subtitle: 'Complément du nom maîtrisé',
      icon: 'bridge',
    },
    lesson: {
      introSituation: {
        contextLabel: 'Préciser un nom · Dans l’école',
        text: '« La boîte à idées de la classe rassemble des messages sans moquerie. »',
        observation:
          'Les groupes « à idées », « de la classe » et « sans moquerie » commencent par une préposition et apportent une précision à un nom : ce sont des compléments du nom.',
      },
      sections: [
        {
          heading: '1. Comment reconnaître le complément du nom ?',
          explanation:
            'Le complément du nom (CDN) fait partie du groupe nominal. Il est toujours placé APRÈS le nom noyau et introduit par une préposition (de, d’, du, des, à, au, en, sans, avec, pour…) :',
          bullets: [
            'Il peut être formé d’un nom (« une histoire d’amitié »), d’un GN (« la cour de notre école ») ou d’un verbe à l’infinitif (« la joie de jouer »).',
            'Contrairement à l’adjectif, il peut souvent être supprimé sans casser la phrase, mais il ne s’accorde pas avec le nom noyau.',
          ],
        },
        {
          heading: '2. Ne pas confondre CDN et COI',
          explanation:
            'Pose-toi toujours la question : « Ce groupe complète-t-il un NOM ou un VERBE ? »',
          examples: [
            { sentence: 'J’aime le cahier de Clara.', highlight: 'de Clara → complète le NOM cahier (CDN)' },
            { sentence: 'Je parle de Clara.', highlight: 'de Clara → complète le VERBE parle (COI)' },
          ],
        },
      ],
      visual: {
        type: 'sentence_blocks',
        title: 'Structure du complément du nom',
        rows: [
          {
            label: 'CDN avec nom',
            tokens: [
              { text: 'La charte', role: 'Nom noyau', color: 'green' },
              { text: 'du', role: 'Préposition + art.', color: 'coral' },
              { text: 'respect', role: 'Complément du nom', color: 'magenta' },
            ],
          },
          {
            label: 'CDN avec infinitif',
            tokens: [
              { text: 'Le courage', role: 'Nom noyau', color: 'green' },
              { text: 'de', role: 'Préposition', color: 'coral' },
              { text: 'parler', role: 'Complément du nom', color: 'magenta' },
            ],
          },
        ],
      },
      callouts: [
        {
          kind: 'retenir',
          title: 'À retenir',
          content:
            'Le complément du nom se trouve TOUJOURS à l’intérieur du groupe nominal, juste après le nom qu’il précise.',
        },
        {
          kind: 'astuce',
          title: 'Remplacer un adjectif par un CDN',
          content:
            'On peut souvent passer de l’un à l’autre : « un geste amical » (adjectif) ↔ « un geste d’amitié » (complément du nom).',
        },
      ],
    },
    exercises: [
      {
        id: 'gram-9-ex-1',
        type: 'identification',
        title: 'Repérer le complément du nom',
        instruction: 'Clique sur tous les mots du complément du nom (préposition comprise) dans chaque phrase.',
        difficulty: 1,
        sentences: [
          {
            id: 's1',
            prompt: 'Repère le complément du nom « banc » :',
            tokens: ['Le', 'banc', 'de', 'l’amitié', 'aide', 'les', 'élèves.'],
            targetIndices: [2, 3],
            explanation: '« de l’amitié » précise le nom « banc ».',
          },
          {
            id: 's2',
            prompt: 'Repère le complément du nom « boîte » :',
            tokens: ['Nous', 'ouvrons', 'la', 'boîte', 'à', 'messages.'],
            targetIndices: [4, 5],
            explanation: '« à messages » précise le nom « boîte ».',
          },
          {
            id: 's3',
            prompt: 'Repère le complément du nom « courage » :',
            tokens: ['Elle', 'a', 'le', 'courage', 'd’intervenir.'],
            targetIndices: [4],
            explanation: '« d’intervenir » (préposition d’ + infinitif) complète le nom « courage ».',
          },
        ],
      },
      {
        id: 'gram-9-ex-2',
        type: 'association',
        title: 'Transformer un adjectif en complément du nom',
        instruction: 'Associe chaque groupe nominal avec adjectif à son équivalent avec complément du nom.',
        difficulty: 1,
        leftHeader: 'Avec adjectif',
        rightHeader: 'Avec complément du nom',
        pairs: [
          { id: 'p1', left: 'un geste amical', right: 'un geste d’amitié', explanation: 'amical ↔ d’amitié.' },
          { id: 'p2', left: 'une cour scolaire', right: 'une cour d’école', explanation: 'scolaire ↔ d’école.' },
          { id: 'p3', left: 'un moment matinal', right: 'un moment du matin', explanation: 'matinal ↔ du matin.' },
          { id: 'p4', left: 'un conseil paternel', right: 'un conseil de père', explanation: 'paternel ↔ de père.' },
        ],
      },
      {
        id: 'gram-9-ex-3',
        type: 'classement',
        title: 'Complément du nom ou complément du verbe (COI) ?',
        instruction: 'Regarde bien si le groupe en MAJUSCULES complète un nom ou un verbe.',
        difficulty: 2,
        categories: [
          { id: 'cdn', label: 'Complément du nom (CDN)' },
          { id: 'coi', label: 'Complément du verbe (COI)' },
        ],
        items: [
          { id: 'c1', text: 'Je relis le message DE NORA.', categoryId: 'cdn', explanation: 'Complète le nom « message ».' },
          { id: 'c2', text: 'Je parle DE NORA avec fierté.', categoryId: 'coi', explanation: 'Complète le verbe « parle ».' },
          { id: 'c3', text: 'Elle offre un dessin À SON AMI.', categoryId: 'coi', explanation: 'Complète le verbe « offre ».' },
          { id: 'c4', text: 'Voici une table À DESSIN.', categoryId: 'cdn', explanation: 'Complète le nom « table ».' },
          { id: 'c5', text: 'Le directeur DE L’ÉCOLE écoute.', categoryId: 'cdn', explanation: 'Complète le nom « directeur ».' },
          { id: 'c6', text: 'Ils pensent À LEUR CAMARADE.', categoryId: 'coi', explanation: 'Complète le verbe « pensent ».' },
        ],
      },
      {
        id: 'gram-9-ex-4',
        type: 'texte_trous',
        title: 'Choisir la bonne préposition pour le CDN',
        instruction: 'Complète chaque complément du nom avec la préposition qui convient.',
        difficulty: 2,
        mode: 'choices',
        items: [
          {
            id: 't1',
            before: 'Une affiche ',
            after: ' carton coloré décore le couloir.',
            choices: ['en', 'sans', 'pour'],
            acceptedAnswers: ['en'],
            explanation: 'La préposition « en » indique la matière (« en carton »).',
          },
          {
            id: 't2',
            before: 'C’est une journée ',
            after: ' disputes ni moqueries.',
            choices: ['à', 'sans', 'en'],
            acceptedAnswers: ['sans'],
            explanation: '« sans » exprime l’absence.',
          },
          {
            id: 't3',
            before: 'Nous préparons une salle ',
            after: ' médiation.',
            choices: ['de', 'chez', 'par'],
            acceptedAnswers: ['de'],
            explanation: 'On dit « une salle de médiation ».',
          },
        ],
      },
      {
        id: 'gram-9-ex-5',
        type: 'qcm',
        title: 'Identifier le nom noyau complété',
        instruction: 'Indique quel nom précis est complété par le complément du nom entre guillemets.',
        difficulty: 3,
        questions: [
          {
            id: 'q1',
            prompt: '« Le sourire « des camarades » rassure le nouvel élève. »',
            options: ['sourire', 'élève', 'rassure'],
            correctIndex: 0,
            explanation: '« des camarades » précise de quel « sourire » il s’agit.',
          },
          {
            id: 'q2',
            prompt: '« Nous lisons la charte « du vivre-ensemble » en classe. »',
            options: ['classe', 'charte', 'lisons'],
            correctIndex: 1,
            explanation: '« du vivre-ensemble » complète le nom « charte ».',
          },
          {
            id: 'q3',
            prompt: '« Les élèves apprécient la joie « de coopérer ». »',
            options: ['élèves', 'apprécient', 'joie'],
            correctIndex: 2,
            explanation: '« de coopérer » complète le nom « joie ».',
          },
        ],
      },
    ],
  },
  {
    id: 'gram-10',
    domainId: 'grammaire',
    numberLabel: '10',
    sectionTitle: 'Les fonctions',
    title: 'Le complément d’objet direct (COD)',
    shortDescription:
      'Identifier le COD relié directement au verbe (sans préposition) grâce aux questions « qui ? » ou « quoi ? ».',
    badge: {
      id: 'badge-gram-10',
      title: 'Expert du COD',
      subtitle: 'COD maîtrisé',
      icon: 'shield',
    },
    lesson: {
      introSituation: {
        contextLabel: 'Dans la cour · Des mots qui complètent le verbe',
        text: '« Noa rassure son ami. Les délégués préparent une affiche contre le harcèlement. »',
        observation:
          'Noa rassure QUI ? « son ami ». Les délégués préparent QUOI ? « une affiche ». Ces groupes complètent directement le verbe sans préposition : ce sont des COD.',
      },
      sections: [
        {
          heading: '1. Comment trouver le COD ?',
          explanation:
            'Le complément d’objet direct (COD) est un complément essentiel du verbe : on ne peut ni le supprimer sans changer le sens, ni le déplacer librement.',
          bullets: [
            'Pose la question « Sujet + verbe + QUI ? » (pour une personne) ou « Sujet + verbe + QUOI ? » (pour une chose).',
            'Il est relié DIRECTEMENT au verbe, sans préposition.',
          ],
          examples: [
            { sentence: 'Samia écoute sa voisine.', highlight: 'sa voisine (COD)', note: 'Samia écoute QUI ?' },
            { sentence: 'Nous respectons les règles.', highlight: 'les règles (COD)', note: 'Nous respectons QUOI ?' },
          ],
        },
        {
          heading: '2. Les natures possibles du COD',
          explanation: 'Le COD peut être :',
          bullets: [
            'Un groupe nominal ou un nom propre : « Léo défend Maya. »',
            'Un pronom personnel placé avant le verbe : « Léo la défend. »',
            'Un verbe à l’infinitif : « Elle aime aider. »',
          ],
        },
      ],
      visual: {
        type: 'sentence_blocks',
        title: 'Trouver le COD en un clin d’œil',
        rows: [
          {
            label: 'Sujet + Verbe + QUI ?',
            tokens: [
              { text: 'La classe', role: 'Sujet', color: 'green' },
              { text: 'accueille', role: 'Verbe', color: 'teal' },
              { text: 'le nouvel élève.', role: 'COD (QUI ?)', color: 'amber' },
            ],
          },
          {
            label: 'Sujet + Verbe + QUOI ?',
            tokens: [
              { text: 'Nous', role: 'Sujet', color: 'green' },
              { text: 'refusons', role: 'Verbe', color: 'teal' },
              { text: 'les moqueries.', role: 'COD (QUOI ?)', color: 'amber' },
            ],
          },
        ],
      },
      callouts: [
        {
          kind: 'attention',
          title: 'Ne confonds pas COD et attribut du sujet !',
          content:
            'Après un verbe d’état (être, sembler, devenir, rester…), il n’y a JAMAIS de COD : c’est un attribut du sujet (« Paul est un ami fidèle » → attribut, pas COD).',
        },
        {
          kind: 'astuce',
          title: 'Le test de la pronominalisation',
          content:
            'Un COD groupe nominal peut être remplacé par « le, la, l’, les » devant le verbe : « Il rassure son ami » → « Il le rassure ».',
        },
      ],
    },
    exercises: [
      {
        id: 'gram-10-ex-1',
        type: 'identification',
        title: 'Repérer le COD dans la phrase',
        instruction: 'Clique sur tous les mots qui forment le COD dans chaque phrase.',
        difficulty: 1,
        sentences: [
          {
            id: 's1',
            prompt: 'Les élèves rédigent QUOI ?',
            tokens: ['Les', 'élèves', 'rédigent', 'une', 'charte', 'solidaire.'],
            targetIndices: [3, 4, 5],
            explanation: 'Les élèves rédigent QUOI ? « une charte solidaire » (COD).',
          },
          {
            id: 's2',
            prompt: 'Inès console QUI ?',
            tokens: ['Inès', 'console', 'son', 'camarade', 'dans', 'le', 'couloir.'],
            targetIndices: [2, 3],
            explanation: 'Inès console QUI ? « son camarade » (COD).',
          },
          {
            id: 's3',
            prompt: 'Nous écoutons QUI ?',
            tokens: ['Nous', 'écoutons', 'toujours', 'nos', 'camarades.'],
            targetIndices: [3, 4],
            explanation: 'Nous écoutons QUI ? « nos camarades » (COD).',
          },
        ],
      },
      {
        id: 'gram-10-ex-2',
        type: 'qcm',
        title: 'COD ou pas COD ?',
        instruction: 'Indique si le groupe entre guillemets est un COD ou une autre fonction.',
        difficulty: 2,
        questions: [
          {
            id: 'q1',
            prompt: '« Maya devient « une excellente médiatrice ». »',
            options: ['COD', 'Attribut du sujet', 'Complément de lieu'],
            correctIndex: 1,
            explanation: '« devenir » est un verbe d’état → c’est un attribut du sujet, jamais un COD !',
          },
          {
            id: 'q2',
            prompt: '« Le surveillant appelle « les deux enfants ». »',
            options: ['COD', 'Attribut du sujet', 'Sujet'],
            correctIndex: 0,
            explanation: 'Le surveillant appelle QUI ? « les deux enfants » (COD).',
          },
          {
            id: 'q3',
            prompt: '« Adam veut « partager » son jeu. »',
            options: ['Sujet', 'COD (verbe à l’infinitif)', 'Adverbe'],
            correctIndex: 1,
            explanation: 'Adam veut QUOI ? « partager » (COD à l’infinitif).',
          },
        ],
      },
      {
        id: 'gram-10-ex-3',
        type: 'association',
        title: 'Compléter chaque verbe avec un COD logique',
        instruction: 'Relie chaque début de phrase au COD qui la complète.',
        difficulty: 1,
        leftHeader: 'Sujet + Verbe',
        rightHeader: 'COD',
        pairs: [
          { id: 'p1', left: 'Nous invitons', right: 'le nouvel élève.', explanation: 'Nous invitons QUI ? le nouvel élève.' },
          { id: 'p2', left: 'Elle prépare', right: 'un exposé sur l’amitié.', explanation: 'Elle prépare QUOI ? un exposé.' },
          { id: 'p3', left: 'Vous prévenez', right: 'un adulte de confiance.', explanation: 'Vous prévenez QUI ? un adulte.' },
          { id: 'p4', left: 'Je respecte', right: 'les différences de chacun.', explanation: 'Je respecte QUOI ? les différences.' },
        ],
      },
      {
        id: 'gram-10-ex-4',
        type: 'texte_trous',
        title: 'Remplacer le COD par un pronom (le, la, l’, les)',
        instruction: 'Remplace le COD entre parenthèses par le bon pronom personnel.',
        difficulty: 2,
        mode: 'choices',
        items: [
          {
            id: 't1',
            before: 'Tom console (sa camarade). → Tom ',
            after: ' console.',
            choices: ['le', 'la', 'les'],
            acceptedAnswers: ['la'],
            explanation: '« sa camarade » est féminin singulier → « la ».',
          },
          {
            id: 't2',
            before: 'Nous accueillons (les nouveaux). → Nous ',
            after: ' accueillons.',
            choices: ['le', 'la', 'les'],
            acceptedAnswers: ['les'],
            explanation: '« les nouveaux » est pluriel → « les ».',
          },
          {
            id: 't3',
            before: 'Elle rassure (son ami). → Elle ',
            after: ' rassure.',
            choices: ['le', 'la', 'l’'],
            acceptedAnswers: ['le'],
            explanation: '« son ami » est masculin singulier devant consonne → « le ».',
          },
          {
            id: 't4',
            before: 'J’écoute (mon voisin). → Je ',
            after: 'écoute.',
            choices: ['le', 'la', 'l’'],
            acceptedAnswers: ['l’', "l'"],
            explanation: 'Devant la voyelle « é » de « écoute », « le » devient « l’ ».',
          },
        ],
      },
      {
        id: 'gram-10-ex-5',
        type: 'vrai_faux',
        title: 'Vrai ou faux sur le COD',
        instruction: 'Vérifie que tu maîtrises toutes les règles du COD.',
        difficulty: 3,
        items: [
          {
            id: 'vf1',
            statement: 'Un COD est toujours séparé du verbe par la préposition « à » ou « de ».',
            isTrue: false,
            explanation: 'Faux ! Le COD est relié DIRECTEMENT au verbe, sans préposition.',
          },
          {
            id: 'vf2',
            statement: 'Dans « Je l’aide », le pronom « l’ » est un COD.',
            isTrue: true,
            explanation: 'Vrai ! J’aide QUI ? lui/elle → « l’ » est COD.',
          },
          {
            id: 'vf3',
            statement: 'Le COD peut être déplacé au début de la phrase sans aucun changement.',
            isTrue: false,
            explanation: 'Faux ! Le COD est un complément essentiel lié au verbe, non déplaçable librement.',
          },
        ],
      },
    ],
  },
];
