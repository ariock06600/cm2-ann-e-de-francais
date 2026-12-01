import type { ChapterDefinition } from '../types/curriculum';

export const GRAMMAIRE_FONCTIONS_2: ChapterDefinition[] = [
  {
    id: 'gram-11',
    domainId: 'grammaire',
    numberLabel: '11',
    sectionTitle: 'Les fonctions',
    title: 'Le complément d’objet indirect (COI)',
    shortDescription:
      'Repérer le COI introduit par une préposition (à, de, au, aux, du, des) grâce aux questions « à qui ? », « à quoi ? », « de qui ? », « de quoi ? ».',
    badge: {
      id: 'badge-gram-11',
      title: 'Maître du COI',
      subtitle: 'COI maîtrisé',
      icon: 'compass',
    },
    lesson: {
      introSituation: {
        contextLabel: 'Parler à un adulte · Préposition obligatoire',
        text: '« Paul parle à son enseignante. Il se souvient de ses bons conseils. »',
        observation:
          'Paul parle À QUI ? « à son enseignante ». Il se souvient DE QUOI ? « de ses bons conseils ». La préposition fait le lien entre le verbe et son complément : c’est un COI !',
      },
      sections: [
        {
          heading: '1. Reconnaître le COI',
          explanation:
            'Le complément d’objet indirect (COI) complète un verbe par l’intermédiaire d’une préposition (le plus souvent « à » ou « de », ou leurs formes contractées « au, aux, du, des ») :',
          bullets: [
            'Questions : Sujet + verbe + À QUI ? / À QUOI ? / DE QUI ? / DE QUOI ?',
            'Comme le COD, c’est un complément essentiel du verbe : on ne peut généralement ni le supprimer, ni le déplacer.',
          ],
          examples: [
            { sentence: 'Elle sourit aux nouveaux élèves.', highlight: 'aux nouveaux élèves (COI)', note: 'Elle sourit À QUI ?' },
            { sentence: 'Nous discutons du règlement.', highlight: 'du règlement (COI)', note: 'Nous discutons DE QUOI ?' },
          ],
        },
        {
          heading: '2. Quand une phrase a un COD ET un COI',
          explanation:
            'Certains verbes (donner, prêter, proposer, expliquer, écrire) peuvent avoir les deux compléments en même temps :',
          examples: [
            {
              sentence: 'Maya prête [son livre] [à son voisin].',
              highlight: 'son livre (COD) · à son voisin (COI)',
            },
          ],
        },
      ],
      visual: {
        type: 'sentence_blocks',
        title: 'Verbe + préposition + COI',
        rows: [
          {
            label: 'COI seul',
            tokens: [
              { text: 'Léo', role: 'Sujet', color: 'green' },
              { text: 'téléphone', role: 'Verbe', color: 'teal' },
              { text: 'au 3018.', role: 'COI (À QUI ?)', color: 'magenta' },
            ],
          },
          {
            label: 'COD + COI',
            tokens: [
              { text: 'Nora', role: 'Sujet', color: 'green' },
              { text: 'propose', role: 'Verbe', color: 'teal' },
              { text: 'un jeu', role: 'COD (QUOI ?)', color: 'amber' },
              { text: 'à Samia.', role: 'COI (À QUI ?)', color: 'magenta' },
            ],
          },
        ],
      },
      callouts: [
        {
          kind: 'retenir',
          title: 'À retenir',
          content:
            'Les articles contractés « au » (= à + le), « aux » (= à + les), « du » (= de + le) et « des » (= de + les) cachent une préposition et introduisent souvent un COI !',
        },
        {
          kind: 'astuce',
          title: 'Remplacer un COI par un pronom',
          content:
            '« à son ami » se remplace par « lui » (« Elle lui parle ») et « à ses amis » par « leur » (« Elle leur parle »).',
        },
      ],
    },
    exercises: [
      {
        id: 'gram-11-ex-1',
        type: 'identification',
        title: 'Repérer le COI dans la phrase',
        instruction: 'Clique sur tous les mots du COI (préposition comprise) dans chaque phrase.',
        difficulty: 1,
        sentences: [
          {
            id: 's1',
            prompt: 'Tom parle À QUI ?',
            tokens: ['Tom', 'parle', 'à', 'la', 'directrice.'],
            targetIndices: [2, 3, 4],
            explanation: 'Tom parle À QUI ? « à la directrice » (COI).',
          },
          {
            id: 's2',
            prompt: 'Nous pensons À QUI ?',
            tokens: ['Nous', 'pensons', 'aux', 'élèves', 'absents.'],
            targetIndices: [2, 3, 4],
            explanation: 'Nous pensons À QUI ? « aux élèves absents » (COI).',
          },
          {
            id: 's3',
            prompt: 'Elle se souvient DE QUOI ?',
            tokens: ['Elle', 'se', 'souvient', 'de', 'ton', 'aide.'],
            targetIndices: [3, 4, 5],
            explanation: 'Elle se souvient DE QUOI ? « de ton aide » (COI).',
          },
        ],
      },
      {
        id: 'gram-11-ex-2',
        type: 'classement',
        title: 'COD ou COI ?',
        instruction: 'Classe chaque complément en MAJUSCULES : direct (COD) ou indirect (COI).',
        difficulty: 1,
        categories: [
          { id: 'cod', label: 'COD (sans préposition)' },
          { id: 'coi', label: 'COI (avec préposition)' },
        ],
        items: [
          { id: 'c1', text: 'Inès écoute SON AMI.', categoryId: 'cod', explanation: 'Écoute QUI ? Sans préposition → COD.' },
          { id: 'c2', text: 'Inès répond À SON AMI.', categoryId: 'coi', explanation: 'Répond À QUI ? Préposition « à » → COI.' },
          { id: 'c3', text: 'Ils discutent DU RESPECT.', categoryId: 'coi', explanation: 'Discutent DE QUOI ? « du » = de + le → COI.' },
          { id: 'c4', text: 'Nous aimons LA COOPÉRATION.', categoryId: 'cod', explanation: 'Aimons QUOI ? Sans préposition → COD.' },
          { id: 'c5', text: 'Tu écris AU MÉDIATEUR.', categoryId: 'coi', explanation: 'Écris À QUI ? « au » = à + le → COI.' },
          { id: 'c6', text: 'Elle partage SON GOÛTER.', categoryId: 'cod', explanation: 'Partage QUOI ? Sans préposition → COD.' },
        ],
      },
      {
        id: 'gram-11-ex-3',
        type: 'qcm',
        title: 'Quelle question permet de trouver le COI ?',
        instruction: 'Choisis la question qui correspond au COI de chaque phrase.',
        difficulty: 2,
        questions: [
          {
            id: 'q1',
            prompt: '« Les CM2 obéissent aux règles de la cour. »',
            options: ['à qui ?', 'à quoi ?', 'de qui ?', 'quoi ?'],
            correctIndex: 1,
            explanation: 'Les CM2 obéissent À QUOI ? Aux règles de la cour.',
          },
          {
            id: 'q2',
            prompt: '« Paul a besoin d’un peu de réconfort. »',
            options: ['de quoi ?', 'à quoi ?', 'qui ?', 'de qui ?'],
            correctIndex: 0,
            explanation: 'Paul a besoin DE QUOI ? D’un peu de réconfort.',
          },
          {
            id: 'q3',
            prompt: '« Clara confie son souci à ses parents. »',
            options: ['quoi ?', 'à qui ?', 'de qui ?', 'où ?'],
            correctIndex: 1,
            explanation: 'Clara confie son souci À QUI ? À ses parents (COI).',
          },
        ],
      },
      {
        id: 'gram-11-ex-4',
        type: 'texte_trous',
        title: 'Remplacer le COI par « lui » ou « leur »',
        instruction: 'Choisis le pronom COI qui remplace le groupe entre parenthèses.',
        difficulty: 2,
        mode: 'choices',
        items: [
          {
            id: 't1',
            before: 'Maya sourit (à Noa). → Maya ',
            after: ' sourit.',
            choices: ['le', 'lui', 'leur'],
            acceptedAnswers: ['lui'],
            explanation: '« à Noa » (singulier) → « lui ».',
          },
          {
            id: 't2',
            before: 'L’enseignante explique la règle (aux élèves). → Elle ',
            after: ' explique la règle.',
            choices: ['les', 'lui', 'leur'],
            acceptedAnswers: ['leur'],
            explanation: '« aux élèves » (pluriel) → « leur » (invariable !).',
          },
          {
            id: 't3',
            before: 'Je prête mon crayon (à ma voisine). → Je ',
            after: ' prête mon crayon.',
            choices: ['la', 'lui', 'leur'],
            acceptedAnswers: ['lui'],
            explanation: '« à ma voisine » (COI féminin singulier) → « lui ».',
          },
        ],
      },
      {
        id: 'gram-11-ex-5',
        type: 'vrai_faux',
        title: 'Vrai ou faux sur le COI',
        instruction: 'Indique si chaque affirmation est vraie ou fausse.',
        difficulty: 3,
        items: [
          {
            id: 'vf1',
            statement: 'Dans « Elle leur parle », le pronom « leur » prend un -s parce qu’il remplace plusieurs personnes.',
            isTrue: false,
            explanation: 'Faux ! Devant un verbe, le pronom COI « leur » est TOUJOURS invariable (jamais de -s).',
          },
          {
            id: 'vf2',
            statement: 'Une même phrase peut contenir à la fois un COD et un COI.',
            isTrue: true,
            explanation: 'Vrai ! Ex. : « Il offre un dessin (COD) à son ami (COI). »',
          },
          {
            id: 'vf3',
            statement: 'Dans « Il vient de Lyon », « de Lyon » est un COI.',
            isTrue: false,
            explanation: 'Faux ! Il répond à la question « d’où ? » (lieu) : c’est un complément circonstanciel de lieu.',
          },
        ],
      },
    ],
  },
  {
    id: 'gram-12',
    domainId: 'grammaire',
    numberLabel: '12',
    sectionTitle: 'Les fonctions',
    title: 'Les compléments d’objet : les pronoms personnels',
    shortDescription:
      'Remplacer un COD ou un COI par un pronom personnel (le, la, l’, les, lui, leur, en, y, me, te, nous, vous) pour éviter les répétitions.',
    badge: {
      id: 'badge-gram-12',
      title: 'Pro des Pronoms CO',
      subtitle: 'Pronoms compléments maîtrisés',
      icon: 'feather',
    },
    lesson: {
      introSituation: {
        contextLabel: 'Éviter les répétitions · Un texte fluide',
        text: '« Noa est isolé. Maya le voit, lui sourit et l’invite dans son équipe. »',
        observation:
          'Au lieu de répéter « Noa » trois fois, on utilise des pronoms personnels compléments d’objet placés devant le verbe : « le », « lui », « l’ ».',
      },
      sections: [
        {
          heading: '1. Les pronoms personnels COD',
          explanation:
            'Ils remplacent un complément d’objet direct et se placent devant le verbe : me (m’), te (t’), le, la, l’, nous, vous, les.',
          examples: [
            { sentence: 'Je défends mon amie. → Je la défends.', highlight: 'la (pronom COD)' },
            { sentence: 'Tu m’écoutes attentivement.', highlight: 'm’ (pronom COD)' },
          ],
        },
        {
          heading: '2. Les pronoms personnels COI',
          explanation:
            'Ils remplacent un complément d’objet indirect : me (m’), te (t’), lui, nous, vous, leur, y (à + chose), en (de + chose).',
          examples: [
            { sentence: 'Il répond à ses camarades. → Il leur répond.', highlight: 'leur (pronom COI)' },
            { sentence: 'Nous pensons à ce projet. → Nous y pensons.', highlight: 'y (pronom COI)' },
            { sentence: 'Elle parle de cette dispute. → Elle en parle.', highlight: 'en (pronom COI)' },
          ],
        },
      ],
      visual: {
        type: 'table',
        title: 'Choisir le bon pronom complément',
        headers: ['Groupe remplacé', 'Fonction', 'Pronom', 'Exemple'],
        rows: [
          ['mon ami / mon amie', 'COD', 'le / la / l’', 'Je le rassure. / Je l’aide.'],
          ['mes camarades', 'COD', 'les', 'Je les encourage.'],
          ['à mon ami / à mon amie', 'COI', 'lui', 'Je lui parle calmement.'],
          ['à mes camarades', 'COI', 'leur', 'Je leur prête le ballon.'],
          ['à cette idée / de ce souci', 'COI', 'y / en', 'J’y pense. / J’en parle.'],
        ],
      },
      callouts: [
        {
          kind: 'retenir',
          title: 'À retenir',
          content:
            '« lui » fonctionne aussi bien pour le masculin que pour le féminin ! (« Je parle à Léo / à Léa » → « Je lui parle »).',
        },
        {
          kind: 'attention',
          title: '« leur » pronom vs « leurs » déterminant',
          content:
            'Devant un VERBE, « leur » est un pronom COI et ne prend JAMAIS de -s (« Je leur dis bonjour »). Devant un NOM, « leurs » s’accorde (« leurs amis »).',
        },
      ],
    },
    exercises: [
      {
        id: 'gram-12-ex-1',
        type: 'identification',
        title: 'Repérer le pronom personnel complément d’objet',
        instruction: 'Clique sur le pronom complément (COD ou COI) placé devant le verbe.',
        difficulty: 1,
        sentences: [
          {
            id: 's1',
            prompt: 'Clique sur le pronom COD :',
            tokens: ['Maya', 'le', 'remercie', 'avec', 'un', 'sourire.'],
            targetIndices: [1],
            explanation: '« le » remplace un COD masculin singulier.',
          },
          {
            id: 's2',
            prompt: 'Clique sur le pronom COI :',
            tokens: ['L’enseignant', 'leur', 'propose', 'une', 'médiation.'],
            targetIndices: [1],
            explanation: '« leur » remplace un COI pluriel (« aux élèves »).',
          },
          {
            id: 's3',
            prompt: 'Clique sur le pronom COI :',
            tokens: ['Tu', 'lui', 'prêtes', 'ton', 'cahier.'],
            targetIndices: [1],
            explanation: '« lui » remplace un COI singulier (« à ton camarade »).',
          },
        ],
      },
      {
        id: 'gram-12-ex-2',
        type: 'texte_trous',
        title: 'Éviter les répétitions grâce aux pronoms',
        instruction: 'Complète la seconde phrase avec le bon pronom complément.',
        difficulty: 1,
        mode: 'choices',
        items: [
          {
            id: 't1',
            before: 'Samia est triste : Léo ',
            after: ' réconforte aussitôt.',
            choices: ['la', 'lui', 'les'],
            acceptedAnswers: ['la'],
            explanation: 'Réconforter QUI ? Samia (COD féminin) → « la ».',
          },
          {
            id: 't2',
            before: 'Ces élèves arrivent aujourd’hui : nous ',
            after: ' souhaitons la bienvenue.',
            choices: ['les', 'lui', 'leur'],
            acceptedAnswers: ['leur'],
            explanation: 'Souhaiter la bienvenue À QUI ? aux élèves (COI pluriel) → « leur ».',
          },
          {
            id: 't3',
            before: 'Ce problème t’inquiète ? Tu dois ',
            after: ' parler à un adulte.',
            choices: ['le', 'y', 'en'],
            acceptedAnswers: ['en'],
            explanation: 'Parler DE ce problème → pronom « en ».',
          },
          {
            id: 't4',
            before: 'Notre règle de classe est simple : nous ',
            after: ' tenons beaucoup.',
            choices: ['la', 'y', 'en'],
            acceptedAnswers: ['y'],
            explanation: 'Tenir À notre règle → pronom « y ».',
          },
        ],
      },
      {
        id: 'gram-12-ex-3',
        type: 'classement',
        title: 'Pronom COD ou pronom COI ?',
        instruction: 'Classe chaque phrase selon que le pronom en MAJUSCULES est COD ou COI.',
        difficulty: 2,
        categories: [
          { id: 'cod', label: 'Pronom COD' },
          { id: 'coi', label: 'Pronom COI' },
        ],
        items: [
          { id: 'c1', text: 'Je LES invite à ma table.', categoryId: 'cod', explanation: 'Inviter QUI ? → COD.' },
          { id: 'c2', text: 'Je LEUR offre un dessin.', categoryId: 'coi', explanation: 'Offrir À QUI ? → COI.' },
          { id: 'c3', text: 'Elle LUI explique l’exercice.', categoryId: 'coi', explanation: 'Expliquer À QUI ? → COI.' },
          { id: 'c4', text: 'Nous LA soutenons.', categoryId: 'cod', explanation: 'Soutenir QUI ? → COD.' },
          { id: 'c5', text: 'Il EN discute avec sa mère.', categoryId: 'coi', explanation: 'Discuter DE QUOI ? → COI.' },
          { id: 'c6', text: 'Tu LE félicites.', categoryId: 'cod', explanation: 'Féliciter QUI ? → COD.' },
        ],
      },
      {
        id: 'gram-12-ex-4',
        type: 'correction',
        title: 'Corriger « leur / leurs » et « lui / le »',
        instruction: 'Corrige le pronom mal employé dans chaque phrase.',
        difficulty: 2,
        items: [
          {
            id: 'cr1',
            sentenceBefore: 'La maîtresse ',
            wrongOrBaseSegment: 'leurs',
            sentenceAfter: ' rappelle les règles du respect.',
            hint: 'Devant un verbe, le pronom COI est invariable.',
            acceptedAnswers: ['leur'],
            explanation: '« leur » devant un verbe ne prend jamais de -s.',
          },
          {
            id: 'cr2',
            sentenceBefore: 'Noa parle à Inès → Noa ',
            wrongOrBaseSegment: 'la',
            sentenceAfter: ' parle.',
            hint: 'Parler À quelqu’un demande un pronom COI.',
            acceptedAnswers: ['lui'],
            explanation: 'On dit « parler À quelqu’un » → pronom COI « lui ».',
          },
          {
            id: 'cr3',
            sentenceBefore: 'Paul aide ses amis → Paul ',
            wrongOrBaseSegment: 'leur',
            sentenceAfter: ' aide.',
            hint: 'Aider QUI ? C’est un COD pluriel.',
            acceptedAnswers: ['les'],
            explanation: 'On aide quelqu’un (COD) → pronom « les ».',
          },
        ],
      },
      {
        id: 'gram-12-ex-5',
        type: 'qcm',
        title: 'Pronom personnel ou article défini ?',
        instruction: 'Distingue « le, la, les » article (devant un nom) et pronom COD (devant un verbe).',
        difficulty: 3,
        questions: [
          {
            id: 'q1',
            prompt: 'Dans « Elle les écoute attentivement », quelle est la nature de « les » ?',
            options: ['Article défini', 'Pronom personnel COD', 'Déterminant possessif'],
            correctIndex: 1,
            explanation: 'Placé devant le verbe « écoute », « les » est un pronom personnel COD.',
          },
          {
            id: 'q2',
            prompt: 'Dans « Les délégués prennent la parole », quelle est la nature de « la » ?',
            options: ['Article défini', 'Pronom personnel COD', 'Adverbe'],
            correctIndex: 0,
            explanation: 'Placé devant le nom « parole », « la » est un article défini.',
          },
          {
            id: 'q3',
            prompt: 'Dans « Mon ami m’a aidé hier », quelle est la fonction de « m’ » ?',
            options: ['Sujet', 'COD', 'Complément du nom'],
            correctIndex: 1,
            explanation: 'Mon ami a aidé QUI ? moi (« m’ ») → COD.',
          },
        ],
      },
    ],
  },
  {
    id: 'gram-13',
    domainId: 'grammaire',
    numberLabel: '13',
    sectionTitle: 'Les fonctions',
    title: 'Les compléments circonstanciels (CC)',
    shortDescription:
      'Repérer, déplacer et classer les compléments circonstanciels de lieu (CCL), de temps (CCT) et de manière (CCM).',
    badge: {
      id: 'badge-gram-13',
      title: 'Explorateur des Circonstances',
      subtitle: 'Compléments circonstanciels maîtrisés',
      icon: 'compass',
    },
    lesson: {
      introSituation: {
        contextLabel: 'Préciser les circonstances · Qui, où, quand, comment ?',
        text: '« Chaque matin, dans la cour, les élèves accueillent leurs amis avec le sourire. »',
        observation:
          '« Chaque matin » dit QUAND (temps), « dans la cour » dit OÙ (lieu) et « avec le sourire » dit COMMENT (manière). On peut les déplacer ou les supprimer !',
      },
      sections: [
        {
          heading: '1. Deux tests infaillibles pour repérer un CC',
          explanation:
            'Un complément circonstanciel (CC) apporte des précisions sur les circonstances de l’action. C’est un complément de phrase :',
          bullets: [
            'Il est DÉPLAÇABLE : « Dans la cour, les élèves jouent » ↔ « Les élèves jouent dans la cour. »',
            'Il est SUPPRIMABLE : « Les élèves jouent. » garde tout son sens.',
          ],
        },
        {
          heading: '2. Les trois circonstances principales en CM2',
          explanation: 'On classe les CC grâce à la question qu’on pose :',
          bullets: [
            'CC de temps (CCT) → QUAND ? (« à la récréation », « hier », « depuis lundi »).',
            'CC de lieu (CCL) → OÙ ? (« sous le préau », « dans la bibliothèque », « ici »).',
            'CC de manière (CCM) → COMMENT ? (« calmement », « avec respect », « sans crier »).',
          ],
        },
      ],
      visual: {
        type: 'comparison',
        title: 'Les 3 grands compléments circonstanciels',
        columns: [
          {
            heading: 'CCT (Temps)',
            subtitle: 'Quand ? Combien de temps ?',
            examples: ['Ce matin', 'Pendant la récréation', 'Chaque jeudi'],
            accent: 'teal',
          },
          {
            heading: 'CCL (Lieu)',
            subtitle: 'Où ? D’où ? Vers où ?',
            examples: ['Dans la cour', 'Près du banc', 'À la cantine'],
            accent: 'green',
          },
          {
            heading: 'CCM (Manière)',
            subtitle: 'Comment ?',
            examples: ['Avec bienveillance', 'Calmement', 'Sans se moquer'],
            accent: 'amber',
          },
        ],
      },
      callouts: [
        {
          kind: 'retenir',
          title: 'À retenir',
          content:
            'Un complément circonstanciel peut être un groupe nominal (avec ou sans préposition) ou un simple adverbe (« hier », « ici », « doucement »).',
        },
        {
          kind: 'astuce',
          title: 'La virgule en tête de phrase',
          content:
            'Quand tu places un CC au début de la phrase, pense à mettre une virgule juste après : « À la cantine, nous laissons une place à chacun. »',
        },
      ],
    },
    exercises: [
      {
        id: 'gram-13-ex-1',
        type: 'classement',
        title: 'Classer les CC : Temps, Lieu ou Manière',
        instruction: 'Range chaque complément circonstanciel dans la bonne catégorie.',
        difficulty: 1,
        categories: [
          { id: 'cct', label: 'CC de temps (Quand ?)' },
          { id: 'ccl', label: 'CC de lieu (Où ?)' },
          { id: 'ccm', label: 'CC de manière (Comment ?)' },
        ],
        items: [
          { id: 'c1', text: 'dans la bibliothèque', categoryId: 'ccl', explanation: 'Répond à la question OÙ ?' },
          { id: 'c2', text: 'chaque lundi', categoryId: 'cct', explanation: 'Répond à la question QUAND ?' },
          { id: 'c3', text: 'avec patience', categoryId: 'ccm', explanation: 'Répond à la question COMMENT ?' },
          { id: 'c4', text: 'sous le préau', categoryId: 'ccl', explanation: 'Situe dans l’espace (OÙ ?).' },
          { id: 'c5', text: 'courageusement', categoryId: 'ccm', explanation: 'Adverbe répondant à COMMENT ?' },
          { id: 'c6', text: 'avant la sonnerie', categoryId: 'cct', explanation: 'Situe dans le temps (QUAND ?).' },
        ],
      },
      {
        id: 'gram-13-ex-2',
        type: 'identification',
        title: 'Repérer le complément circonstanciel',
        instruction: 'Clique sur tous les mots du complément circonstanciel demandé.',
        difficulty: 1,
        sentences: [
          {
            id: 's1',
            prompt: 'Repère le CC de lieu (Où ?) :',
            tokens: ['Les', 'amis', 'discutent', 'sur', 'le', 'banc.'],
            targetIndices: [3, 4, 5],
            explanation: '« sur le banc » répond à OÙ ?',
          },
          {
            id: 's2',
            prompt: 'Repère le CC de manière (Comment ?) :',
            tokens: ['L’adulte', 'écoute', 'Paul', 'avec', 'attention.'],
            targetIndices: [3, 4],
            explanation: '« avec attention » répond à COMMENT ?',
          },
          {
            id: 's3',
            prompt: 'Repère le CC de temps (Quand ?) :',
            tokens: ['Après', 'la', 'classe,', 'Nora', 'raccompagne', 'son', 'voisin.'],
            targetIndices: [0, 1, 2],
            explanation: '« Après la classe, » répond à QUAND ?',
          },
        ],
      },
      {
        id: 'gram-13-ex-3',
        type: 'qcm',
        title: 'Identifier le type de CC dans des phrases complètes',
        instruction: 'Indique la fonction précise du groupe entre guillemets.',
        difficulty: 2,
        questions: [
          {
            id: 'q1',
            prompt: '« « En quelques minutes », le malentendu est résolu. »',
            options: ['CC de lieu', 'CC de temps', 'CC de manière'],
            correctIndex: 1,
            explanation: 'Indique la durée (en combien de temps ?) → CC de temps.',
          },
          {
            id: 'q2',
            prompt: '« Maya intervient « sans agressivité ». »',
            options: ['CC de lieu', 'CC de temps', 'CC de manière'],
            correctIndex: 2,
            explanation: 'Indique comment elle intervient → CC de manière.',
          },
          {
            id: 'q3',
            prompt: '« Les affiches sont accrochées « dans le hall ». »',
            options: ['CC de lieu', 'CC de temps', 'CC de manière'],
            correctIndex: 0,
            explanation: 'Indique où elles sont accrochées → CC de lieu.',
          },
        ],
      },
      {
        id: 'gram-13-ex-4',
        type: 'ordre',
        title: 'Déplacer les compléments circonstanciels',
        instruction: 'Remets les blocs dans l’ordre en commençant par le complément circonstanciel.',
        difficulty: 2,
        items: [
          {
            id: 'o1',
            prompt: 'Commence par le CC de temps :',
            correctOrder: ['Pendant la récréation,', 'les CM2', 'invitent', 'le nouvel élève.'],
            explanation: 'Le CCT placé en tête est suivi d’une virgule.',
          },
          {
            id: 'o2',
            prompt: 'Commence par le CC de lieu :',
            correctOrder: ['Dans notre école,', 'chaque enfant', 'a droit', 'au respect.'],
            explanation: 'Le CCL en début de phrase est suivi d’une virgule.',
          },
          {
            id: 'o3',
            prompt: 'Commence par le CC de manière :',
            correctOrder: ['Avec calme,', 'les délégués', 'écoutent', 'les deux versions.'],
            explanation: '« Avec calme, » précise comment ils écoutent.',
          },
        ],
      },
      {
        id: 'gram-13-ex-5',
        type: 'vrai_faux',
        title: 'Vrai ou faux sur les CC',
        instruction: 'Vérifie tes connaissances sur les compléments circonstanciels.',
        difficulty: 3,
        items: [
          {
            id: 'vf1',
            statement: 'Un seul mot comme « doucement » ou « hier » peut être un complément circonstanciel.',
            isTrue: true,
            explanation: 'Vrai ! Un adverbe peut avoir la fonction de CC.',
          },
          {
            id: 'vf2',
            statement: 'Une phrase ne peut contenir qu’un seul complément circonstanciel à la fois.',
            isTrue: false,
            explanation: 'Faux ! Elle peut en contenir plusieurs (ex. : « Hier, dans la cour, il a parlé calmement. »).',
          },
          {
            id: 'vf3',
            statement: 'On peut presque toujours déplacer ou supprimer un CC sans casser la phrase.',
            isTrue: true,
            explanation: 'Vrai ! C’est le test principal des compléments de phrase.',
          },
        ],
      },
    ],
  },
  {
    id: 'gram-14',
    domainId: 'grammaire',
    numberLabel: '14',
    sectionTitle: 'Les fonctions',
    title: 'Les compléments d’objet (CO) et les compléments circonstanciels (CC)',
    shortDescription:
      'Savoir distinguer à coup sûr les compléments essentiels du verbe (COD/COI) des compléments de phrase (CCL/CCT/CCM).',
    badge: {
      id: 'badge-gram-14',
      title: 'Arbitre des Compléments',
      subtitle: 'Distinction CO / CC maîtrisée',
      icon: 'star',
    },
    lesson: {
      introSituation: {
        contextLabel: 'Comparer pour ne plus confondre !',
        text: '« À la cantine, Adam partage son pain avec Léo. »',
        observation:
          'On peut supprimer ou déplacer « À la cantine » (CC de lieu), mais « son pain » est indispensable au verbe « partage » (COD).',
      },
      sections: [
        {
          heading: '1. Compléments du verbe (CO) vs Compléments de phrase (CC)',
          explanation:
            'Dans une phrase, les compléments n’ont pas tous la même importance :',
          bullets: [
            'Les compléments d’objet (COD et COI) sont ESSENTIELS : ils complètent le verbe et ne se suppriment ni ne se déplacent.',
            'Les compléments circonstanciels (CC) sont FACULTATIFS : ils précisent la phrase (lieu, temps, manière) et on peut les déplacer ou les effacer.',
          ],
        },
        {
          heading: '2. Attention aux prépositions identiques !',
          explanation:
            'Une même préposition (« à », « de ») peut introduire soit un COI, soit un CC. Utilise toujours les questions ET le test du déplacement :',
          examples: [
            { sentence: 'Elle pense à son amie.', highlight: 'COI (À QUI ? non déplaçable)' },
            { sentence: 'Elle joue à l’école.', highlight: 'CCL (OÙ ? → À l’école, elle joue.)' },
          ],
        },
      ],
      visual: {
        type: 'comparison',
        title: 'Le duel CO contre CC',
        columns: [
          {
            heading: 'Complément d’objet (CO)',
            subtitle: 'Lié au VERBE · Essentiel',
            examples: [
              'Non supprimable / non déplaçable',
              'Questions : qui ? quoi ? à qui ? de qui ?',
              'Ex. : Il aide [son camarade].',
            ],
            accent: 'amber',
          },
          {
            heading: 'Complément circonstanciel (CC)',
            subtitle: 'Lié à la PHRASE · Mobile',
            examples: [
              'Supprimable et déplaçable',
              'Questions : où ? quand ? comment ?',
              'Ex. : [Ce matin], il aide son camarade.',
            ],
            accent: 'green',
          },
        ],
      },
      callouts: [
        {
          kind: 'retenir',
          title: 'À retenir',
          content:
            'Avant de répondre COD, COI ou CC, fais toujours les 2 tests : 1) Puis-je le déplacer au début de la phrase ? 2) Quelle question précise dois-je poser ?',
        },
        {
          kind: 'astuce',
          title: 'Piège du verbe « aller » ou « habiter »',
          content:
            'Certains compléments de lieu ne sont pas supprimables (« Léo habite à Lille »), mais ils répondent bien à la question OÙ ? (complément de lieu).',
        },
      ],
    },
    exercises: [
      {
        id: 'gram-14-ex-1',
        type: 'classement',
        title: 'CO (essentiel) ou CC (circonstanciel) ?',
        instruction: 'Classe chaque groupe en MAJUSCULES dans la bonne colonne.',
        difficulty: 1,
        categories: [
          { id: 'co', label: 'Complément d’objet (COD / COI)' },
          { id: 'cc', label: 'Complément circonstanciel (CC)' },
        ],
        items: [
          { id: 'c1', text: 'Nora console SON VOISIN.', categoryId: 'co', explanation: 'Console QUI ? Non déplaçable → COD.' },
          { id: 'c2', text: 'PENDANT LA RÉCRÉATION, nous jouons.', categoryId: 'cc', explanation: 'Quand ? Déplaçable → CCT.' },
          { id: 'c3', text: 'Il parle À LA MAÎTRESSE.', categoryId: 'co', explanation: 'Parle À QUI ? → COI.' },
          { id: 'c4', text: 'Elle sourit AVEC DOUCEUR.', categoryId: 'cc', explanation: 'Comment ? Déplaçable → CCM.' },
          { id: 'c5', text: 'SOUS LE PRÉAU, trois amis discutent.', categoryId: 'cc', explanation: 'Où ? Déplaçable → CCL.' },
          { id: 'c6', text: 'Nous respectons NOS DIFFÉRENCES.', categoryId: 'co', explanation: 'Respectons QUOI ? → COD.' },
        ],
      },
      {
        id: 'gram-14-ex-2',
        type: 'qcm',
        title: 'Même préposition, fonction différente !',
        instruction: 'Observe attentivement le groupe entre guillemets et choisis sa vraie fonction.',
        difficulty: 2,
        questions: [
          {
            id: 'q1',
            prompt: '« Samia téléphone « à son père ». »',
            options: ['COI', 'CC de lieu', 'CC de temps'],
            correctIndex: 0,
            explanation: 'Téléphone À QUI ? → COI.',
          },
          {
            id: 'q2',
            prompt: '« Samia retrouve ses amis « à midi ». »',
            options: ['COI', 'CC de temps', 'COD'],
            correctIndex: 1,
            explanation: 'Retrouve ses amis QUAND ? → CC de temps.',
          },
          {
            id: 'q3',
            prompt: '« Les élèves discutent « à la bibliothèque ». »',
            options: ['COI', 'COD', 'CC de lieu'],
            correctIndex: 2,
            explanation: 'Discutent OÙ ? → CC de lieu.',
          },
          {
            id: 'q4',
            prompt: '« Ils se souviennent « de cette belle journée ». »',
            options: ['COI', 'CC de temps', 'CC de manière'],
            correctIndex: 0,
            explanation: 'Se souviennent DE QUOI ? Non déplaçable → COI.',
          },
        ],
      },
      {
        id: 'gram-14-ex-3',
        type: 'association',
        title: 'Analyser tous les compléments d’une phrase',
        instruction: 'Dans la phrase « Chaque matin, dans la cour, Maya prête son ballon à Paul avec joie. », associe chaque groupe à sa fonction.',
        difficulty: 2,
        leftHeader: 'Groupe de mots',
        rightHeader: 'Fonction',
        pairs: [
          { id: 'p1', left: 'Chaque matin', right: 'CC de temps', explanation: 'Répond à QUAND ?' },
          { id: 'p2', left: 'dans la cour', right: 'CC de lieu', explanation: 'Répond à OÙ ?' },
          { id: 'p3', left: 'son ballon', right: 'COD', explanation: 'Prête QUOI ?' },
          { id: 'p4', left: 'à Paul', right: 'COI', explanation: 'Prête À QUI ?' },
          { id: 'p5', left: 'avec joie', right: 'CC de manière', explanation: 'Répond à COMMENT ?' },
        ],
      },
      {
        id: 'gram-14-ex-4',
        type: 'identification',
        title: 'Repérer uniquement les compléments d’objet (CO)',
        instruction: 'Clique uniquement sur les mots du COD ou du COI (ignore les CC !).',
        difficulty: 2,
        sentences: [
          {
            id: 's1',
            prompt: 'Clique sur le COD (pas sur le CC) :',
            tokens: ['Hier,', 'Léo', 'a', 'aidé', 'son', 'ami', 'dans', 'la', 'cour.'],
            targetIndices: [4, 5],
            explanation: '« son ami » est le COD ; « Hier » (CCT) et « dans la cour » (CCL) sont des CC.',
          },
          {
            id: 's2',
            prompt: 'Clique sur le COI (pas sur le CC) :',
            tokens: ['Calmement,', 'elle', 'répond', 'au', 'directeur.'],
            targetIndices: [3, 4],
            explanation: '« au directeur » est COI ; « Calmement » est CCM.',
          },
          {
            id: 's3',
            prompt: 'Clique sur le COD :',
            tokens: ['Chaque', 'jour,', 'nous', 'pratiquons', 'le', 'respect.'],
            targetIndices: [4, 5],
            explanation: '« le respect » est le COD ; « Chaque jour » est CCT.',
          },
        ],
      },
      {
        id: 'gram-14-ex-5',
        type: 'vrai_faux',
        title: 'Défi final : vrai ou faux sur CO et CC',
        instruction: 'Indique si chaque analyse est exacte.',
        difficulty: 3,
        items: [
          {
            id: 'vf1',
            statement: 'Dans « Il parle à voix basse », « à voix basse » est un CC de manière (Comment ?).',
            isTrue: true,
            explanation: 'Vrai ! Il répond à la question « comment parle-t-il ? » et pas « à qui ? ».',
          },
          {
            id: 'vf2',
            statement: 'Dans « Il parle à son frère », « à son frère » est un CC de lieu.',
            isTrue: false,
            explanation: 'Faux ! Il parle À QUI ? C’est un COI.',
          },
          {
            id: 'vf3',
            statement: 'Une phrase minimale sans CC peut encore contenir un COD ou un COI.',
            isTrue: true,
            explanation: 'Vrai ! Car les CO sont essentiels au sens du verbe.',
          },
        ],
      },
    ],
  },
  {
    id: 'gram-15',
    domainId: 'grammaire',
    numberLabel: '15',
    sectionTitle: 'Phrase simple et phrase complexe',
    title: 'Les constituants de la phrase',
    shortDescription:
      'Identifier les trois grands groupes de la phrase : groupe sujet, groupe verbal et compléments de phrase (CC), et réduire une phrase à sa phrase minimale.',
    badge: {
      id: 'badge-gram-15',
      title: 'Architecte de la Phrase',
      subtitle: 'Constituants de la phrase maîtrisés',
      icon: 'shield',
    },
    lesson: {
      introSituation: {
        contextLabel: 'Démonter et reconstruire une phrase',
        text: '« Chaque jeudi, [les élèves de CM2] [préparent un atelier d’entraide] [dans la salle polyvalente]. »',
        observation:
          'La phrase est formée de 3 grands blocs : le groupe sujet (GS), le groupe verbal (GV) et les compléments de phrase (CC).',
      },
      sections: [
        {
          heading: '1. Les deux constituants obligatoires : GS + GV',
          explanation:
            'Pour être grammaticalement correcte et complète, une phrase verbale a besoin de deux groupes essentiels :',
          bullets: [
            'Le groupe sujet (GS) : indique de qui ou de quoi on parle (« les élèves de CM2 »).',
            'Le groupe verbal (GV) : contient le verbe conjugué et ses compléments essentiels — COD, COI ou attribut (« préparent un atelier d’entraide »).',
          ],
        },
        {
          heading: '2. La phrase minimale et la phrase enrichie',
          explanation:
            'Si l’on supprime tous les compléments facultatifs (CC) et expansions non indispensables, on obtient la phrase minimale (GS + GV) :',
          examples: [
            {
              sentence: 'Hier, dans la cour, Inès a rassuré son camarade avec gentillesse.',
              highlight: 'Phrase minimale : Inès a rassuré son camarade.',
            },
          ],
        },
      ],
      visual: {
        type: 'sentence_blocks',
        title: 'Les 3 grands constituants de la phrase',
        rows: [
          {
            label: 'Phrase complète',
            tokens: [
              { text: 'Ce matin,', role: 'Complément de phrase (CC)', color: 'amber' },
              { text: 'les délégués', role: 'Groupe sujet (GS)', color: 'green' },
              { text: 'présentent la charte.', role: 'Groupe verbal (GV)', color: 'teal' },
            ],
          },
          {
            label: 'Phrase minimale',
            tokens: [
              { text: 'Les délégués', role: 'Groupe sujet (GS)', color: 'green' },
              { text: 'présentent la charte.', role: 'Groupe verbal (GV)', color: 'teal' },
            ],
          },
        ],
      },
      callouts: [
        {
          kind: 'retenir',
          title: 'À retenir',
          content:
            'Le groupe verbal (GV) regroupe le verbe ET ses compléments essentiels (COD, COI, attribut), mais JAMAIS les compléments circonstanciels.',
        },
        {
          kind: 'astuce',
          title: 'Attention aux phrases non verbales !',
          content:
            'Un titre ou un slogan sans verbe conjugué est une phrase nominale (non verbale) : « Tous unis contre le harcèlement ! »',
        },
      ],
    },
    exercises: [
      {
        id: 'gram-15-ex-1',
        type: 'association',
        title: 'Découper une phrase en constituants',
        instruction: 'Dans la phrase « Pendant la pause, la médiatrice écoute les deux élèves avec calme. », associe chaque bloc à son rôle.',
        difficulty: 1,
        leftHeader: 'Bloc de la phrase',
        rightHeader: 'Constituant',
        pairs: [
          { id: 'p1', left: 'Pendant la pause,', right: 'Complément de phrase (CCT)', explanation: 'Déplaçable et supprimable.' },
          { id: 'p2', left: 'la médiatrice', right: 'Groupe sujet (GS)', explanation: 'Fait l’action d’écouter.' },
          { id: 'p3', left: 'écoute les deux élèves', right: 'Groupe verbal (GV)', explanation: 'Verbe + COD essentiel.' },
          { id: 'p4', left: 'avec calme.', right: 'Complément de phrase (CCM)', explanation: 'Précise la manière, supprimable.' },
        ],
      },
      {
        id: 'gram-15-ex-2',
        type: 'qcm',
        title: 'Trouver la phrase minimale',
        instruction: 'Choisis la vraie phrase minimale (sans perdre de complément essentiel !).',
        difficulty: 1,
        questions: [
          {
            id: 'q1',
            prompt: '« Ce matin, Paul prête son stylo à son voisin dans la classe. »',
            options: [
              'Paul prête.',
              'Paul prête son stylo à son voisin.',
              'Ce matin, dans la classe.',
            ],
            correctIndex: 1,
            explanation: 'Le verbe « prêter » a besoin de ses CO (« son stylo à son voisin ») dans le GV.',
          },
          {
            id: 'q2',
            prompt: '« Depuis lundi, toute la classe semble très sereine. »',
            options: [
              'Toute la classe semble.',
              'Toute la classe semble sereine.',
              'Depuis lundi, très sereine.',
            ],
            correctIndex: 1,
            explanation: 'L’attribut « sereine » fait partie du groupe verbal essentiel.',
          },
          {
            id: 'q3',
            prompt: '« Sous le préau, les enfants rient joyeusement. »',
            options: ['Les enfants rient.', 'Sous le préau, rient.', 'Les enfants joyeusement.'],
            correctIndex: 0,
            explanation: '« rire » n’a pas besoin de complément d’objet : « Les enfants rient. » est complète.',
          },
        ],
      },
      {
        id: 'gram-15-ex-3',
        type: 'identification',
        title: 'Repérer tout le groupe verbal (GV)',
        instruction: 'Clique sur tous les mots qui appartiennent au groupe verbal (verbe + CO/attribut, sans les CC).',
        difficulty: 2,
        sentences: [
          {
            id: 's1',
            prompt: 'Clique sur le groupe verbal :',
            tokens: ['Hier,', 'Clara', 'a', 'défendu', 'son', 'ami.'],
            targetIndices: [2, 3, 4, 5],
            explanation: 'Le GV est « a défendu son ami » (verbe + COD).',
          },
          {
            id: 's2',
            prompt: 'Clique sur le groupe verbal :',
            tokens: ['Les', 'élèves', 'écrivent', 'une', 'lettre', 'en', 'classe.'],
            targetIndices: [2, 3, 4],
            explanation: 'Le GV est « écrivent une lettre » (« en classe » est un CCL).',
          },
          {
            id: 's3',
            prompt: 'Clique sur le groupe verbal :',
            tokens: ['Aujourd’hui,', 'Noa', 'paraît', 'heureux.'],
            targetIndices: [2, 3],
            explanation: 'Le GV est « paraît heureux » (verbe d’état + attribut).',
          },
        ],
      },
      {
        id: 'gram-15-ex-4',
        type: 'classement',
        title: 'Phrase verbale ou phrase nominale ?',
        instruction: 'Classe chaque phrase selon qu’elle contient un verbe conjugué ou non.',
        difficulty: 2,
        categories: [
          { id: 'verb', label: 'Phrase verbale' },
          { id: 'nom', label: 'Phrase nominale (sans verbe)' },
        ],
        items: [
          { id: 'c1', text: 'Bravo pour votre solidarité !', categoryId: 'nom', explanation: 'Aucun verbe conjugué.' },
          { id: 'c2', text: 'Nous défendons nos camarades.', categoryId: 'verb', explanation: 'Contient le verbe conjugué « défendons ».' },
          { id: 'c3', text: 'Non au harcèlement scolaire !', categoryId: 'nom', explanation: 'Slogan sans verbe conjugué.' },
          { id: 'c4', text: 'Un accueil chaleureux pour tous !', categoryId: 'nom', explanation: 'Groupe nominal sans verbe.' },
          { id: 'c5', text: 'Parle à un adulte de confiance.', categoryId: 'verb', explanation: 'Contient le verbe à l’impératif « Parle ».' },
          { id: 'c6', text: 'L’amitié grandit chaque jour.', categoryId: 'verb', explanation: 'Contient le verbe conjugué « grandit ».' },
        ],
      },
      {
        id: 'gram-15-ex-5',
        type: 'ordre',
        title: 'Assembler les constituants d’une phrase',
        instruction: 'Place les constituants dans l’ordre : CC + GS + GV.',
        difficulty: 3,
        items: [
          {
            id: 'o1',
            prompt: 'Ordre demandé : CC + GS + GV',
            correctOrder: ['Chaque semaine,', 'les élèves de CM2', 'organisent un conseil de classe.'],
            explanation: 'CCT (« Chaque semaine, ») + GS (« les élèves de CM2 ») + GV.',
          },
          {
            id: 'o2',
            prompt: 'Ordre demandé : CC + GS + GV',
            correctOrder: ['Dans le couloir,', 'une élève attentive', 'ramasse les cahiers de son voisin.'],
            explanation: 'CCL + GS + GV.',
          },
          {
            id: 'o3',
            prompt: 'Ordre demandé : CC + GS + GV',
            correctOrder: ['Avec bienveillance,', 'le maître', 'rassure le petit groupe.'],
            explanation: 'CCM + GS + GV.',
          },
        ],
      },
    ],
  },
  {
    id: 'gram-16',
    domainId: 'grammaire',
    numberLabel: '16',
    sectionTitle: 'Phrase simple et phrase complexe',
    title: 'La phrase complexe',
    shortDescription:
      'Distinguer phrase simple (1 verbe conjugué) et phrase complexe (plusieurs propositions) reliées par juxtaposition, coordination ou subordination.',
    badge: {
      id: 'badge-gram-16',
      title: 'Bâtisseur de Phrases Complexes',
      subtitle: 'La phrase complexe maîtrisée',
      icon: 'bridge',
    },
    lesson: {
      introSituation: {
        contextLabel: 'Relier plusieurs actions',
        text: '« Paul reste silencieux, mais Maya s’approche parce qu’elle voit sa tristesse. »',
        observation:
          'Cette phrase contient TROIS verbes conjugués (« reste », « s’approche », « voit ») donc trois propositions reliées entre elles : c’est une phrase complexe !',
      },
      sections: [
        {
          heading: '1. Phrase simple vs phrase complexe',
          explanation:
            'Pour savoir si une phrase est simple ou complexe, compte ses VERBES CONJUGUÉS :',
          bullets: [
            'Phrase simple = 1 seul verbe conjugué = 1 seule proposition (« Léo invite Samia. »).',
            'Phrase complexe = 2 verbes conjugués ou plus = autant de propositions que de verbes conjugués.',
          ],
        },
        {
          heading: '2. Les trois façons de relier les propositions',
          explanation: 'Dans une phrase complexe, les propositions peuvent être :',
          bullets: [
            'Juxtaposées : séparées par un signe de ponctuation (, ; :) → « Il sourit, il se sent mieux. »',
            'Coordonnées : reliées par une conjonction de coordination (mais, ou, et, donc, or, ni, car) → « Il hésite mais il ose parler. »',
            'Subordonnées : introduites par un mot subordonnant (qui, que, quand, parce que, si…) → « Elle intervient quand elle voit une injustice. »',
          ],
        },
      ],
      visual: {
        type: 'comparison',
        title: 'Les 3 liens dans la phrase complexe',
        columns: [
          {
            heading: 'Juxtaposition',
            subtitle: 'Virgule, point-virgule, deux-points',
            examples: ['Il arrive, il salue tout le monde.'],
            accent: 'green',
          },
          {
            heading: 'Coordination',
            subtitle: 'mais, ou, et, donc, or, ni, car',
            examples: ['Il a peur mais il appelle le 3018.'],
            accent: 'teal',
          },
          {
            heading: 'Subordination',
            subtitle: 'qui, que, quand, parce que, si…',
            examples: ['Je t’aide parce que tu es mon ami.'],
            accent: 'magenta',
          },
        ],
      },
      callouts: [
        {
          kind: 'retenir',
          title: 'À retenir',
          content:
            'Attention ! Un verbe à l’infinitif ne compte pas pour une proposition : « Elle veut aider son ami » n’a qu’un verbe conjugué (« veut ») → c’est une phrase SIMPLE.',
        },
        {
          kind: 'astuce',
          title: 'Retenir les 7 conjonctions de coordination',
          content:
            '« Mais où est donc Ornicar ? » → mais, ou, et, donc, or, ni, car !',
        },
      ],
    },
    exercises: [
      {
        id: 'gram-16-ex-1',
        type: 'classement',
        title: 'Phrase simple ou phrase complexe ?',
        instruction: 'Compte les verbes conjugués pour classer chaque phrase.',
        difficulty: 1,
        categories: [
          { id: 'simple', label: 'Phrase simple (1 verbe conjugué)' },
          { id: 'complexe', label: 'Phrase complexe (2+ verbes conjugués)' },
        ],
        items: [
          { id: 'c1', text: 'Noa veut aider le nouvel élève.', categoryId: 'simple', explanation: '1 seul verbe conjugué (« veut » ; « aider » est à l’infinitif).' },
          { id: 'c2', text: 'Nora sourit et elle lui tend la main.', categoryId: 'complexe', explanation: '2 verbes conjugués : « sourit » et « tend ».' },
          { id: 'c3', text: 'Dans la cour, tous les enfants jouent ensemble.', categoryId: 'simple', explanation: '1 seul verbe conjugué : « jouent ».' },
          { id: 'c4', text: 'Il prévient un adulte car la dispute continue.', categoryId: 'complexe', explanation: '2 verbes conjugués : « prévient » et « continue ».' },
          { id: 'c5', text: 'La cloche sonne, les élèves se rangent.', categoryId: 'complexe', explanation: '2 verbes conjugués : « sonne » et « se rangent ».' },
          { id: 'c6', text: 'Chaque camarade mérite d’être respecté.', categoryId: 'simple', explanation: '1 seul verbe conjugué : « mérite ».' },
        ],
      },
      {
        id: 'gram-16-ex-2',
        type: 'qcm',
        title: 'Juxtaposition, coordination ou subordination ?',
        instruction: 'Indique comment sont reliées les propositions de chaque phrase complexe.',
        difficulty: 2,
        questions: [
          {
            id: 'q1',
            prompt: '« Emma voit Léo triste, elle s’assoit près de lui. »',
            options: ['Juxtaposition', 'Coordination', 'Subordination'],
            correctIndex: 0,
            explanation: 'Les deux propositions sont séparées par une virgule → juxtaposition.',
          },
          {
            id: 'q2',
            prompt: '« Il était timide mais la classe l’a vite accueilli. »',
            options: ['Juxtaposition', 'Coordination', 'Subordination'],
            correctIndex: 1,
            explanation: 'Elles sont reliées par la conjonction de coordination « mais ».',
          },
          {
            id: 'q3',
            prompt: '« Préviens un adulte si quelqu’un se moque de toi. »',
            options: ['Juxtaposition', 'Coordination', 'Subordination'],
            correctIndex: 2,
            explanation: '« si » est une conjonction de subordination.',
          },
          {
            id: 'q4',
            prompt: '« Nous sommes solidaires car personne ne doit rester seul. »',
            options: ['Juxtaposition', 'Coordination', 'Subordination'],
            correctIndex: 1,
            explanation: '« car » est une conjonction de coordination (Mais où est donc Ornicar).',
          },
        ],
      },
      {
        id: 'gram-16-ex-3',
        type: 'texte_trous',
        title: 'Relier deux propositions avec le bon mot lien',
        instruction: 'Choisis le connecteur qui exprime le bon lien logique entre les propositions.',
        difficulty: 2,
        mode: 'choices',
        items: [
          {
            id: 't1',
            before: 'Samia a parlé à la maîtresse, ',
            after: ' le problème a été réglé rapidement.',
            choices: ['donc', 'mais', 'ni'],
            acceptedAnswers: ['donc'],
            explanation: '« donc » introduit la conséquence.',
          },
          {
            id: 't2',
            before: 'Tom voulait rester seul ',
            after: ' il s’est laissé convaincre de jouer.',
            choices: ['car', 'mais', 'donc'],
            acceptedAnswers: ['mais'],
            explanation: '« mais » exprime l’opposition.',
          },
          {
            id: 't3',
            before: 'J’admire les témoins ',
            after: ' osent dire stop aux moqueries.',
            choices: ['qui', 'ou', 'ni'],
            acceptedAnswers: ['qui'],
            explanation: 'Le pronom relatif « qui » introduit une proposition subordonnée.',
          },
          {
            id: 't4',
            before: 'Nous aimons cette classe ',
            after: ' tout le monde s’entraide.',
            choices: ['parce que', 'mais', 'ou'],
            acceptedAnswers: ['parce que'],
            explanation: '« parce que » exprime la cause.',
          },
        ],
      },
      {
        id: 'gram-16-ex-4',
        type: 'identification',
        title: 'Repérer tous les verbes conjugués de la phrase complexe',
        instruction: 'Clique sur TOUS les verbes conjugués pour compter les propositions.',
        difficulty: 2,
        sentences: [
          {
            id: 's1',
            prompt: 'Clique sur les 2 verbes conjugués :',
            tokens: ['Léo', 'sourit', 'quand', 'ses', 'amis', 'arrivent.'],
            targetIndices: [1, 5],
            explanation: '« sourit » et « arrivent » → 2 propositions.',
          },
          {
            id: 's2',
            prompt: 'Clique sur les 3 verbes conjugués :',
            tokens: ['Elle', 'écoute,', 'comprend', 'et', 'rassure', 'Paul.'],
            targetIndices: [1, 2, 4],
            explanation: '« écoute », « comprend » et « rassure » → 3 propositions.',
          },
          {
            id: 's3',
            prompt: 'Clique sur les 2 verbes conjugués (attention à l’infinitif) :',
            tokens: ['Nous', 'voulons', 'aider', 'car', 'c’est', 'important.'],
            targetIndices: [1, 4],
            explanation: '« voulons » et « est » (dans c’est) sont conjugués ; « aider » est à l’infinitif.',
          },
        ],
      },
      {
        id: 'gram-16-ex-5',
        type: 'ordre',
        title: 'Construire des phrases complexes bien structurées',
        instruction: 'Remets les blocs dans l’ordre pour former des phrases complexes cohérentes.',
        difficulty: 3,
        items: [
          {
            id: 'o1',
            prompt: 'Phrase complexe coordonnée (cause) :',
            correctOrder: ['Nous intervenons', 'car', 'le silence', 'laisse durer les moqueries.'],
            explanation: 'Deux propositions reliées par « car ».',
          },
          {
            id: 'o2',
            prompt: 'Phrase complexe avec subordonnée (condition) :',
            correctOrder: ['Si tu vois', 'un ami isolé,', 'propose-lui', 'de jouer avec toi.'],
            explanation: 'Proposition subordonnée introduite par « Si » + proposition principale.',
          },
          {
            id: 'o3',
            prompt: 'Phrase complexe avec pronom relatif « qui » :',
            correctOrder: ['J’apprécie', 'les camarades', 'qui écoutent', 'sans juger.'],
            explanation: 'Proposition subordonnée relative « qui écoutent sans juger ».',
          },
        ],
      },
    ],
  },
];
