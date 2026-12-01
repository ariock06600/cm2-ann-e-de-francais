import type { ChapterDefinition } from '../types/curriculum';

export const LECTURE_CHAPTERS: ChapterDefinition[] = [
  {
    id: 'lect-implicite',
    domainId: 'lecture',
    numberLabel: 'L1',
    sectionTitle: 'Lecture & Compréhension',
    title: 'Comprendre un récit : personnages, émotions et implicite',
    shortDescription:
      'Repérer les informations explicites et comprendre les indices cachés (l’implicite) sur les émotions des personnages.',
    badge: {
      id: 'badge-lect-imp',
      title: 'Lecteur Perspicace',
      subtitle: 'Tu sais lire entre les lignes avec finesse !',
      icon: 'book',
    },
    lesson: {
      introSituation: {
        contextLabel: 'Lire entre les lignes',
        text: '« En arrivant devant le portail, Tom serra fort les bretelles de son sac et fixa ses chaussures. Quand Léa lui demanda s’il allait bien, sa voix trembla : “Oui, ça va...” »',
        observation:
          'Le texte ne dit jamais le mot « peur » ou « triste ». Pourtant, grâce aux indices (serrer son sac, baisser les yeux, voix qui tremble), le lecteur comprend ce que ressent Tom !',
      },
      sections: [
        {
          heading: '1. Explicite et implicite',
          explanation:
            'Dans un récit, l’auteur donne deux sortes d’informations :',
          bullets: [
            'L’explicite : ce qui est écrit noir sur blanc dans le texte (le nom des personnages, le lieu, une action précise).',
            'L’implicite : ce que l’auteur laisse deviner grâce aux gestes, aux paroles, aux silences ou aux réactions des personnages.',
          ],
        },
        {
          heading: '2. Repérer qui est désigné par les pronoms (les substituts)',
          explanation:
            'Pour éviter de répéter un prénom, l’auteur utilise des pronoms (il, elle, lui, leur) ou des groupes nominaux (le nouvel élève, son voisin, la déléguée). Savoir qui est qui évite les contresens !',
          examples: [
            {
              sentence: 'Sami aperçoit Paul près du mur. Il s’approche de lui et le salue.',
              highlight: 'Il = Sami | lui / le = Paul',
            },
          ],
        },
      ],
      visual: {
        type: 'steps',
        title: 'Comment déduire une émotion implicite ?',
        steps: [
          {
            stepNumber: '1',
            heading: 'Observe les gestes et attitudes',
            detail: 'Un regard fuyant, des épaules rentrées ou un grand sourire sont des indices.',
            example: '« Elle garde les yeux baissés sur son plateau. »',
          },
          {
            stepNumber: '2',
            heading: 'Écoute la manière de parler',
            detail: 'Les verbes de parole (murmurer, hésiter, s’écrier) révèlent le ton.',
            example: '« “Laisse tomber”, murmura-t-il en reculant. »',
          },
          {
            stepNumber: '3',
            heading: 'Relie à la situation',
            detail: 'Combine les indices du texte avec ce que tu sais de la vie quotidienne.',
            example: 'On comprend qu’il est blessé et qu’il a besoin de soutien.',
          },
        ],
      },
      callouts: [
        {
          kind: 'retenir',
          title: 'À retenir',
          content:
            'En compréhension de lecture, justifie toujours ta réponse en retrouvant un indice précis dans le texte !',
        },
        {
          kind: 'astuce',
          title: 'Attention aux substituts',
          content:
            'Quand tu croises « il », « elle », « lui » ou « eux », remonte une phrase en arrière pour vérifier exactement de quel personnage on parle.',
        },
      ],
    },
    exercises: [
      {
        id: 'lect-imp-ex1',
        type: 'qcm',
        title: 'Lire et analyser un court récit',
        instruction:
          'Lis attentivement le récit « Le banc du marronnier », puis réponds aux 4 questions de compréhension.',
        difficulty: 1,
        passage: {
          title: 'Le banc du marronnier',
          text: 'Depuis trois jours, Noam mangeait vite à la cantine puis allait s’asseoir seul sous le grand marronnier, un livre ouvert sur les genoux. Pourtant, il ne tournait jamais les pages. Chaque fois qu’un groupe de CM2 passait en riant près de lui, il baissait la tête un peu plus bas.\nCe jeudi-là, Maëlle remarqua son manège. Elle posa son ballon contre le mur, marcha vers le marronnier et s’assit à côté de lui.\n— Il a l’air passionnant ton livre... tu es encore à la page 4 ? plaisanta-t-elle doucement.\nNoam releva les yeux, surpris, puis un vrai sourire éclaira son visage.',
        },
        questions: [
          {
            id: 'q1',
            prompt: 'Que révèle l’indice « il ne tournait jamais les pages » ?',
            options: [
              'Noam lit très lentement parce que le livre est difficile.',
              'Noam fait semblant de lire pour cacher qu’il se sent seul ou mal à l’aise.',
              'Noam a oublié ses lunettes en classe.',
            ],
            correctIndex: 1,
            explanation: 'C’est un indice implicite : il reste à la page 4 et baisse la tête quand le groupe passe.',
          },
          {
            id: 'q2',
            prompt: 'Pourquoi Maëlle pose-t-elle son ballon contre le mur ?',
            options: [
              'Parce qu’elle n’aime plus jouer au ballon.',
              'Parce que la récréation est terminée.',
              'Pour prendre le temps d’aller tenir compagnie à Noam.',
            ],
            correctIndex: 2,
            explanation: 'Elle interrompt son jeu volontairement pour aller vers Noam qui semble isolé.',
          },
          {
            id: 'q3',
            prompt: 'Dans la phrase « Elle posa son ballon [...] et s’assit à côté de lui », qui désigne « lui » ?',
            options: ['Le marronnier', 'Noam', 'Le ballon', 'Un groupe de CM2'],
            correctIndex: 1,
            explanation: 'Le pronom « lui » reprend « Noam ».',
          },
          {
            id: 'q4',
            prompt: 'Comment réagit Noam à la fin de l’extrait ?',
            options: [
              'Il est fâché que Maëlle l’interrompe.',
              'Il est soulagé et heureux qu’on s’intéresse à lui.',
              'Il quitte le banc sans répondre.',
            ],
            correctIndex: 1,
            explanation: 'L’indice « un vrai sourire éclaira son visage » montre son soulagement et sa joie.',
          },
        ],
      },
      {
        id: 'lect-imp-ex2',
        type: 'vrai_faux',
        title: 'Distinguer explicite et implicite',
        instruction:
          'À propos du récit « Le banc du marronnier », indique si chaque affirmation est vraie ou fausse.',
        difficulty: 2,
        passage: {
          title: 'Rappel du texte',
          text: 'Depuis trois jours, Noam s’assoit seul sous le marronnier sans tourner les pages de son livre. Maëlle pose son ballon, vient s’asseoir à côté de lui et lui parle doucement. Noam lui adresse alors un vrai sourire.',
        },
        items: [
          {
            id: 'vf1',
            statement: 'Le texte écrit explicitement que Noam est triste.',
            isTrue: false,
            explanation: 'Faux ! Le mot « triste » n’apparaît pas : c’est implicite grâce à ses gestes.',
          },
          {
            id: 'vf2',
            statement: 'On sait explicitement que la scène se déroule un jeudi.',
            isTrue: true,
            explanation: 'Vrai ! Le texte indique précisément « Ce jeudi-là ».',
          },
          {
            id: 'vf3',
            statement: 'L’adverbe « doucement » montre que Maëlle se moque méchamment de Noam.',
            isTrue: false,
            explanation: 'Faux ! « doucement » montre au contraire une plaisanterie gentille et rassurante.',
          },
          {
            id: 'vf4',
            statement: 'Le texte laisse comprendre que l’isolement de Noam dure depuis plusieurs jours.',
            isTrue: true,
            explanation: 'Vrai ! « Depuis trois jours » indique que la situation se répète.',
          },
        ],
      },
      {
        id: 'lect-imp-ex3',
        type: 'association',
        title: 'Relier les indices du texte aux émotions',
        instruction:
          'Associe chaque indice comportemental (implicite) à l’émotion qu’il révèle chez un personnage.',
        difficulty: 2,
        leftHeader: 'Indices dans un récit',
        rightHeader: 'Émotion suggérée',
        pairs: [
          {
            id: 'p1',
            left: 'Il serre les poings et fronce les sourcils.',
            right: 'La colère ou l’indignation',
            explanation: 'Poings serrés et sourcils froncés traduisent la colère.',
          },
          {
            id: 'p2',
            left: 'Elle rougit et cache son dessin sous son cahier.',
            right: 'La gêne ou la timidité',
            explanation: 'Rougir et cacher son travail révèle la timidité ou la peur du jugement.',
          },
          {
            id: 'p3',
            left: 'Il pousse un long soupir et ses épaules se détendent.',
            right: 'Le soulagement',
            explanation: 'Les épaules qui se relâchent montrent que la tension disparaît.',
          },
          {
            id: 'p4',
            left: 'Ses yeux brillent et elle se redresse fièrement.',
            right: 'La fierté et la confiance',
            explanation: 'Regard brillant et posture droite expriment la confiance retrouvée.',
          },
        ],
      },
      {
        id: 'lect-imp-ex4',
        type: 'texte_trous',
        title: 'Identifier les substituts dans un paragraphe',
        instruction:
          'Lis ce court passage et choisis quel personnage est remplacé par chaque mot souligné.',
        difficulty: 2,
        passage: {
          title: 'Dans le couloir',
          text: 'Yanis vit que deux grands empêchaient Chloé d’ouvrir son casier. Sans hésiter, [le garçon] alla prévenir Madame Darrieux. [Cette dernière] intervint immédiatement et [la jeune fille] put enfin récupérer ses affaires. Le lendemain, Chloé remercia [son camarade].',
        },
        mode: 'choices',
        items: [
          {
            id: 't1',
            before: 'Le groupe nominal « le garçon » désigne',
            after: '.',
            choices: ['Yanis', 'Chloé', 'Madame Darrieux'],
            acceptedAnswers: ['Yanis'],
            explanation: 'C’est Yanis qui va prévenir l’enseignante.',
          },
          {
            id: 't2',
            before: 'L’expression « Cette dernière » désigne',
            after: '.',
            choices: ['Chloé', 'Madame Darrieux', 'Yanis'],
            acceptedAnswers: ['Madame Darrieux'],
            explanation: '« Cette dernière » reprend le dernier personnage cité : Madame Darrieux.',
          },
          {
            id: 't3',
            before: 'Le groupe nominal « la jeune fille » désigne',
            after: '.',
            choices: ['Madame Darrieux', 'Chloé', 'Yanis'],
            acceptedAnswers: ['Chloé'],
            explanation: 'C’est Chloé qui retrouve l’accès à son casier.',
          },
          {
            id: 't4',
            before: 'Le groupe nominal « son camarade » désigne',
            after: '.',
            choices: ['Yanis', 'Madame Darrieux', 'un des deux grands'],
            acceptedAnswers: ['Yanis'],
            explanation: 'Chloé remercie Yanis qui a eu le bon réflexe d’alerter un adulte.',
          },
        ],
      },
      {
        id: 'lect-imp-ex5',
        type: 'identification',
        title: 'Cliquer sur les indices d’émotion dans les phrases',
        instruction:
          'Dans chaque phrase, clique sur le ou les mots qui servent d’indices pour deviner ce que ressent le personnage.',
        difficulty: 3,
        sentences: [
          {
            id: 's1',
            prompt: 'Clique sur les 2 mots qui montrent l’inquiétude de Lucas :',
            tokens: ['Lucas', 'hésite', 'devant', 'la', 'porte', 'en', 'tremblant.'],
            targetIndices: [1, 6],
            explanation: '« hésite » et « tremblant » montrent son inquiétude sans utiliser le mot « peur ».',
          },
          {
            id: 's2',
            prompt: 'Clique sur les 2 mots qui montrent la bienveillance de Nadia :',
            tokens: ['Nadia', 'sourit', 'chaleureusement', 'à', 'sa', 'nouvelle', 'voisine.'],
            targetIndices: [1, 2],
            explanation: '« sourit » et « chaleureusement » traduisent son accueil amical.',
          },
          {
            id: 's3',
            prompt: 'Clique sur les 2 mots qui montrent que l’ambiance s’apaise :',
            tokens: ['Les', 'tensions', 'disparaissent', 'et', 'la', 'classe', 'respire.'],
            targetIndices: [2, 6],
            explanation: '« disparaissent » et « respire » (sens figuré) indiquent le retour au calme.',
          },
        ],
      },
    ],
  },
  {
    id: 'lect-connecteurs',
    domainId: 'lecture',
    numberLabel: 'L2',
    sectionTitle: 'Lecture & Compréhension',
    title: 'Repérer l’enchaînement des faits et les connecteurs',
    shortDescription:
      'Suivre la chronologie d’un texte et comprendre les liens logiques (cause, conséquence, opposition) grâce aux connecteurs.',
    badge: {
      id: 'badge-lect-conn',
      title: 'Guide du Récit',
      subtitle: 'Tu suis la chronologie et la logique d’un texte !',
      icon: 'bridge',
    },
    lesson: {
      introSituation: {
        contextLabel: 'Comment les événements s’enchaînent',
        text: '« D’abord, des messages méchants ont circulé. Mais les délégués ont réagi vite ; ainsi, un débat a permis de tout apaiser. »',
        observation:
          'Les mots « D’abord », « Mais » et « ainsi » sont des connecteurs : ils indiquent l’ordre des événements et le lien logique entre les phrases.',
      },
      sections: [
        {
          heading: '1. Les connecteurs de temps (la chronologie)',
          explanation:
            'Ils organisent le récit étape par étape pour que le lecteur sache ce qui arrive avant, pendant et après :',
          bullets: [
            'Début : d’abord, tout d’abord, au début, un matin.',
            'Suite : ensuite, puis, alors, soudain, le lendemain.',
            'Fin : enfin, finalement, depuis ce jour.',
          ],
        },
        {
          heading: '2. Les connecteurs logiques (cause, conséquence, opposition)',
          explanation:
            'Ils expliquent POURQUOI un personnage agit ou quel est le résultat de son action :',
          bullets: [
            'La cause (pourquoi ?) : car, parce que, grâce à.',
            'La conséquence (quel résultat ?) : donc, alors, ainsi, c’est pourquoi.',
            'L’opposition (au contraire) : mais, pourtant, cependant.',
          ],
        },
      ],
      visual: {
        type: 'comparison',
        title: 'Les 4 familles de connecteurs à repérer en CM2',
        columns: [
          {
            heading: 'Temps & Chronologie',
            subtitle: 'Ordonner les étapes',
            examples: ['D’abord, ensuite, puis, enfin', 'Le lendemain, aussitôt'],
            accent: 'coral',
          },
          {
            heading: 'Logique (Cause / Effet / Opposition)',
            subtitle: 'Expliquer les liens',
            examples: [
              'Cause : car, parce que',
              'Conséquence : donc, ainsi',
              'Opposition : mais, pourtant',
            ],
            accent: 'teal',
          },
        ],
      },
      callouts: [
        {
          kind: 'retenir',
          title: 'À retenir',
          content:
            'Un bon lecteur repère les connecteurs comme des panneaux de signalisation : ils indiquent un tournant (« mais »), une explication (« car ») ou une conclusion (« finalement »).',
        },
        {
          kind: 'astuce',
          title: 'Cause vs Conséquence',
          content:
            'Ne confonds pas « car » (explique la cause avant) et « donc » (annonce la conséquence après) : « Il sourit car ses amis l’invitent » ↔ « Ses amis l’invitent, donc il sourit ».',
        },
      ],
    },
    exercises: [
      {
        id: 'lect-conn-ex1',
        type: 'classement',
        title: 'Classer les connecteurs selon leur rôle',
        instruction:
          'Range chaque connecteur dans sa bonne famille : Temps, Cause/Conséquence ou Opposition.',
        difficulty: 1,
        categories: [
          { id: 'temps', label: 'Temps' },
          { id: 'logique', label: 'Cause / Conséquence' },
          { id: 'opp', label: 'Opposition' },
        ],
        items: [
          {
            id: 'i1',
            text: 'ensuite',
            categoryId: 'temps',
            explanation: 'Indique la suite dans le temps.',
          },
          {
            id: 'i2',
            text: 'pourtant',
            categoryId: 'opp',
            explanation: 'Introduit une opposition (comme « mais »).',
          },
          {
            id: 'i3',
            text: 'parce que',
            categoryId: 'logique',
            explanation: 'Explique la cause d’un événement.',
          },
          {
            id: 'i4',
            text: 'donc',
            categoryId: 'logique',
            explanation: 'Introduit la conséquence.',
          },
          {
            id: 'i5',
            text: 'finalement',
            categoryId: 'temps',
            explanation: 'Marque la dernière étape d’un récit.',
          },
          {
            id: 'i6',
            text: 'cependant',
            categoryId: 'opp',
            explanation: 'Marque une opposition ou une nuance.',
          },
        ],
      },
      {
        id: 'lect-conn-ex2',
        type: 'ordre',
        title: 'Remettre un récit dans l’ordre chronologique',
        instruction:
          'Appuie-toi sur les connecteurs et la logique pour remettre chaque histoire dans le bon ordre.',
        difficulty: 2,
        items: [
          {
            id: 'o1',
            prompt: 'Reconstruis les 4 étapes de cette médiation :',
            correctOrder: [
              'D’abord, deux élèves se disputent pour un ballon.',
              'Soudain, les mots deviennent blessants.',
              'Alors, une médiatrice propose de faire une pause pour s’écouter.',
              'Finalement, ils inventent une règle pour jouer ensemble.',
            ],
            explanation: 'Les connecteurs « D’abord → Soudain → Alors → Finalement » guident la chronologie.',
          },
          {
            id: 'o2',
            prompt: 'Reconstruis les 4 étapes de ce message numérique :',
            correctOrder: [
              'Un soir, Lina reçoit un commentaire moqueur sur un jeu en ligne.',
              'D’abord, elle hésite à répondre sous le coup de la colère.',
              'Mais elle préfère faire une capture d’écran et en parler à ses parents.',
              'Grâce à ce réflexe, le compte malveillant est vite signalé.',
            ],
            explanation: 'Situation initiale → hésitation (« D’abord ») → tournant (« Mais ») → résolution (« Grâce à »).',
          },
          {
            id: 'o3',
            prompt: 'Reconstruis les 4 étapes du projet de classe :',
            correctOrder: [
              'Au début du mois, la classe remarque que certains élèves restent seuls.',
              'Ensuite, les CM2 réfléchissent ensemble à une solution.',
              'C’est pourquoi ils fabriquent un « banc de l’amitié » peint en couleurs vives.',
              'Depuis ce jour, plus personne n’hésite à demander un partenaire de jeu.',
            ],
            explanation: '« Au début → Ensuite → C’est pourquoi → Depuis ce jour » forme une progression parfaite.',
          },
        ],
      },
      {
        id: 'lect-conn-ex3',
        type: 'texte_trous',
        title: 'Compléter un récit avec les bons connecteurs',
        instruction:
          'Choisis le connecteur qui assure le bon lien logique dans chaque phrase.',
        difficulty: 2,
        mode: 'choices',
        items: [
          {
            id: 't1',
            before: 'Samira avait un peu peur d’intervenir,',
            after: 'elle a quand même dit que les moqueries devaient cesser.',
            choices: ['donc', 'mais', 'car'],
            acceptedAnswers: ['mais'],
            explanation: 'Il y a une opposition entre sa peur et son acte de courage → « mais ».',
          },
          {
            id: 't2',
            before: 'Le surveillant a pu aider Noah rapidement',
            after: 'ses camarades l’ont prévenu tout de suite.',
            choices: ['parce que', 'pourtant', 'donc'],
            acceptedAnswers: ['parce que'],
            explanation: 'On donne la cause de cette aide rapide → « parce que ».',
          },
          {
            id: 't3',
            before: 'Chacun a respecté le temps de parole ;',
            after: ', le conseil de classe a été très constructif.',
            choices: ['car', 'ainsi', 'cependant'],
            acceptedAnswers: ['ainsi'],
            explanation: 'On annonce le résultat (la conséquence) → « ainsi ».',
          },
          {
            id: 't4',
            before: 'Ils se sont d’abord écoutés,',
            after: 'ils ont trouvé un accord ensemble.',
            choices: ['puis', 'car', 'malgré'],
            acceptedAnswers: ['puis'],
            explanation: '« puis » indique la seconde étape dans le temps.',
          },
        ],
      },
      {
        id: 'lect-conn-ex4',
        type: 'qcm',
        title: 'Comprendre les liens de cause et de conséquence dans un texte',
        instruction:
          'Lis le texte « L’affiche du couloir » et réponds aux questions sur les liens logiques.',
        difficulty: 2,
        passage: {
          title: 'L’affiche du couloir',
          text: 'En novembre, les élèves de CM2 ont participé à la journée nationale contre le harcèlement. D’abord, ils ont lu des témoignages d’enfants pour mieux comprendre ce que ressent une personne mise à l’écart. Ensuite, ils ont réalisé de grandes affiches colorées, car ils voulaient que toute l’école connaisse le numéro 3018. Pourtant, certains CP ne savaient pas encore bien lire les longs textes. C’est pourquoi les CM2 ont ajouté des dessins clairs et sont allés expliquer leur travail dans chaque classe.',
        },
        questions: [
          {
            id: 'q1',
            prompt: 'Pourquoi les CM2 ont-ils réalisé de grandes affiches colorées ?',
            options: [
              'Pour décorer leur salle de classe.',
              'Parce qu’ils voulaient faire connaître le numéro 3018 à toute l’école.',
              'Pour gagner un concours de dessin.',
            ],
            correctIndex: 1,
            explanation: 'Le connecteur de cause « car » introduit exactement cette raison.',
          },
          {
            id: 'q2',
            prompt: 'Quel obstacle est introduit par le connecteur d’opposition « Pourtant » ?',
            options: [
              'Il manquait de la peinture.',
              'Certains élèves de CP ne savaient pas encore bien lire les longs textes.',
              'La directrice n’avait pas assez de murs.',
            ],
            correctIndex: 1,
            explanation: '« Pourtant » annonce le problème rencontré avec les plus jeunes lecteurs.',
          },
          {
            id: 'q3',
            prompt: 'Quelle a été la conséquence de cet obstacle (introduite par « C’est pourquoi ») ?',
            options: [
              'Ils ont abandonné le projet.',
              'Ils ont retiré les affiches du couloir.',
              'Ils ont ajouté des dessins clairs et sont allés expliquer leur travail aux classes.',
            ],
            correctIndex: 2,
            explanation: '« C’est pourquoi » introduit la solution choisie par les CM2.',
          },
          {
            id: 'q4',
            prompt: 'Quelle a été la toute première étape du projet ?',
            options: [
              'Peindre les affiches.',
              'Lire des témoignages d’enfants.',
              'Aller voir les CP.',
            ],
            correctIndex: 1,
            explanation: 'Le connecteur « D’abord » marque la première étape : lire des témoignages.',
          },
        ],
      },
      {
        id: 'lect-conn-ex5',
        type: 'vrai_faux',
        title: 'Vrai ou Faux sur les connecteurs',
        instruction:
          'Indique si chaque affirmation sur l’usage des connecteurs est vraie ou fausse.',
        difficulty: 3,
        items: [
          {
            id: 'vf1',
            statement: 'On peut remplacer « car » par « donc » sans changer le sens de la phrase.',
            isTrue: false,
            explanation: 'Faux ! « car » introduit une cause et « donc » introduit une conséquence : ils ont des rôles inverses.',
          },
          {
            id: 'vf2',
            statement: '« Pourtant » et « cependant » expriment tous les deux une opposition, comme « mais ».',
            isTrue: true,
            explanation: 'Vrai ! Ce sont des synonymes utiles pour varier ses connecteurs d’opposition.',
          },
          {
            id: 'vf3',
            statement: 'Les connecteurs de temps aident le lecteur à suivre l’ordre des événements.',
            isTrue: true,
            explanation: 'Vrai ! Sans eux, la chronologie d’un récit serait beaucoup moins claire.',
          },
          {
            id: 'vf4',
            statement: 'Dans « Grâce à ton soutien, il a retrouvé le sourire », « Grâce à » introduit une cause positive.',
            isTrue: true,
            explanation: 'Vrai ! « Grâce à » sert toujours à exprimer une cause qui entraîne un résultat positif.',
          },
        ],
      },
    ],
  },
  {
    id: 'lect-dialogue',
    domainId: 'lecture',
    numberLabel: 'L3',
    sectionTitle: 'Expression écrite',
    title: 'Rédiger un dialogue respectueux et bienveillant',
    shortDescription:
      'Maîtriser la ponctuation du dialogue (guillemets, tirets, verbes de parole) pour faire parler des personnages avec clarté.',
    badge: {
      id: 'badge-lect-dial',
      title: 'Artisan du Dialogue',
      subtitle: 'Tes dialogues sont vivants, clairs et bien ponctués !',
      icon: 'feather',
    },
    lesson: {
      introSituation: {
        contextLabel: 'Mettre en forme une conversation',
        text: '« — Viens t’asseoir avec nous, proposa Inès avec un grand sourire.\n— Merci beaucoup, répondit Paul, soulagé. »',
        observation:
          'Dans un dialogue bien écrit, chaque changement de personne qui parle se voit immédiatement grâce au retour à la ligne et au tiret !',
      },
      sections: [
        {
          heading: '1. Les 4 règles d’or de la ponctuation du dialogue',
          explanation:
            'Pour que ton lecteur sache toujours qui parle, respecte ces repères simples :',
          bullets: [
            '1. On annonce souvent le dialogue par deux-points (:) et on ouvre les guillemets («) au début.',
            '2. On va À LA LIGNE et on met un tiret (—) chaque fois qu’un nouveau personnage prend la parole.',
            '3. On n’oublie pas les points d’interrogation (?) ou d’exclamation (!) pour exprimer le ton.',
            '4. On ferme les guillemets (») à la toute fin du dialogue.',
          ],
        },
        {
          heading: '2. Varier les verbes de parole (éviter « dire » partout !)',
          explanation:
            'Plutôt que de répéter « dit-il » à chaque ligne, choisis un verbe précis qui montre l’émotion ou l’intention du personnage :',
          bullets: [
            'Pour questionner : demanda-t-elle, interrogea-t-il.',
            'Pour rassurer ou aider : rassura-t-elle, proposa-t-il, encouragea-t-elle.',
            'Pour parler doucement ou fort : murmura-t-il, chuchota-t-elle, s’écria-t-il.',
            'Attention à l’inversion du sujet dans le verbe de parole placé après les paroles : « proposa Inès », « répondit-il » !',
          ],
        },
      ],
      visual: {
        type: 'sentence_blocks',
        title: 'Anatomie d’une réplique de dialogue',
        caption: 'Repère la ponctuation et l’inversion du sujet dans l’incise.',
        rows: [
          {
            label: 'Réplique 1',
            tokens: [
              { text: '« —', role: 'Ouverture + tiret', color: 'coral' },
              { text: 'Veux-tu jouer avec nous ?', role: 'Paroles', color: 'slate' },
              { text: 'demanda', role: 'Verbe de parole', color: 'teal' },
              { text: 'Léo.', role: 'Sujet inversé', color: 'green' },
            ],
          },
          {
            label: 'Réplique 2',
            tokens: [
              { text: '—', role: 'Nouvel interlocuteur', color: 'coral' },
              { text: 'Avec plaisir !', role: 'Paroles', color: 'slate' },
              { text: 's’exclama', role: 'Verbe de parole', color: 'teal' },
              { text: 'Nora. »', role: 'Sujet + fermeture', color: 'green' },
            ],
          },
        ],
      },
      callouts: [
        {
          kind: 'retenir',
          title: 'À retenir',
          content:
            'Quand le verbe de parole est placé après la réplique, le sujet est inversé et on met un trait d’union si c’est un pronom : « répondit-elle », « murmura-t-il ».',
        },
        {
          kind: 'astuce',
          title: 'Le trait d’union euphonique (-t-)',
          content:
            'Si le verbe finit par une voyelle devant « il » ou « elle », ajoute « -t- » pour faciliter la prononciation : « proposa-t-il », « rassura-t-elle » !',
        },
      ],
    },
    exercises: [
      {
        id: 'lect-dial-ex1',
        type: 'qcm',
        title: 'Maîtriser les règles du dialogue',
        instruction:
          'Choisis la bonne réponse sur la ponctuation et les verbes de parole.',
        difficulty: 1,
        questions: [
          {
            id: 'q1',
            prompt: 'Que doit-on faire à chaque fois qu’un nouveau personnage prend la parole ?',
            options: [
              'Mettre tout sur la même ligne avec des virgules.',
              'Aller à la ligne et placer un tiret (—).',
              'Écrire en lettres majuscules.',
            ],
            correctIndex: 1,
            explanation: 'Le retour à la ligne suivi d’un tiret signale immédiatement le changement d’interlocuteur.',
          },
          {
            id: 'q2',
            prompt: 'Quelle incise de dialogue est correctement orthographiée ?',
            options: ['proposa-il', 'proposa-t-il', 'proposa t’il', 'proposat-il'],
            correctIndex: 1,
            explanation: 'Entre la voyelle finale « a » et « il », on place « -t- » entre deux traits d’union : « proposa-t-il ».',
          },
          {
            id: 'q3',
            prompt: 'Quel verbe de parole convient le mieux pour remplacer « dit » dans : « Ne t’inquiète pas, je vais t’aider, ... Clara » ?',
            options: ['hurla', 'rassura', 'interrogea', 'gronda'],
            correctIndex: 1,
            explanation: '« rassura » correspond exactement à l’intention bienveillante de Clara.',
          },
          {
            id: 'q4',
            prompt: 'Où place-t-on les guillemets fermants (») dans un dialogue de plusieurs répliques ?',
            options: [
              'À la fin de chaque phrase.',
              'Uniquement à la toute fin du dialogue.',
              'Juste avant le premier tiret.',
            ],
            correctIndex: 1,
            explanation: 'On ouvre les guillemets au début du dialogue et on les ferme uniquement à la fin de la dernière réplique.',
          },
        ],
      },
      {
        id: 'lect-dial-ex2',
        type: 'association',
        title: 'Choisir un verbe de parole précis',
        instruction:
          'Associe chaque réplique au verbe de parole qui correspond le mieux au ton employé.',
        difficulty: 1,
        leftHeader: 'Répliques',
        rightHeader: 'Verbes de parole',
        pairs: [
          {
            id: 'p1',
            left: '« Est-ce que tout va bien pour toi ? »',
            right: 'demanda-t-elle',
            explanation: 'C’est une question → « demanda-t-elle ».',
          },
          {
            id: 'p2',
            left: '« Chut, ne parle pas trop fort, j’ai peur... »',
            right: 'chuchota-t-il',
            explanation: 'Une voix très basse → « chuchota-t-il ».',
          },
          {
            id: 'p3',
            left: '« Arrêtez de vous moquer de lui ! »',
            right: 's’indigna-t-elle',
            explanation: 'Une réaction ferme contre une injustice → « s’indigna-t-elle ».',
          },
          {
            id: 'p4',
            left: '« Merci d’être resté avec moi. »',
            right: 'remercia-t-il',
            explanation: 'Exprimer sa gratitude → « remercia-t-il ».',
          },
        ],
      },
      {
        id: 'lect-dial-ex3',
        type: 'ordre',
        title: 'Reconstruire un dialogue cohérent',
        instruction:
          'Remets les répliques dans le bon ordre pour former des dialogues clairs et naturels.',
        difficulty: 2,
        items: [
          {
            id: 'o1',
            prompt: 'Dialogue dans la cour de récréation :',
            correctOrder: [
              'Sami s’approcha d’Adam qui restait près du mur :',
              '« — Bonjour Adam, tu veux faire une partie avec nous ? proposa-t-il.',
              '— Je ne connais pas encore bien les règles, hésita Adam.',
              '— Ce n’est pas grave, on va t’expliquer ensemble ! sourit Sami. »',
            ],
            explanation: 'Introduction avec deux-points → ouverture du dialogue → réponse → réplique finale avec guillemets fermants.',
          },
          {
            id: 'o2',
            prompt: 'Dialogue avec un adulte de confiance :',
            correctOrder: [
              'Lina alla voir la maîtresse à la fin du cours :',
              '« — Madame, puis-je vous parler une minute ? demanda-t-elle.',
              '— Bien sûr Lina, je t’écoute attentivement, répondit la maîtresse.',
              '— Un camarade se fait embêter chaque midi, je voulais vous prévenir. »',
            ],
            explanation: 'Enchaînement logique : introduction → demande polie → accueil de l’adulte → signalement.',
          },
          {
            id: 'o3',
            prompt: 'Dialogue pour s’excuser sincèrement :',
            correctOrder: [
              'Enzo rejoignit Clara devant les porte-manteaux :',
              '« — Clara, je suis désolé pour ma remarque de ce matin, reconnut-il.',
              '— Ça m’a vraiment fait de la peine, confia Clara.',
              '— Je comprends, je ferai attention à mes mots à l’avenir, promit Enzo. »',
            ],
            explanation: 'Excuses → expression de l’émotion → engagement sincère.',
          },
        ],
      },
      {
        id: 'lect-dial-ex4',
        type: 'correction',
        title: 'Corriger les incises de dialogue',
        instruction:
          'Corrige le verbe de parole (avec son pronom inversé) dans chaque réplique.',
        difficulty: 2,
        items: [
          {
            id: 'c1',
            sentenceBefore: '— Veux-tu t’asseoir à notre table ? ',
            wrongOrBaseSegment: 'demanda-il',
            sentenceAfter: ' gentiment.',
            hint: 'Ajoute le -t- entre la voyelle et « il »',
            acceptedAnswers: ['demanda-t-il'],
            explanation: 'On ajoute « -t- » pour la prononciation : « demanda-t-il ».',
          },
          {
            id: 'c2',
            sentenceBefore: '— Tu peux compter sur nous, ',
            wrongOrBaseSegment: 'rassura elle',
            sentenceAfter: ' en souriant.',
            hint: 'Traits d’union et -t- euphonique',
            acceptedAnswers: ['rassura-t-elle'],
            explanation: '« rassura-t-elle » avec les traits d’union et le -t-.',
          },
          {
            id: 'c3',
            sentenceBefore: '— Je vais prévenir le surveillant, ',
            wrongOrBaseSegment: 'répondit il',
            sentenceAfter: ' aussitôt.',
            hint: 'Ici « répondit » finit déjà par un -t : il manque juste le trait d’union !',
            acceptedAnswers: ['répondit-il'],
            explanation: 'Comme « répondit » se termine déjà par -t, on met un seul trait d’union : « répondit-il ».',
          },
          {
            id: 'c4',
            sentenceBefore: '— Merci pour ton aide ! ',
            wrongOrBaseSegment: 's’exclama-elle',
            sentenceAfter: ' avec soulagement.',
            hint: 'N’oublie pas le -t- entre « a » et « elle »',
            acceptedAnswers: ['s’exclama-t-elle', "s'exclama-t-elle"],
            explanation: '« s’exclama-t-elle » prend « -t- » entre deux traits d’union.',
          },
        ],
      },
      {
        id: 'lect-dial-ex5',
        type: 'ecriture_guidee',
        title: 'Atelier d’écriture : rédiger un court dialogue bienveillant',
        instruction:
          'Prépare puis rédige un court dialogue (2 répliques) où un élève vient réconforter un camarade isolé dans la cour.',
        difficulty: 3,
        scenario:
          'Pendant la récréation, tu vois un nouvel élève assis seul près du préau. Écris un petit échange de 2 répliques (une question bienveillante + une réponse) en respectant la ponctuation du dialogue.',
        choiceSteps: [
          {
            id: 'step1',
            prompt: 'Étape 1 : Quelle ponctuation dois-tu utiliser au début de chaque réplique ?',
            options: [
              {
                label: 'Un tiret (— ou -) au début de chaque ligne qui parle',
                isAppropriate: true,
                feedback: 'Exact ! Le tiret indique clairement qui prend la parole.',
              },
              {
                label: 'Aucune ponctuation particulière',
                isAppropriate: false,
                feedback: 'Sans tirets ni ponctuation, le lecteur ne distingue pas les personnages qui parlent.',
              },
            ],
          },
          {
            id: 'step2',
            prompt: 'Étape 2 : Quelle attitude privilégier dans la première réplique ?',
            options: [
              {
                label: 'Une invitation calme et respectueuse (« Veux-tu jouer avec nous ? »)',
                isAppropriate: true,
                feedback: 'Parfait ! C’est accueillant sans mettre la pression.',
              },
              {
                label: 'Une remarque brusque (« Pourquoi tu ne bouges pas ? »)',
                isAppropriate: false,
                feedback: 'Mieux vaut une formulation douce et invitante.',
              },
            ],
          },
        ],
        writingPrompt:
          'Écris maintenant ton dialogue de 2 répliques ci-dessous (pense aux tirets, aux majuscules, à la ponctuation finale et à un mot d’accueil ou de remerciement) :',
        starterChips: [
          '— Bonjour, veux-tu jouer avec nous ?',
          'proposa-t-il avec un sourire.',
          '— Oui, merci beaucoup !',
          'répondit-elle, soulagée.',
        ],
        checks: [
          {
            id: 'chk-dash',
            label: 'Présence d’au moins un tiret de dialogue (— ou -)',
            type: 'dialogue_dash',
            hint: 'Commence tes répliques par un tiret (ex. « — Bonjour... »).',
          },
          {
            id: 'chk-words',
            label: 'Au moins 10 mots pour développer un vrai échange',
            type: 'min_words',
            value: 10,
            hint: 'Écris deux petites répliques complètes (au moins 10 mots).',
          },
          {
            id: 'chk-punct',
            label: 'Ponctuation finale (. ! ? ou »)',
            type: 'punctuation',
            hint: 'Termine ta dernière phrase par un point, un ! ou un ?.',
          },
          {
            id: 'chk-kind',
            label: 'Emploi d’un mot d’accueil, d’écoute ou de politesse',
            type: 'contains_any',
            value: [
              'bonjour',
              'salut',
              'merci',
              'veux',
              'viens',
              'ensemble',
              'jouer',
              'aider',
              'plaisir',
              'sourire',
              'proposa',
              'rassura',
            ],
            hint: 'Utilise au moins un mot bienveillant (bonjour, viens, jouer, merci, ensemble, plaisir...).',
          },
        ],
        modelExample:
          '— Bonjour, veux-tu venir jouer avec notre groupe ? proposa-t-elle gentiment.\n— Oui, merci beaucoup, ça me fait très plaisir ! répondit-il avec un grand sourire.',
      },
    ],
  },
  {
    id: 'lect-redaction',
    domainId: 'lecture',
    numberLabel: 'L4',
    sectionTitle: 'Expression écrite',
    title: 'Écrire un message de solidarité et de respect',
    shortDescription:
      'Construire des phrases claires, bien ponctuées et argumentées pour rédiger un message positif ou une règle de classe.',
    badge: {
      id: 'badge-lect-redac',
      title: 'Plume Bienveillante',
      subtitle: 'Tes mots construisent le respect et la solidarité !',
      icon: 'heart',
    },
    lesson: {
      introSituation: {
        contextLabel: 'Le pouvoir des mots écrits',
        text: '« Cher camarade, je voulais te dire que nous sommes avec toi. Si quelqu’un t’embête, nous irons ensemble en parler à un adulte. »',
        observation:
          'Un message bien écrit suit des règles simples de français : majuscules, ponctuation, mots de liaison et vocabulaire précis et respectueux.',
      },
      sections: [
        {
          heading: '1. Structurer un court texte ou message',
          explanation:
            'Même un petit texte de 3 à 4 phrases gagne à être organisé clairement :',
          bullets: [
            '1. Une formule d’adresse ou une idée principale (« Dans notre classe... », « Bonjour... »).',
            '2. Une explication ou un argument relié par un connecteur (« parce que », « car », « pour que »).',
            '3. Une proposition concrète ou un mot d’encouragement pour conclure.',
          ],
        },
        {
          heading: '2. Se relire comme un auteur de CM2',
          explanation:
            'Avant de terminer un écrit, utilise la grille de relecture C.O.P.S. :',
          bullets: [
            'Majuscules en début de phrase et ponctuation finale (. ! ?).',
            'Accords vérifiés (sujet-verbe et groupe nominal).',
            'Absence de répétitions grâce aux synonymes et aux pronoms.',
            'Clarté et bienveillance du ton choisi.',
          ],
        },
      ],
      visual: {
        type: 'steps',
        title: 'Les 3 étapes pour rédiger un message clair',
        steps: [
          {
            stepNumber: '1',
            heading: 'Formuler l’idée clé',
            detail: 'Dis clairement pourquoi tu écris (soutenir, proposer, rappeler une règle).',
            example: '« Notre classe choisit toujours le respect. »',
          },
          {
            stepNumber: '2',
            heading: 'Expliquer avec un connecteur',
            detail: 'Ajoute une raison ou un exemple avec « car », « parce que » ou « pour que ».',
            example: '« Car chacun a le droit de se sentir en sécurité à l’école. »',
          },
          {
            stepNumber: '3',
            heading: 'Relire sa langue',
            detail: 'Vérifie les majuscules, les points, les accords et le vocabulaire.',
            example: '« Ensemble, nous restons attentifs et solidaires ! »',
          },
        ],
      },
      callouts: [
        {
          kind: 'retenir',
          title: 'À retenir',
          content:
            'Un texte convaincant évite les phrases trop longues sans ponctuation : une idée claire par phrase, reliée par un connecteur adapté !',
        },
        {
          kind: 'astuce',
          title: 'Formuler une règle positive',
          content:
            'Dans une charte de classe, les phrases positives (« Nous écoutons chacun avec respect ») sont souvent encore plus motivantes que les longues listes d’interdictions !',
        },
      ],
    },
    exercises: [
      {
        id: 'lect-red-ex1',
        type: 'qcm',
        title: 'Choisir la formulation la plus claire et correcte',
        instruction:
          'Pour chaque objectif d’écriture, choisis la phrase la mieux construite et sans erreur de français.',
        difficulty: 1,
        questions: [
          {
            id: 'q1',
            prompt: 'Tu veux écrire une règle positive pour la charte de la classe :',
            options: [
              'faut pas embêter les gens dans la cour',
              'Nous respectons chaque camarade et nous écoutons ses idées.',
              'Les élèves respecte tout le monde.',
            ],
            correctIndex: 1,
            explanation: 'Majuscule, point final, accord correct (« respectons / écoutons ») et formulation positive claire !',
          },
          {
            id: 'q2',
            prompt: 'Tu veux relier deux idées sans faire une phrase trop lourde :',
            options: [
              'Nous créons un banc de l’amitié pour que personne ne reste seul.',
              'Nous créons un banc de l’amitié et puis alors personne reste seul.',
              'Un banc de l’amitié et personne ne reste seul.',
            ],
            correctIndex: 0,
            explanation: 'Le connecteur « pour que » exprime le but de façon précise et élégante.',
          },
          {
            id: 'q3',
            prompt: 'Tu veux éviter la répétition du mot « camarade » dans : « J’aide mon camarade et je rassure mon camarade. »',
            options: [
              'J’aide mon camarade et je rassure encore mon camarade.',
              'J’aide mon camarade et je le rassure.',
              'J’aide mon camarade et je lui rassure.',
            ],
            correctIndex: 1,
            explanation: 'Le pronom COD « le » remplace élégamment « mon camarade » (rassurer quelqu’un).',
          },
          {
            id: 'q4',
            prompt: 'Quelle phrase exprime le mieux un soutien concret à un ami ?',
            options: [
              'Débrouille-toi, ce n’est pas grave.',
              'Je suis avec toi : si tu veux, nous allons en parler ensemble à la maîtresse.',
              'Moi j’ai fini mes devoirs de français.',
            ],
            correctIndex: 1,
            explanation: 'Cette phrase est claire, bien ponctuée, bienveillante et propose une action utile.',
          },
        ],
      },
      {
        id: 'lect-red-ex2',
        type: 'ordre',
        title: 'Assembler des phrases bien construites',
        instruction:
          'Remets les groupes de mots dans le bon ordre pour former des phrases de charte ou de soutien impeccables.',
        difficulty: 2,
        items: [
          {
            id: 'o1',
            prompt: 'Construis une règle de classe sur l’écoute :',
            correctOrder: ['Dans', 'notre', 'classe,', 'nous', 'écoutons', 'chacun', 'sans', 'moquerie.'],
            explanation: 'Complément circonstanciel de lieu en tête, suivi du sujet, du verbe, du COD et du CC de manière.',
          },
          {
            id: 'o2',
            prompt: 'Construis une phrase de soutien argumentée :',
            correctOrder: ['Tu', 'peux', 'compter', 'sur', 'nous', 'car', 'personne', 'ne', 'doit', 'rester', 'seul.'],
            explanation: 'Idée principale + connecteur de cause « car » + explication.',
          },
          {
            id: 'o3',
            prompt: 'Construis une phrase sur le rôle des adultes :',
            correctOrder: ['En', 'cas', 'de', 'problème,', 'nous', 'prévenons', 'toujours', 'un', 'adulte', 'de', 'confiance.'],
            explanation: 'Phrase claire, structurée et parfaitement ponctuée.',
          },
        ],
      },
      {
        id: 'lect-red-ex3',
        type: 'correction',
        title: 'Relire et corriger un brouillon d’élève',
        instruction:
          'Comme lors d’une relecture en classe, corrige les 4 erreurs repérées dans ce brouillon de message.',
        difficulty: 2,
        items: [
          {
            id: 'c1',
            sentenceBefore: 'Les élèves de CM2 ',
            wrongOrBaseSegment: 'veut',
            sentenceAfter: ' une cour de récréation paisible.',
            hint: 'Accord du verbe « vouloir » avec « Les élèves »',
            acceptedAnswers: ['veulent'],
            explanation: 'Sujet pluriel « Les élèves » → « veulent ».',
          },
          {
            id: 'c2',
            sentenceBefore: 'Il faut toujours ',
            wrongOrBaseSegment: 'écouté',
            sentenceAfter: ' un camarade qui demande de l’aide.',
            hint: 'Infinitif (-er) ou participe passé (-é) ?',
            acceptedAnswers: ['écouter'],
            explanation: '« Il faut toujours vendre » → infinitif « écouter » (-er).',
          },
          {
            id: 'c3',
            sentenceBefore: 'Le respect ',
            wrongOrBaseSegment: 'et',
            sentenceAfter: ' essentiel pour bien apprendre ensemble.',
            hint: 'Homophone et / est (« était essentiel »)',
            acceptedAnswers: ['est'],
            explanation: 'On peut dire « Le respect était essentiel » → verbe être « est ».',
          },
          {
            id: 'c4',
            sentenceBefore: 'Des paroles ',
            wrongOrBaseSegment: 'gentil',
            sentenceAfter: ' donnent confiance à toute la classe.',
            hint: 'Accord de l’adjectif avec « Des paroles » (féminin pluriel)',
            acceptedAnswers: ['gentilles'],
            explanation: 'Féminin pluriel de « gentil » → « gentilles ».',
          },
        ],
      },
      {
        id: 'lect-red-ex4',
        type: 'association',
        title: 'Relier une intention à la bonne formule écrite',
        instruction:
          'Associe chaque intention d’écriture à la phrase la plus adaptée.',
        difficulty: 2,
        leftHeader: 'Intention d’écriture',
        rightHeader: 'Formulation réussie',
        pairs: [
          {
            id: 'p1',
            left: 'Accueillir un nouvel élève',
            right: 'Bienvenue dans notre classe ! Veux-tu que je te fasse visiter l’école ?',
            explanation: 'Phrase chaleureuse qui propose une aide concrète.',
          },
          {
            id: 'p2',
            left: 'Alerter un adulte calmement',
            right: 'Bonjour Madame, je suis inquiet pour un camarade, pouvons-nous en parler ?',
            explanation: 'Formule polie, claire et respectueuse.',
          },
          {
            id: 'p3',
            left: 'S’excuser après une parole blessante',
            right: 'Je regrette mes mots de tout à l’heure et je te présente mes excuses.',
            explanation: 'Reconnaît clairement son erreur avec sincérité.',
          },
          {
            id: 'p4',
            left: 'Encourager un ami',
            right: 'Tu as beaucoup de qualités, ne laisse personne te faire douter de toi !',
            explanation: 'Message valorisant et bienveillant.',
          },
        ],
      },
      {
        id: 'lect-red-ex5',
        type: 'ecriture_guidee',
        title: 'Atelier d’écriture : rédiger un message pour la boîte à solidarité',
        instruction:
          'Rédige un court message bienveillant (2 phrases) destiné à la boîte à solidarité de ta classe de CM2.',
        difficulty: 3,
        scenario:
          'Ta classe crée un « Mur de la Bienveillance » pour rappeler que personne n’est seul face aux moqueries. Écris un message de soutien ou une règle positive en soignant la majuscule, la ponctuation et le vocabulaire.',
        choiceSteps: [
          {
            id: 'step1',
            prompt: 'Étape 1 : Quel connecteur permet d’expliquer POURQUOI le respect est important ?',
            options: [
              {
                label: '« car » ou « parce que »',
                isAppropriate: true,
                feedback: 'Très bien ! Ces connecteurs introduisent une cause claire.',
              },
              {
                label: '« mais » ou « pourtant »',
                isAppropriate: false,
                feedback: '« mais » sert à marquer une opposition, pas à donner une raison.',
              },
            ],
          },
          {
            id: 'step2',
            prompt: 'Étape 2 : Que faut-il toujours vérifier en relisant son message ?',
            options: [
              {
                label: 'La majuscule au début, la ponctuation à la fin et les accords',
                isAppropriate: true,
                feedback: 'Exact ! C’est le réflexe de relecture de tout bon élève de CM2.',
              },
              {
                label: 'Uniquement la couleur du stylo',
                isAppropriate: false,
                feedback: 'La qualité de la langue (majuscule, ponctuation, accords) passe toujours en premier.',
              },
            ],
          },
        ],
        writingPrompt:
          'Écris ton message pour le Mur de la Bienveillance (commence par une majuscule, termine par un point ou un !, utilise au moins 10 mots et un mot du respect/entraide) :',
        starterChips: [
          'Dans notre classe, nous choisissons le respect',
          'car chacun mérite d’être écouté.',
          'Si un camarade est triste,',
          'nous l’aidons et nous prévenons un adulte.',
        ],
        checks: [
          {
            id: 'chk-cap',
            label: 'Début de phrase avec une majuscule',
            type: 'capital_start',
            hint: 'Commence ton message par une lettre majuscule.',
          },
          {
            id: 'chk-punct',
            label: 'Ponctuation finale correcte (. ! ou ?)',
            type: 'punctuation',
            hint: 'Termine ta phrase par un point (.) ou un point d’exclamation (!).',
          },
          {
            id: 'chk-words',
            label: 'Message développé (au moins 10 mots)',
            type: 'min_words',
            value: 10,
            hint: 'Écris au moins une phrase complète développée ou deux petites phrases.',
          },
          {
            id: 'chk-theme',
            label: 'Vocabulaire du respect, de l’écoute ou de l’entraide',
            type: 'contains_any',
            value: [
              'respect',
              'entraide',
              'solidaire',
              'solidaires',
              'solidarité',
              'écouter',
              'écoute',
              'écouté',
              'aider',
              'aidons',
              'aide',
              'ensemble',
              'amitié',
              'bienveillance',
              'adulte',
              'gentil',
              'soutien',
              'courage',
            ],
            hint: 'Intègre au moins un mot du vivre-ensemble (respect, écoute, ensemble, entraide, soutien, adulte...).',
          },
        ],
        modelExample:
          'Dans notre classe, nous choisissons le respect et l’entraide car chacun mérite de se sentir bien à l’école. Si un camarade a besoin de soutien, nous restons avec lui et nous prévenons un adulte.',
      },
    ],
  },
];
