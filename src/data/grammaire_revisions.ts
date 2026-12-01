import type { ChapterDefinition } from '../types/curriculum';

export const GRAMMAIRE_REVISIONS: ChapterDefinition[] = [
  {
    id: 'gram-rev-1',
    domainId: 'grammaire',
    numberLabel: 'Rév.',
    sectionTitle: 'Révisions',
    title: 'Les phrases déclarative, interrogative, impérative',
    shortDescription:
      'Reconnaître et construire les trois types de phrases selon l’intention : informer, poser une question ou donner un conseil.',
    badge: {
      id: 'badge-gram-rev-1',
      title: 'Maître des Types de Phrases',
      subtitle: 'Types de phrases maîtrisés',
      icon: 'compass',
    },
    lesson: {
      introSituation: {
        contextLabel: 'Révision · Dans la cour de récréation',
        text: '« Noa est assis seul près du banc. Veux-tu jouer avec nous ? Viens rejoindre notre équipe ! »',
        observation:
          'Ces trois phrases n’ont pas le même but : la première informe, la deuxième pose une question et la troisième propose une action.',
      },
      sections: [
        {
          heading: '1. Les trois types de phrases',
          explanation:
            'Chaque phrase appartient à un seul type, qui correspond à ce que l’on veut faire en parlant ou en écrivant :',
          bullets: [
            'La phrase déclarative donne une information ou raconte un fait. Elle se termine par un point (.) ou des points de suspension (...).',
            'La phrase interrogative pose une question. Elle se termine toujours par un point d’interrogation (?).',
            'La phrase impérative donne un ordre, un conseil ou une consigne. Son verbe n’a pas de sujet exprimé et elle se termine par un point (.) ou un point d’exclamation (!).',
          ],
          examples: [
            {
              sentence: 'Les délégués préparent la charte du respect.',
              highlight: 'Phrase déclarative',
              note: 'Elle donne une information.',
            },
            {
              sentence: 'As-tu invité le nouvel élève à notre table ?',
              highlight: 'Phrase interrogative',
              note: 'Elle pose une question.',
            },
            {
              sentence: 'Écoutons chaque camarade sans couper la parole.',
              highlight: 'Phrase impérative',
              note: 'Elle donne un conseil collectif.',
            },
          ],
        },
        {
          heading: '2. Construire une phrase interrogative ou impérative',
          explanation:
            'À l’écrit, on soigne la construction des questions et des consignes pour rester clair et poli :',
          bullets: [
            'Pour poser une question, on peut utiliser « Est-ce que… ? », un mot interrogatif (Qui, Pourquoi, Comment…) ou inverser le sujet (« Viens-tu ? »).',
            'À l’impératif, le verbe se conjugue uniquement à 3 personnes : tu (Parle), nous (Parlons), vous (Parlez).',
          ],
        },
      ],
      visual: {
        type: 'comparison',
        title: 'Les 3 types de phrases en un coup d’œil',
        columns: [
          {
            heading: 'Déclarative',
            subtitle: 'Informer / raconter (.)',
            examples: [
              'Léo aide son camarade.',
              'La classe respecte les règles.',
            ],
            accent: 'green',
          },
          {
            heading: 'Interrogative',
            subtitle: 'Poser une question (?)',
            examples: [
              'Est-ce que tu vas bien ?',
              'Pourquoi restes-tu seul ?',
            ],
            accent: 'teal',
          },
          {
            heading: 'Impérative',
            subtitle: 'Conseiller / ordonner (. ou !)',
            examples: [
              'Préviens un adulte.',
              'Soyons solidaires ensemble !',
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
            'Dans une phrase impérative, le sujet n’est jamais écrit devant le verbe : « Parle gentiment », « Entraidons-nous », « Respectez vos camarades ».',
        },
        {
          kind: 'astuce',
          title: 'Attention au point d’exclamation !',
          content:
            'Une phrase avec un point d’exclamation peut être déclarative (exclamative) ou impérative : vérifie s’il y a un sujet devant le verbe !',
        },
      ],
    },
    exercises: [
      {
        id: 'gram-rev-1-ex-1',
        type: 'qcm',
        title: 'Identifier le type de chaque phrase',
        instruction: 'Choisis le bon type pour chaque phrase tirée de la vie de classe.',
        difficulty: 1,
        questions: [
          {
            id: 'q1',
            prompt: '« Préviens tout de suite la maîtresse si quelqu’un t’embête. »',
            options: ['Phrase déclarative', 'Phrase interrogative', 'Phrase impérative'],
            correctIndex: 2,
            explanation: 'Le verbe « Préviens » est à l’impératif sans sujet exprimé : c’est un conseil, donc une phrase impérative.',
          },
          {
            id: 'q2',
            prompt: '« Est-ce que tout le monde a une équipe pour le relais ? »',
            options: ['Phrase déclarative', 'Phrase interrogative', 'Phrase impérative'],
            correctIndex: 1,
            explanation: 'Elle commence par « Est-ce que » et se termine par un point d’interrogation : c’est une phrase interrogative.',
          },
          {
            id: 'q3',
            prompt: '« Notre classe organise un atelier sur l’amitié jeudi matin. »',
            options: ['Phrase déclarative', 'Phrase interrogative', 'Phrase impérative'],
            correctIndex: 0,
            explanation: 'Elle donne une information et se termine par un point : c’est une phrase déclarative.',
          },
          {
            id: 'q4',
            prompt: '« Accueillons chaleureusement la nouvelle élève ! »',
            options: ['Phrase déclarative', 'Phrase interrogative', 'Phrase impérative'],
            correctIndex: 2,
            explanation: '« Accueillons » est conjugué à l’impératif sans pronom sujet : c’est une phrase impérative.',
          },
        ],
      },
      {
        id: 'gram-rev-1-ex-2',
        type: 'classement',
        title: 'Classer les phrases selon leur type',
        instruction: 'Range chaque phrase dans la bonne colonne.',
        difficulty: 1,
        categories: [
          { id: 'dec', label: 'Déclarative' },
          { id: 'int', label: 'Interrogative' },
          { id: 'imp', label: 'Impérative' },
        ],
        items: [
          { id: 'c1', text: 'Samia partage son goûter.', categoryId: 'dec', explanation: 'Elle informe simplement d’un fait.' },
          { id: 'c2', text: 'Comment te sens-tu aujourd’hui ?', categoryId: 'int', explanation: 'Elle pose une question avec un « ? ».' },
          { id: 'c3', text: 'Écoute ton voisin sans te moquer.', categoryId: 'imp', explanation: 'Elle donne une consigne à l’impératif.' },
          { id: 'c4', text: 'Qui veut jouer au ballon prisonnier ?', categoryId: 'int', explanation: 'Elle commence par « Qui » et finit par « ? ».' },
          { id: 'c5', text: 'Les élèves rédigent une affiche.', categoryId: 'dec', explanation: 'C’est une phrase déclarative informative.' },
          { id: 'c6', text: 'Restons unis contre les moqueries !', categoryId: 'imp', explanation: '« Restons » est à l’impératif sans sujet.' },
        ],
      },
      {
        id: 'gram-rev-1-ex-3',
        type: 'vrai_faux',
        title: 'Vrai ou faux sur les types de phrases',
        instruction: 'Indique si chaque affirmation grammaticale est vraie ou fausse.',
        difficulty: 2,
        items: [
          {
            id: 'vf1',
            statement: 'Une phrase impérative contient toujours un pronom sujet devant le verbe.',
            isTrue: false,
            explanation: 'Faux ! À l’impératif, on n’écrit jamais le sujet devant le verbe (ex. : « Aide ton camarade »).',
          },
          {
            id: 'vf2',
            statement: 'La phrase « Quelle belle entraide dans cette cour ! » est une phrase déclarative.',
            isTrue: true,
            explanation: 'Vrai ! Elle exprime un constat avec admiration (forme exclamative), ce n’est ni une question ni un ordre.',
          },
          {
            id: 'vf3',
            statement: 'On peut transformer « Tu écoutes ton camarade. » en phrase interrogative : « Écoutes-tu ton camarade ? ».',
            isTrue: true,
            explanation: 'Vrai ! L’inversion du sujet avec un trait d’union et un « ? » crée une phrase interrogative.',
          },
          {
            id: 'vf4',
            statement: 'Une phrase impérative se termine obligatoirement par un point d’exclamation.',
            isTrue: false,
            explanation: 'Faux ! Elle peut aussi se terminer par un simple point (ex. : « Parle calmement. »).',
          },
        ],
      },
      {
        id: 'gram-rev-1-ex-4',
        type: 'texte_trous',
        title: 'Compléter les questions et consignes',
        instruction: 'Choisis le mot ou la ponctuation qui convient pour respecter le type demandé.',
        difficulty: 2,
        mode: 'choices',
        items: [
          {
            id: 't1',
            before: '(Interrogative) ',
            after: ' veux-tu t’asseoir à côté de moi ?',
            choices: ['Est-ce que', 'Pourquoi', 'Viens'],
            acceptedAnswers: ['Pourquoi'],
            explanation: 'Avec l’inversion « veux-tu », on utilise un mot interrogatif comme « Pourquoi » (pas « Est-ce que »).',
          },
          {
            id: 't2',
            before: '(Impérative) ',
            after: ' toujours un adulte si un élève est embêté.',
            choices: ['Tu préviens', 'Préviens', 'Prévenir'],
            acceptedAnswers: ['Préviens'],
            explanation: 'À l’impératif, on utilise le verbe conjugué sans sujet : « Préviens ».',
          },
          {
            id: 't3',
            before: '(Interrogative) ',
            after: ' les CM2 ont préparé la journée du respect ?',
            choices: ['Est-ce que', 'Soyons', 'Quand'],
            acceptedAnswers: ['Est-ce que'],
            explanation: '« Est-ce que » permet de former une question directe sans inverser le sujet.',
          },
          {
            id: 't4',
            before: '(Impérative) ',
            after: ' gentils avec les élèves qui arrivent à l’école.',
            choices: ['Nous sommes', 'Soyons', 'Sommes-nous'],
            acceptedAnswers: ['Soyons'],
            explanation: '« Soyons » est l’impératif du verbe être à la 1re personne du pluriel.',
          },
        ],
      },
      {
        id: 'gram-rev-1-ex-5',
        type: 'ordre',
        title: 'Construire des phrases interrogatives et impératives',
        instruction: 'Remets les groupes de mots dans l’ordre pour former des phrases correctes.',
        difficulty: 3,
        items: [
          {
            id: 'o1',
            prompt: 'Construis une phrase interrogative avec inversion du sujet :',
            correctOrder: ['Veux-tu', 'rejoindre', 'notre', 'jeu de billes ?'],
            explanation: 'On place le verbe + sujet inversé (« Veux-tu ») en tête de la question.',
          },
          {
            id: 'o2',
            prompt: 'Construis une phrase impérative pour encourager l’entraide :',
            correctOrder: ['Aidons', 'les élèves', 'qui se sentent', 'isolés.'],
            explanation: 'La phrase impérative commence par le verbe sans sujet : « Aidons ».',
          },
          {
            id: 'o3',
            prompt: 'Construis une question avec « Est-ce que » :',
            correctOrder: ['Est-ce que', 'tu connais', 'le numéro', '3018 ?'],
            explanation: '« Est-ce que » est suivi du sujet « tu » puis du verbe « connais ».',
          },
        ],
      },
    ],
  },
  {
    id: 'gram-rev-2',
    domainId: 'grammaire',
    numberLabel: 'Rév.',
    sectionTitle: 'Révisions',
    title: 'Les formes négative et exclamative',
    shortDescription:
      'Transformer une phrase affirmative en phrase négative (ne… pas, ne… jamais, ne… plus) et reconnaître la forme exclamative.',
    badge: {
      id: 'badge-gram-rev-2',
      title: 'Artisan des Formes',
      subtitle: 'Formes négative et exclamative maîtrisées',
      icon: 'spark',
    },
    lesson: {
      introSituation: {
        contextLabel: 'Révision · La charte de la classe',
        text: '« Dans notre classe, on ne se moque jamais des différences. Comme c’est agréable de se sentir en sécurité ! »',
        observation:
          'La première phrase utilise « ne… jamais » pour dire non (forme négative). La seconde exprime une émotion forte avec un « ! » (forme exclamative).',
      },
      sections: [
        {
          heading: '1. La forme affirmative et la forme négative',
          explanation:
            'Chaque phrase (déclarative, interrogative ou impérative) est soit affirmative, soit négative :',
          bullets: [
            'À la forme négative, deux mots encadrent le verbe conjugué : ne… pas, ne… plus, ne… jamais, ne… rien, ne… personne.',
            'Devant une voyelle ou un h muet, « ne » devient « n’ » : « Il n’accepte pas les insultes. »',
            'Aux temps composés (passé composé), les mots de négation encadrent l’auxiliaire : « Elle n’a jamais exclu son voisin. »',
          ],
          examples: [
            {
              sentence: 'Je ne laisse personne tout seul dans la cour.',
              highlight: 'ne … personne',
              note: 'Encadre le verbe conjugué « laisse ».',
            },
            {
              sentence: 'Nous n’avons pas ri de sa maladresse.',
              highlight: 'n’ … pas',
              note: 'Encadre l’auxiliaire « avons ».',
            },
          ],
        },
        {
          heading: '2. La forme exclamative',
          explanation:
            'La forme exclamative sert à exprimer une émotion vive (joie, surprise, colère, admiration). Elle se termine par un point d’exclamation (!) et commence souvent par « Quel(le) », « Comme » ou « Que ».',
          examples: [
            {
              sentence: 'Quel courage tu as eu de le défendre !',
              highlight: 'Quel … !',
              note: 'Exprime l’admiration.',
            },
          ],
        },
      ],
      visual: {
        type: 'sentence_blocks',
        title: 'Comment placer les mots de négation ?',
        caption: 'Les deux éléments de la négation fonctionnent comme des lunettes autour du verbe conjugué.',
        rows: [
          {
            label: 'Temps simple',
            tokens: [
              { text: 'On', role: 'Sujet', color: 'slate' },
              { text: 'ne', role: 'Négation 1', color: 'coral' },
              { text: 'juge', role: 'Verbe conjugué', color: 'green' },
              { text: 'jamais', role: 'Négation 2', color: 'coral' },
              { text: 'un camarade.', role: 'Complément', color: 'teal' },
            ],
          },
          {
            label: 'Temps composé',
            tokens: [
              { text: 'Il', role: 'Sujet', color: 'slate' },
              { text: 'n’', role: 'Négation 1', color: 'coral' },
              { text: 'a', role: 'Auxiliaire', color: 'green' },
              { text: 'pas', role: 'Négation 2', color: 'coral' },
              { text: 'répété', role: 'Participe passé', color: 'amber' },
              { text: 'la rumeur.', role: 'Complément', color: 'teal' },
            ],
          },
        ],
      },
      callouts: [
        {
          kind: 'retenir',
          title: 'À retenir',
          content:
            'À l’écrit, n’oublie jamais le « ne » (ou « n’ ») même quand on ne l’entend pas bien à l’oral : « On n’entend pas » ≠ « On entend pas » !',
        },
        {
          kind: 'astuce',
          title: 'Combiner type et forme',
          content:
            'Une phrase peut être à la fois négative ET exclamative : « Ne laisse jamais un ami dans le besoin ! »',
        },
      ],
    },
    exercises: [
      {
        id: 'gram-rev-2-ex-1',
        type: 'identification',
        title: 'Repérer les mots de négation',
        instruction: 'Clique sur les DEUX mots de négation dans chaque phrase.',
        difficulty: 1,
        sentences: [
          {
            id: 's1',
            prompt: 'Repère la négation :',
            tokens: ['Nous', 'ne', 'tolérons', 'pas', 'les', 'moqueries.'],
            targetIndices: [1, 3],
            explanation: '« ne » et « pas » encadrent le verbe conjugué « tolérons ».',
          },
          {
            id: 's2',
            prompt: 'Repère la négation :',
            tokens: ['Emma', 'n’', 'oublie', 'jamais', 'de', 'dire', 'bonjour.'],
            targetIndices: [1, 3],
            explanation: '« n’ » et « jamais » forment la négation autour de « oublie ».',
          },
          {
            id: 's3',
            prompt: 'Repère la négation :',
            tokens: ['Personne', 'ne', 'doit', 'rester', 'seul', 'triste.'],
            targetIndices: [0, 1],
            explanation: '« Personne » et « ne » forment ici la négation.',
          },
          {
            id: 's4',
            prompt: 'Repère la négation :',
            tokens: ['Ils', 'n’', 'ont', 'plus', 'peur', 'de', 'parler.'],
            targetIndices: [1, 3],
            explanation: 'Au passé composé, « n’ » et « plus » encadrent l’auxiliaire « ont ».',
          },
        ],
      },
      {
        id: 'gram-rev-2-ex-2',
        type: 'classement',
        title: 'Affirmative, négative ou exclamative ?',
        instruction: 'Classe chaque phrase dans la catégorie qui correspond à sa forme principale.',
        difficulty: 1,
        categories: [
          { id: 'aff', label: 'Affirmative simple' },
          { id: 'neg', label: 'Négative' },
          { id: 'exc', label: 'Exclamative' },
        ],
        items: [
          { id: 'c1', text: 'On ne pousse pas dans les couloirs.', categoryId: 'neg', explanation: 'Contient la négation « ne… pas ».' },
          { id: 'c2', text: 'Comme cette classe est accueillante !', categoryId: 'exc', explanation: 'Commence par « Comme » et finit par « ! ».' },
          { id: 'c3', text: 'Les CM2 écoutent l’exposé de Paul.', categoryId: 'aff', explanation: 'Phrase déclarative affirmative sans exclamation.' },
          { id: 'c4', text: 'Quelle belle preuve de solidarité !', categoryId: 'exc', explanation: 'Forme exclamative introduite par « Quelle ».' },
          { id: 'c5', text: 'Tu n’as rien à craindre ici.', categoryId: 'neg', explanation: 'Contient la négation « n’… rien ».' },
          { id: 'c6', text: 'La médiatrice aide les deux groupes.', categoryId: 'aff', explanation: 'Phrase affirmative simple.' },
        ],
      },
      {
        id: 'gram-rev-2-ex-3',
        type: 'texte_trous',
        title: 'Choisir le bon adverbe de négation',
        instruction: 'Complète chaque phrase négative avec le mot qui correspond au contraire de l’indice.',
        difficulty: 2,
        mode: 'choices',
        items: [
          {
            id: 't1',
            before: '(Contraire de toujours) On ne se moque ',
            after: ' de l’accent d’un camarade.',
            choices: ['jamais', 'rien', 'plus'],
            acceptedAnswers: ['jamais'],
            explanation: 'Le contraire de « toujours » à la forme négative est « ne… jamais ».',
          },
          {
            id: 't2',
            before: '(Contraire de encore) Il ne reste ',
            after: ' seul au fond de la cour.',
            choices: ['jamais', 'plus', 'personne'],
            acceptedAnswers: ['plus'],
            explanation: 'Le contraire de « encore » à la forme négative est « ne… plus ».',
          },
          {
            id: 't3',
            before: '(Contraire de tout) Ce jeu n’a ',
            after: ' de méchant.',
            choices: ['personne', 'rien', 'jamais'],
            acceptedAnswers: ['rien'],
            explanation: 'Le contraire de « tout » est « ne… rien ».',
          },
          {
            id: 't4',
            before: '(Contraire de quelqu’un) Nous n’excluons ',
            after: ' de la partie.',
            choices: ['personne', 'rien', 'plus'],
            acceptedAnswers: ['personne'],
            explanation: 'Le contraire de « quelqu’un » est « ne… personne ».',
          },
        ],
      },
      {
        id: 'gram-rev-2-ex-4',
        type: 'correction',
        title: 'Rétablir le « ne » ou « n’ » oublié',
        instruction: 'À l’écrit, corrige le segment fautif en ajoutant « ne » ou « n’ » correctement.',
        difficulty: 2,
        items: [
          {
            id: 'cr1',
            sentenceBefore: 'On ',
            wrongOrBaseSegment: 'accepte pas',
            sentenceAfter: ' les surnoms blessants dans l’école.',
            hint: 'Devant la voyelle « a », « ne » s’élide en « n’ ».',
            acceptedAnswers: ["n'accepte pas", 'n’accepte pas'],
            explanation: 'À l’écrit, on écrit obligatoirement « On n’accepte pas ».',
          },
          {
            id: 'cr2',
            sentenceBefore: 'Tu ',
            wrongOrBaseSegment: 'dois jamais',
            sentenceAfter: ' garder un gros souci pour toi tout seul.',
            hint: 'Ajoute « ne » devant la consonne « d ».',
            acceptedAnswers: ['ne dois jamais'],
            explanation: 'Devant une consonne, on écrit « ne dois jamais ».',
          },
          {
            id: 'cr3',
            sentenceBefore: 'Elle ',
            wrongOrBaseSegment: 'a pas',
            sentenceAfter: ' hésité à soutenir son amie.',
            hint: 'Devant l’auxiliaire « a », utilise « n’ ».',
            acceptedAnswers: ["n'a pas", 'n’a pas'],
            explanation: 'On écrit « Elle n’a pas hésité ».',
          },
        ],
      },
      {
        id: 'gram-rev-2-ex-5',
        type: 'vrai_faux',
        title: 'Bien maîtriser les pièges de la négation',
        instruction: 'Indique si chaque phrase négative est correctement écrite.',
        difficulty: 3,
        items: [
          {
            id: 'vf1',
            statement: '« On n’a jamais le droit de blesser un élève. » est correctement écrite.',
            isTrue: true,
            explanation: 'Vrai ! « n’ » + « jamais » encadrent l’auxiliaire/verbe « a ».',
          },
          {
            id: 'vf2',
            statement: '« Elle a ne pas répondu aux provocations. » est correctement écrite.',
            isTrue: false,
            explanation: 'Faux ! « n’… pas » doit encadrer l’auxiliaire : « Elle n’a pas répondu ».',
          },
          {
            id: 'vf3',
            statement: '« Quelle chance d’avoir des amis fiables ! » est à la forme exclamative.',
            isTrue: true,
            explanation: 'Vrai ! Introduite par « Quelle » et terminée par un « ! ».',
          },
          {
            id: 'vf4',
            statement: '« On oublie pas d’inviter le nouvel élève. » respecte la négation à l’écrit.',
            isTrue: false,
            explanation: 'Faux ! Il manque le « n’ » : « On n’oublie pas ».',
          },
        ],
      },
    ],
  },
  {
    id: 'gram-rev-3',
    domainId: 'grammaire',
    numberLabel: 'Rév.',
    sectionTitle: 'Révisions',
    title: 'Les articles',
    shortDescription:
      'Distinguer les articles définis (le, la, l’, les), indéfinis (un, une, des) et définis contractés (au, aux, du, des).',
    badge: {
      id: 'badge-gram-rev-3',
      title: 'Gardien des Articles',
      subtitle: 'Articles définis et indéfinis maîtrisés',
      icon: 'book',
    },
    lesson: {
      introSituation: {
        contextLabel: 'Révision · Un nouveau dans la classe',
        text: '« Un élève arrive dans la classe. L’enseignante présente le garçon aux camarades du premier rang. »',
        observation:
          'D’abord on dit « un élève » (on ne le connaît pas encore), puis « le garçon » (on sait désormais de qui on parle). « aux » et « du » sont des articles contractés.',
      },
      sections: [
        {
          heading: '1. Articles indéfinis et articles définis',
          explanation:
            'Les articles sont des déterminants placés devant le nom. Ils donnent son genre (masculin/féminin) et son nombre (singulier/pluriel) :',
          bullets: [
            'Articles indéfinis (un, une, des) : on parle d’une personne ou d’une chose non encore précisée.',
            'Articles définis (le, la, l’, les) : on parle d’une personne ou d’une chose déjà connue ou unique.',
          ],
          examples: [
            {
              sentence: 'Une fille propose un jeu à la récréation.',
              highlight: 'Une / un (indéfinis) · la (défini)',
            },
          ],
        },
        {
          heading: '2. Les articles définis contractés',
          explanation:
            'Quand les prépositions « à » ou « de » rencontrent « le » ou « les », elles fusionnent en un seul mot :',
          bullets: [
            'à + le = au (« parler au directeur »)',
            'à + les = aux (« sourire aux camarades »)',
            'de + le = du (« le respect du matériel »)',
            'de + les = des (« l’écoute des élèves »)',
          ],
        },
      ],
      visual: {
        type: 'table',
        title: 'Tableau complet des articles',
        headers: ['Famille', 'Masculin singulier', 'Féminin singulier', 'Pluriel'],
        rows: [
          ['Indéfinis', 'un', 'une', 'des'],
          ['Définis', 'le, l’', 'la, l’', 'les'],
          ['Définis contractés (à +)', 'au (à + le)', 'à la / à l’', 'aux (à + les)'],
          ['Définis contractés (de +)', 'du (de + le)', 'de la / de l’', 'des (de + les)'],
        ],
      },
      callouts: [
        {
          kind: 'retenir',
          title: 'À retenir',
          content:
            'Ne confonds pas l’article « le, la, les » placé devant un NOM (« le cahier ») avec le pronom personnel placé devant un VERBE (« Je le défends »).',
        },
        {
          kind: 'astuce',
          title: 'Élision devant une voyelle',
          content:
            '« le » et « la » deviennent « l’ » devant une voyelle ou un h muet : « l’amitié », « l’histoire ».',
        },
      ],
    },
    exercises: [
      {
        id: 'gram-rev-3-ex-1',
        type: 'classement',
        title: 'Classer les articles',
        instruction: 'Range chaque groupe nominal selon l’article qu’il utilise.',
        difficulty: 1,
        categories: [
          { id: 'def', label: 'Article défini' },
          { id: 'indef', label: 'Article indéfini' },
          { id: 'cont', label: 'Article contracté' },
        ],
        items: [
          { id: 'c1', text: 'la bienveillance', categoryId: 'def', explanation: '« la » est un article défini féminin.' },
          { id: 'c2', text: 'un sourire', categoryId: 'indef', explanation: '« un » est un article indéfini masculin.' },
          { id: 'c3', text: 'au directeur', categoryId: 'cont', explanation: '« au » = à + le (article défini contracté).' },
          { id: 'c4', text: 'l’entraide', categoryId: 'def', explanation: '« l’ » est un article défini élidé.' },
          { id: 'c5', text: 'une médiation', categoryId: 'indef', explanation: '« une » est un article indéfini féminin.' },
          { id: 'c6', text: 'aux délégués', categoryId: 'cont', explanation: '« aux » = à + les (article défini contracté).' },
        ],
      },
      {
        id: 'gram-rev-3-ex-2',
        type: 'texte_trous',
        title: 'Choisir le bon article',
        instruction: 'Complète ce court récit de solidarité avec l’article qui convient.',
        difficulty: 1,
        mode: 'choices',
        items: [
          {
            id: 't1',
            before: 'Ce matin, ',
            after: ' nouvel élève est arrivé en CM2.',
            choices: ['un', 'le', 'au'],
            acceptedAnswers: ['un'],
            explanation: 'On parle de cet élève pour la première fois : article indéfini « un ».',
          },
          {
            id: 't2',
            before: 'À la récréation, ',
            after: ' garçon restait près du mur.',
            choices: ['un', 'le', 'du'],
            acceptedAnswers: ['le'],
            explanation: 'On sait maintenant de quel garçon on parle : article défini « le ».',
          },
          {
            id: 't3',
            before: 'Nora a proposé ',
            after: ' camarades de l’inviter au foot.',
            choices: ['au', 'aux', 'des'],
            acceptedAnswers: ['aux'],
            explanation: 'Proposer « à + les » camarades se contracte en « aux ».',
          },
          {
            id: 't4',
            before: 'Tout le monde a applaudi ',
            after: ' idée de Nora.',
            choices: ['la', 'l’', 'un'],
            acceptedAnswers: ['l’', "l'"],
            explanation: 'Devant la voyelle « i » de « idée », « la » devient « l’ ».',
          },
        ],
      },
      {
        id: 'gram-rev-3-ex-3',
        type: 'identification',
        title: 'Repérer les articles (et pas les pronoms !)',
        instruction: 'Clique uniquement sur les articles dans chaque phrase.',
        difficulty: 2,
        sentences: [
          {
            id: 's1',
            prompt: 'Clique sur les 2 articles :',
            tokens: ['Un', 'ami', 'écoute', 'la', 'peine', 'de', 'Sam.'],
            targetIndices: [0, 3],
            explanation: '« Un » (indéfini) et « la » (défini) précèdent les noms « ami » et « peine ».',
          },
          {
            id: 's2',
            prompt: 'Clique sur les 2 articles (attention au pronom « le ») :',
            tokens: ['Les', 'élèves', 'le', 'soutiennent', 'au', 'stade.'],
            targetIndices: [0, 4],
            explanation: '« Les » (défini) et « au » (contracté) sont des articles ; « le » devant « soutiennent » est un pronom !',
          },
          {
            id: 's3',
            prompt: 'Clique sur les 2 articles :',
            tokens: ['Elle', 'la', 'rassure', 'dans', 'le', 'couloir', 'du', 'rez-de-chaussée.'],
            targetIndices: [4, 6],
            explanation: '« le » et « du » sont des articles ; « la » devant « rassure » est un pronom.',
          },
        ],
      },
      {
        id: 'gram-rev-3-ex-4',
        type: 'association',
        title: 'Relier chaque article contracté à sa décomposition',
        instruction: 'Associe chaque phrase à la bonne décomposition de l’article souligné.',
        difficulty: 2,
        leftHeader: 'Expression',
        rightHeader: 'Décomposition',
        pairs: [
          { id: 'p1', left: 'parler AU surveillant', right: 'à + le', explanation: '« au » remplace « à le ».' },
          { id: 'p2', left: 'sourire AUX voisins', right: 'à + les', explanation: '« aux » remplace « à les ».' },
          { id: 'p3', left: 'la porte DU bureau', right: 'de + le', explanation: '« du » remplace « de le ».' },
          { id: 'p4', left: 'le cahier DES délégués', right: 'de + les', explanation: '« des » (contracté) remplace « de les ».' },
        ],
      },
      {
        id: 'gram-rev-3-ex-5',
        type: 'correction',
        title: 'Corriger les articles mal formés',
        instruction: 'Remplace chaque forme incorrecte par le bon article contracté ou élidé.',
        difficulty: 3,
        items: [
          {
            id: 'cr1',
            sentenceBefore: 'Lina raconte le problème ',
            wrongOrBaseSegment: 'à le',
            sentenceAfter: ' directeur.',
            hint: 'Contracte « à + le » en un seul mot.',
            acceptedAnswers: ['au'],
            explanation: 'On ne dit jamais « à le » mais « au ».',
          },
          {
            id: 'cr2',
            sentenceBefore: 'Elle apporte son aide ',
            wrongOrBaseSegment: 'à les',
            sentenceAfter: ' plus jeunes.',
            hint: 'Contracte « à + les ».',
            acceptedAnswers: ['aux'],
            explanation: '« à + les » se contracte toujours en « aux ».',
          },
          {
            id: 'cr3',
            sentenceBefore: 'Le respect ',
            wrongOrBaseSegment: 'de le',
            sentenceAfter: ' règlement protège chacun.',
            hint: 'Contracte « de + le ».',
            acceptedAnswers: ['du'],
            explanation: '« de + le » se contracte en « du ».',
          },
        ],
      },
    ],
  },
  {
    id: 'gram-rev-4',
    domainId: 'grammaire',
    numberLabel: 'Rév.',
    sectionTitle: 'Révisions',
    title: 'Les adverbes',
    shortDescription:
      'Reconnaître les adverbes (mots invariables qui précisent le lieu, le temps, la manière ou l’intensité) et savoir les former en -ment.',
    badge: {
      id: 'badge-gram-rev-4',
      title: 'Précis des Adverbes',
      subtitle: 'Adverbes maîtrisés',
      icon: 'feather',
    },
    lesson: {
      introSituation: {
        contextLabel: 'Révision · Parler avec calme',
        text: '« Hier, Maya a répondu calmement. Elle est vraiment courageuse et ne se fâche jamais. »',
        observation:
          'Les mots « hier », « calmement », « vraiment » et « jamais » apportent des précisions sur le temps, la manière, l’intensité ou la négation : ce sont des adverbes, et ils ne s’accordent jamais !',
      },
      sections: [
        {
          heading: '1. À quoi sert un adverbe ?',
          explanation:
            'L’adverbe est un mot invariable qui modifie ou précise le sens d’un verbe, d’un adjectif ou d’un autre adverbe :',
          bullets: [
            'Adverbes de manière : calmement, gentiment, bien, mal, vite.',
            'Adverbes de temps : aujourd’hui, hier, bientôt, toujours, souvent.',
            'Adverbes de lieu : ici, ailleurs, dehors, partout, loin.',
            'Adverbes d’intensité / quantité : très, trop, assez, beaucoup, vraiment.',
          ],
        },
        {
          heading: '2. Former des adverbes en -ment',
          explanation:
            'Beaucoup d’adverbes de manière se forment à partir de l’adjectif au féminin + le suffixe -ment :',
          examples: [
            { sentence: 'doux → douce → doucement', highlight: 'doucement' },
            { sentence: 'attentif → attentive → attentivement', highlight: 'attentivement' },
            { sentence: 'courageux → courageuse → courageusement', highlight: 'courageusement' },
          ],
        },
      ],
      visual: {
        type: 'table',
        title: 'Les 4 grandes familles d’adverbes',
        headers: ['Sens', 'Exemples fréquents', 'Dans une phrase'],
        rows: [
          ['Manière', 'calmement, gentiment, bien', 'Il écoute attentivement son ami.'],
          ['Temps', 'hier, demain, toujours, souvent', 'Nous nous entraidons toujours.'],
          ['Lieu', 'ici, dehors, partout, près', 'Personne ne reste dehors seul.'],
          ['Intensité', 'très, trop, vraiment, beaucoup', 'Elle est très respectueuse.'],
        ],
      },
      callouts: [
        {
          kind: 'retenir',
          title: 'À retenir',
          content:
            'Un adverbe est TOUJOURS invariable : il ne prend jamais de « -s » au pluriel ni de « -e » au féminin (« Elles parlent doucement »).',
        },
        {
          kind: 'astuce',
          title: 'Cas particuliers en -amment / -emment',
          content:
            'Les adjectifs en -ant donnent -amment (méchant → méchamment) et ceux en -ent donnent -emment (prudent → prudemment, patient → patiemment).',
        },
      ],
    },
    exercises: [
      {
        id: 'gram-rev-4-ex-1',
        type: 'identification',
        title: 'Repérer l’adverbe dans la phrase',
        instruction: 'Clique sur l’adverbe dans chacune des phrases suivantes.',
        difficulty: 1,
        sentences: [
          {
            id: 's1',
            prompt: 'Repère l’adverbe de manière :',
            tokens: ['L’enseignante', 'écoute', 'attentivement', 'les', 'élèves.'],
            targetIndices: [2],
            explanation: '« attentivement » précise comment elle écoute : c’est un adverbe de manière.',
          },
          {
            id: 's2',
            prompt: 'Repère l’adverbe de temps :',
            tokens: ['Demain,', 'nous', 'préparerons', 'une', 'affiche', 'solidaire.'],
            targetIndices: [0],
            explanation: '« Demain » précise quand l’action a lieu : adverbe de temps.',
          },
          {
            id: 's3',
            prompt: 'Repère l’adverbe d’intensité :',
            tokens: ['Ce', 'geste', 'd’accueil', 'est', 'vraiment', 'généreux.'],
            targetIndices: [4],
            explanation: '« vraiment » renforce l’adjectif « généreux » : adverbe d’intensité.',
          },
          {
            id: 's4',
            prompt: 'Repère l’adverbe de lieu :',
            tokens: ['Viens', 't’asseoir', 'ici', 'avec', 'notre', 'groupe.'],
            targetIndices: [2],
            explanation: '« ici » indique le lieu : adverbe de lieu.',
          },
        ],
      },
      {
        id: 'gram-rev-4-ex-2',
        type: 'classement',
        title: 'Classer les adverbes selon leur sens',
        instruction: 'Range chaque adverbe dans la bonne catégorie.',
        difficulty: 1,
        categories: [
          { id: 'maniere', label: 'Manière' },
          { id: 'temps', label: 'Temps' },
          { id: 'lieu', label: 'Lieu' },
        ],
        items: [
          { id: 'c1', text: 'calmement', categoryId: 'maniere', explanation: 'Indique comment on agit.' },
          { id: 'c2', text: 'bientôt', categoryId: 'temps', explanation: 'Indique le moment.' },
          { id: 'c3', text: 'partout', categoryId: 'lieu', explanation: 'Indique l’endroit.' },
          { id: 'c4', text: 'gentiment', categoryId: 'maniere', explanation: 'Indique la manière de parler ou d’agir.' },
          { id: 'c5', text: 'souvent', categoryId: 'temps', explanation: 'Indique la fréquence dans le temps.' },
          { id: 'c6', text: 'dehors', categoryId: 'lieu', explanation: 'Indique un lieu.' },
        ],
      },
      {
        id: 'gram-rev-4-ex-3',
        type: 'texte_trous',
        title: 'Former des adverbes en -ment',
        instruction: 'Écris l’adverbe en -ment formé à partir de l’adjectif entre parenthèses.',
        difficulty: 2,
        mode: 'input',
        items: [
          {
            id: 't1',
            before: 'Le médiateur parle ',
            after: ' aux deux élèves.',
            hint: 'calme',
            acceptedAnswers: ['calmement'],
            explanation: 'calme + ment → calmement.',
          },
          {
            id: 't2',
            before: 'Elle réconforte ',
            after: ' son camarade triste.',
            hint: 'doux (féminin : douce)',
            acceptedAnswers: ['doucement'],
            explanation: 'doux → douce → doucement.',
          },
          {
            id: 't3',
            before: 'Il intervient ',
            after: ' pour arrêter les moqueries.',
            hint: 'courageux (féminin : courageuse)',
            acceptedAnswers: ['courageusement'],
            explanation: 'courageux → courageuse → courageusement.',
          },
          {
            id: 't4',
            before: 'Les élèves écoutent ',
            after: ' les explications.',
            hint: 'attentif (féminin : attentive)',
            acceptedAnswers: ['attentivement'],
            explanation: 'attentif → attentive → attentivement.',
          },
        ],
      },
      {
        id: 'gram-rev-4-ex-4',
        type: 'vrai_faux',
        title: 'Vrai ou faux sur les adverbes',
        instruction: 'Vérifie tes connaissances sur l’orthographe et le rôle des adverbes.',
        difficulty: 2,
        items: [
          {
            id: 'vf1',
            statement: 'Dans « Elles parlent doucements », on doit ajouter un -s à l’adverbe.',
            isTrue: false,
            explanation: 'Faux ! Les adverbes sont invariables : « doucement » ne prend jamais de -s.',
          },
          {
            id: 'vf2',
            statement: 'L’adverbe formé sur « patient » s’écrit « patiemment » avec deux m.',
            isTrue: true,
            explanation: 'Vrai ! Les adjectifs en -ent donnent des adverbes en -emment.',
          },
          {
            id: 'vf3',
            statement: 'Un adverbe peut modifier un adjectif, comme « très » dans « très respectueux ».',
            isTrue: true,
            explanation: 'Vrai ! « très » précise le degré de l’adjectif « respectueux ».',
          },
          {
            id: 'vf4',
            statement: '« Gentil » donne l’adverbe « gentillement ».',
            isTrue: false,
            explanation: 'Faux ! C’est une exception célèbre : on écrit « gentiment » avec un seul l.',
          },
        ],
      },
      {
        id: 'gram-rev-4-ex-5',
        type: 'correction',
        title: 'Corriger les erreurs d’adverbes',
        instruction: 'Réécris correctement chaque adverbe mal orthographié.',
        difficulty: 3,
        items: [
          {
            id: 'cr1',
            sentenceBefore: 'Les amis ont répondu ',
            wrongOrBaseSegment: 'gentillement',
            sentenceAfter: ' au nouvel élève.',
            hint: 'Attention à l’exception de « gentil ».',
            acceptedAnswers: ['gentiment'],
            explanation: 'L’adverbe dérivé de « gentil » s’écrit « gentiment ».',
          },
          {
            id: 'cr2',
            sentenceBefore: 'Les élèves ont attendu ',
            wrongOrBaseSegment: 'patienment',
            sentenceAfter: ' leur tour de parole.',
            hint: 'Adjectif « patient » → terminaison en -emment.',
            acceptedAnswers: ['patiemment'],
            explanation: '« patient » donne « patiemment » avec deux m.',
          },
          {
            id: 'cr3',
            sentenceBefore: 'Ils travaillent ',
            wrongOrBaseSegment: 'ensembles',
            sentenceAfter: ' sur leur projet.',
            hint: 'Un adverbe est invariable.',
            acceptedAnswers: ['ensemble'],
            explanation: 'L’adverbe « ensemble » ne prend jamais de -s.',
          },
        ],
      },
    ],
  },
];
