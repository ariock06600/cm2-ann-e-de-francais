import type { ChapterDefinition } from '../types/curriculum';

export const CONJUGAISON_PASSE_2: ChapterDefinition[] = [
  {
    id: 'conj-27',
    domainId: 'conjugaison',
    numberLabel: '27',
    sectionTitle: 'Le passé simple',
    title: 'Le passé simple des verbes du 2e groupe et de quelques verbes du 3e groupe',
    shortDescription:
      'Conjuguer aux 3es personnes du passé simple les verbes du 2e groupe (-it, -irent) et les grands verbes du 3e groupe (en -i, -u ou -in).',
    badge: {
      id: 'badge-conj-27',
      title: 'Maître du Récit Passé',
      subtitle: 'Passé simple 2e et 3e groupes maîtrisé',
      icon: 'book',
    },
    lesson: {
      introSituation: {
        contextLabel: 'Extrait de récit · Des actions décisives',
        text: '« Samia réfléchit une seconde, prit son courage à deux mains, vint près de Noa et les autres comprirent aussitôt. »',
        observation:
          'Au passé simple, les verbes du 2e et du 3e groupe se terminent par -it / -irent, -ut / -urent, ou -int / -inrent !',
      },
      sections: [
        {
          heading: '1. Le 2e groupe et les verbes du 3e groupe en -i',
          explanation: 'Terminaisons aux 3es personnes : -it (il/elle/on) et -irent (ils/elles) :',
          bullets: [
            '2e groupe : il choisit / ils choisirent · il agit / ils agirent · elle réussit / elles réussirent.',
            '3e groupe en -i : faire (il fit / ils firent), dire (il dit / ils dirent), prendre (il prit / ils prirent), voir (il vit / ils virent).',
          ],
        },
        {
          heading: '2. Les verbes du 3e groupe en -u et en -in',
          explanation: 'Quelques grands verbes changent de voyelle :',
          bullets: [
            'En -u (-ut / -urent) : être (il fut / ils furent), avoir (il eut / ils eurent), pouvoir (il put / ils purent), vouloir (il voulut / ils voulurent), savoir (il sut / ils surent).',
            'En -in (-int / -inrent) : venir (il vint / ils vinrent), tenir (il tint / ils tinrent).',
          ],
        },
      ],
      visual: {
        type: 'table',
        title: 'Les 3 familles du passé simple (2e & 3e groupes)',
        headers: ['Famille', 'Infinitif', 'Il / Elle', 'Ils / Elles'],
        rows: [
          ['En -i (2e gr.)', 'choisir, agir', 'choisit, agit', 'choisirent, agirent'],
          ['En -i (3e gr.)', 'faire, prendre, voir', 'fit, prit, vit', 'firent, prirent, virent'],
          ['En -u (3e gr.)', 'être, avoir, pouvoir', 'fut, eut, put', 'furent, eurent, purent'],
          ['En -in (3e gr.)', 'venir, tenir', 'vint, tint', 'vinrent, tinrent'],
        ],
      },
      callouts: [
        {
          kind: 'retenir',
          title: 'À retenir',
          content:
            'Au passé simple des 2e et 3e groupes, il n’y a JAMAIS d’accent sur -irent, -urent ou -inrent (contrairement au 1er groupe : -èrent) !',
        },
        {
          kind: 'astuce',
          title: 'Relier participe passé et passé simple',
          content:
            'Souvent, la voyelle du participe passé t’aide : il a pu → il put ; il a voulu → il voulut ; il a eu → il eut ; il a choisi → il choisit !',
        },
      ],
    },
    exercises: [
      {
        id: 'conj-27-ex-1',
        type: 'association',
        title: 'Associer infinitif et passé simple (il / elle)',
        instruction: 'Relie chaque verbe à sa conjugaison au passé simple.',
        difficulty: 1,
        leftHeader: 'Infinitif',
        rightHeader: 'Passé simple (il / elle)',
        pairs: [
          { id: 'p1', left: 'être', right: 'il fut', explanation: 'Être → il fut.' },
          { id: 'p2', left: 'avoir', right: 'il eut', explanation: 'Avoir → il eut.' },
          { id: 'p3', left: 'faire', right: 'elle fit', explanation: 'Faire → elle fit.' },
          { id: 'p4', left: 'venir', right: 'il vint', explanation: 'Venir → il vint.' },
          { id: 'p5', left: 'prendre', right: 'elle prit', explanation: 'Prendre → elle prit.' },
        ],
      },
      {
        id: 'conj-27-ex-2',
        type: 'texte_trous',
        title: 'Conjuguer au passé simple (2e et 3e groupes)',
        instruction: 'Écris chaque verbe au passé simple.',
        difficulty: 2,
        mode: 'input',
        items: [
          { id: 't1', before: 'Nora ', after: ' (choisir) de s’asseoir près de Paul.', hint: '2e groupe → -it', acceptedAnswers: ['choisit'], explanation: 'Nora choisit.' },
          { id: 't2', before: 'Les élèves ', after: ' (applaudir) son geste généreux.', hint: '2e groupe → -irent', acceptedAnswers: ['applaudirent'], explanation: 'Les élèves applaudirent.' },
          { id: 't3', before: 'Ils ', after: ' (pouvoir) régler la dispute calmement.', hint: 'pouvoir → purent', acceptedAnswers: ['purent'], explanation: 'Ils purent.' },
          { id: 't4', before: 'Le médiateur ', after: ' (venir) les rejoindre aussitôt.', hint: 'venir → vint', acceptedAnswers: ['vint'], explanation: 'Le médiateur vint.' },
        ],
      },
      {
        id: 'conj-27-ex-3',
        type: 'classement',
        title: 'Passé simple en -i, en -u ou en -in ?',
        instruction: 'Classe chaque verbe conjugué selon sa famille au passé simple.',
        difficulty: 2,
        categories: [
          { id: 'i', label: 'En -i (-it / -irent)' },
          { id: 'u', label: 'En -u (-ut / -urent)' },
          { id: 'in', label: 'En -in (-int / -inrent)' },
        ],
        items: [
          { id: 'c1', text: 'ils virent', categoryId: 'i', explanation: 'Voir → ils virent.' },
          { id: 'c2', text: 'elles furent', categoryId: 'u', explanation: 'Être → elles furent.' },
          { id: 'c3', text: 'il tint', categoryId: 'in', explanation: 'Tenir → il tint.' },
          { id: 'c4', text: 'ils prirent', categoryId: 'i', explanation: 'Prendre → ils prirent.' },
          { id: 'c5', text: 'elle voulut', categoryId: 'u', explanation: 'Vouloir → elle voulut.' },
          { id: 'c6', text: 'ils revinrent', categoryId: 'in', explanation: 'Revenir → ils revinrent.' },
        ],
      },
      {
        id: 'conj-27-ex-4',
        type: 'qcm',
        title: 'Choisir la forme exacte au passé simple',
        instruction: 'Complète chaque phrase de récit.',
        difficulty: 2,
        questions: [
          { id: 'q1', prompt: '« Les deux enfants … un grand soulagement. » (avoir)', options: ['eurent', 'aurent', 'avaient'], correctIndex: 0, explanation: 'Avoir au passé simple avec ils → ils eurent.' },
          { id: 'q2', prompt: '« Léo … immédiatement ce qui se passait. » (comprendre)', options: ['comprendit', 'comprit', 'comprenait'], correctIndex: 1, explanation: 'Comprendre (comme prendre) → il comprit.' },
          { id: 'q3', prompt: '« Les camarades … équipe pour l’aider. » (faire)', options: ['faisirent', 'firent', 'furent'], correctIndex: 1, explanation: 'Faire → ils firent (« furent » est le verbe être !).' },
        ],
      },
      {
        id: 'conj-27-ex-5',
        type: 'correction',
        title: 'Corriger les formes inventées au passé simple',
        instruction: 'Remplace chaque forme fautive par le vrai passé simple.',
        difficulty: 3,
        items: [
          { id: 'cr1', sentenceBefore: 'Maya ', wrongOrBaseSegment: 'prendit', sentenceAfter: ' la main de son amie.', hint: 'Prendre → prit.', acceptedAnswers: ['prit'], explanation: 'Maya prit (jamais « prendit »).' },
          { id: 'cr2', sentenceBefore: 'Ils ', wrongOrBaseSegment: 'faisèrent', sentenceAfter: ' la paix avant la sonnerie.', hint: 'Faire → firent.', acceptedAnswers: ['firent'], explanation: 'Ils firent.' },
          { id: 'cr3', sentenceBefore: 'Les délégués ', wrongOrBaseSegment: 'venirent', sentenceAfter: ' soutenir le groupe.', hint: 'Venir → vinrent.', acceptedAnswers: ['vinrent'], explanation: 'Les délégués vinrent.' },
        ],
      },
    ],
  },
  {
    id: 'conj-28',
    domainId: 'conjugaison',
    numberLabel: '28',
    sectionTitle: 'Le passé simple',
    title: 'Les emplois de l’imparfait et du passé simple',
    shortDescription:
      'Savoir alterner imparfait (décor, description, action longue ou habituelle) et passé simple (action soudaine, brève, qui fait avancer l’histoire).',
    badge: {
      id: 'badge-conj-28',
      title: 'Tisseur de Récits',
      subtitle: 'Imparfait et passé simple maîtrisés',
      icon: 'feather',
    },
    lesson: {
      introSituation: {
        contextLabel: 'Dans un récit · Décor vs Événement',
        text: '« Le soleil brillait sur la cour et Paul restait silencieux sur un banc. Tout à coup, Inès s’approcha et lui tendit le ballon. »',
        observation:
          'L’imparfait (« brillait », « restait ») plante le décor qui dure ; le passé simple (« s’approcha », « tendit ») déclenche les actions rapides qui font avancer l’histoire !',
      },
      sections: [
        {
          heading: '1. Quand utiliser l’imparfait ?',
          explanation: 'Dans un récit au passé, l’imparfait sert pour l’arrière-plan :',
          bullets: [
            'Décrire un lieu, un personnage ou un sentiment qui dure (« La cour était bruyante », « Il se sentait seul »).',
            'Raconter une habitude (« Chaque lundi, nous jouions ensemble »).',
            'Exprimer une action en cours interrompue par un événement.',
          ],
        },
        {
          heading: '2. Quand utiliser le passé simple ?',
          explanation: 'Le passé simple sert pour le premier plan :',
          bullets: [
            'Une action soudaine, brève et achevée (« Soudain, la porte s’ouvrit »).',
            'Une suite d’actions qui se succèdent (« Elle entra, sourit et proposa son aide »).',
          ],
        },
      ],
      visual: {
        type: 'comparison',
        title: 'Imparfait ou Passé simple dans un récit ?',
        columns: [
          {
            heading: 'Imparfait (Arrière-plan)',
            subtitle: 'Décor, description, durée, habitude',
            examples: ['Il pleuvait doucement.', 'Paul attendait seul.', 'Chaque jour, elle souriait.'],
            accent: 'teal',
          },
          {
            heading: 'Passé simple (Premier plan)',
            subtitle: 'Action soudaine, suite d’événements',
            examples: ['Soudain, Maya arriva.', 'Elle lui tendit la main.', 'Ils jouèrent ensemble.'],
            accent: 'amber',
          },
        ],
      },
      callouts: [
        {
          kind: 'retenir',
          title: 'À retenir',
          content:
            'Les indices de temps t’aident beaucoup : « chaque jour, autrefois, pendant que » appellent l’imparfait ; « soudain, tout à coup, aussitôt, brusquement » appellent le passé simple !',
        },
        {
          kind: 'astuce',
          title: 'L’image du cinéma',
          content:
            'L’imparfait, c’est le décor de la scène ; le passé simple, c’est l’action des personnages devant la caméra !',
        },
      ],
    },
    exercises: [
      {
        id: 'conj-28-ex-1',
        type: 'classement',
        title: 'Arrière-plan (imparfait) ou événement (passé simple) ?',
        instruction: 'Indique quel temps il faut choisir pour chaque idée de récit.',
        difficulty: 1,
        categories: [
          { id: 'imp', label: 'Imparfait (décor / durée)' },
          { id: 'ps', label: 'Passé simple (action soudaine)' },
        ],
        items: [
          { id: 'c1', text: 'La cloche sonna brusquement.', categoryId: 'ps', explanation: 'Action brève et soudaine.' },
          { id: 'c2', text: 'Le ciel était bleu au-dessus de l’école.', categoryId: 'imp', explanation: 'Description du décor.' },
          { id: 'c3', text: 'Soudain, Clara intervint pour l’aider.', categoryId: 'ps', explanation: 'Événement déclencheur (« Soudain »).' },
          { id: 'c4', text: 'Chaque midi, ils mangeaient à la même table.', categoryId: 'imp', explanation: 'Habitude dans le passé (« Chaque midi »).' },
          { id: 'c5', text: 'Noa se sentait inquiet.', categoryId: 'imp', explanation: 'Description d’un état/sentiment qui dure.' },
          { id: 'c6', text: 'L’enseignante ouvrit la porte et rassura la classe.', categoryId: 'ps', explanation: 'Suite d’actions qui font avancer le récit.' },
        ],
      },
      {
        id: 'conj-28-ex-2',
        type: 'texte_trous',
        title: 'Alterner imparfait et passé simple dans un récit',
        instruction: 'Choisis le temps qui convient le mieux au sens du récit.',
        difficulty: 2,
        mode: 'choices',
        items: [
          { id: 't1', before: 'Ce matin-là, la cour ', after: ' très animée.', choices: ['était', 'fut'], acceptedAnswers: ['était'], explanation: 'Description du décor → imparfait (était).' },
          { id: 't2', before: 'Pendant que deux élèves se ', after: ', Paul restait à l’écart.', choices: ['moquaient', 'moquèrent'], acceptedAnswers: ['moquaient'], explanation: 'Action qui dure en arrière-plan (« Pendant que ») → imparfait.' },
          { id: 't3', before: 'Tout à coup, Inès ', after: ' vers eux avec calme.', choices: ['marchait', 'marcha'], acceptedAnswers: ['marcha'], explanation: '« Tout à coup » annonce une action soudaine → passé simple.' },
          { id: 't4', before: 'Elle ', after: ' la main de Paul et l’invita à jouer.', choices: ['prenait', 'prit'], acceptedAnswers: ['prit'], explanation: 'Action brève qui fait avancer l’histoire → passé simple.' },
        ],
      },
      {
        id: 'conj-28-ex-3',
        type: 'qcm',
        title: 'Pourquoi l’auteur a-t-il choisi ce temps ?',
        instruction: 'Explique la valeur du temps utilisé dans chaque phrase.',
        difficulty: 2,
        questions: [
          { id: 'q1', prompt: '« Tous les vendredis, la classe tenait un conseil de coopération. » Pourquoi l’imparfait ?', options: ['Une action soudaine', 'Une habitude passée', 'Une action future'], correctIndex: 1, explanation: '« Tous les vendredis » indique une habitude.' },
          { id: 'q2', prompt: '« Il entra, salua son voisin et s’assit. » Pourquoi le passé simple ?', options: ['Une description', 'Une suite d’actions rapides', 'Une habitude'], correctIndex: 1, explanation: 'Trois actions qui se succèdent et font avancer l’histoire.' },
          { id: 'q3', prompt: '« Elle lisait tranquillement quand le téléphone sonna. » Que marque « lisait » ?', options: ['L’action longue en cours', 'L’événement soudain'], correctIndex: 0, explanation: '« lisait » (imparfait) est l’action en cours interrompue par « sonna » (passé simple).' },
        ],
      },
      {
        id: 'conj-28-ex-4',
        type: 'texte_trous',
        title: 'Conjuguer au bon temps (imparfait ou passé simple)',
        instruction: 'Écris le verbe à l’imparfait ou au passé simple selon l’indice.',
        difficulty: 3,
        mode: 'input',
        items: [
          { id: 't1', before: 'Il faisait froid et les enfants ', after: ' (jouer) sous le préau.', hint: 'Action qui dure → imparfait', acceptedAnswers: ['jouaient'], explanation: 'Imparfait d’arrière-plan : jouaient.' },
          { id: 't2', before: 'Soudain, un ballon ', after: ' (rouler) aux pieds du nouvel élève.', hint: '« Soudain » → passé simple', acceptedAnswers: ['roula'], explanation: 'Passé simple : roula.' },
          { id: 't3', before: 'Aussitôt, il le ', after: ' (lancer) en souriant.', hint: '« Aussitôt » → passé simple (verbe en -cer)', acceptedAnswers: ['lança'], explanation: 'Passé simple : lança (avec ç).' },
        ],
      },
      {
        id: 'conj-28-ex-5',
        type: 'vrai_faux',
        title: 'Vrai ou faux sur les temps du récit',
        instruction: 'Vérifie tes connaissances.',
        difficulty: 3,
        items: [
          { id: 'vf1', statement: 'On utilise l’imparfait pour décrire les émotions et le décor dans une histoire au passé.', isTrue: true, explanation: 'Vrai !' },
          { id: 'vf2', statement: 'Après « Tout à coup », on emploie généralement le passé simple.', isTrue: true, explanation: 'Vrai ! Il marque un événement soudain.' },
          { id: 'vf3', statement: 'Dans un récit au passé, il est interdit de mélanger imparfait et passé simple dans la même phrase.', isTrue: false, explanation: 'Faux ! Ils travaillent justement en duo (« Il pleuvait quand Léo arriva »).' },
        ],
      },
    ],
  },
  {
    id: 'conj-29',
    domainId: 'conjugaison',
    numberLabel: '29',
    sectionTitle: 'Le plus-que-parfait',
    title: 'Le plus-que-parfait formé avec l’auxiliaire avoir',
    shortDescription:
      'Construire le plus-que-parfait avec l’auxiliaire « avoir » à l’imparfait (avais, avais, avait, avions, aviez, avaient) + participe passé.',
    badge: {
      id: 'badge-conj-29',
      title: 'Maître du Plus-que-parfait (avoir)',
      subtitle: 'Plus-que-parfait avec avoir maîtrisé',
      icon: 'clock',
    },
    lesson: {
      introSituation: {
        contextLabel: 'Encore plus loin dans le passé !',
        text: '« Quand la maîtresse entra, les élèves avaient déjà rangé la salle et avaient préparé un dessin de bienvenue. »',
        observation:
          'L’action de ranger s’est passée AVANT l’arrivée de la maîtresse : on utilise le plus-que-parfait (« avaient rangé » = avoir à l’imparfait + participe passé).',
      },
      sections: [
        {
          heading: '1. Comment former le plus-que-parfait avec avoir ?',
          explanation:
            'C’est exactement comme le passé composé, mais l’auxiliaire « avoir » est conjugué à l’IMPARFAIT : j’avais, tu avais, il/elle/on avait, nous avions, vous aviez, ils/elles avaient + participe passé.',
          examples: [
            { sentence: 'aider → j’avais aidé, nous avions aidé, ils avaient aidé', highlight: 'avais / avions / avaient + aidé' },
            { sentence: 'comprendre → elle avait compris, vous aviez compris', highlight: 'avait / aviez + compris' },
          ],
        },
        {
          heading: '2. À quoi sert le plus-que-parfait ?',
          explanation:
            'Il exprime une action passée qui a eu lieu AVANT une autre action passée (souvent à l’imparfait, au passé composé ou au passé simple).',
        },
      ],
      visual: {
        type: 'table',
        title: 'Comparer Passé composé et Plus-que-parfait (avoir)',
        headers: ['Pronom', 'Passé composé (avoir présent)', 'Plus-que-parfait (avoir imparfait)'],
        rows: [
          ['je / j’', 'j’ai écouté', 'j’avais écouté'],
          ['tu', 'tu as choisi', 'tu avais choisi'],
          ['il / elle', 'elle a compris', 'elle avait compris'],
          ['nous', 'nous avons agi', 'nous avions agi'],
          ['ils / elles', 'ils ont aidé', 'ils avaient aidé'],
        ],
      },
      callouts: [
        {
          kind: 'retenir',
          title: 'À retenir',
          content:
            'Plus-que-parfait avec avoir = auxiliaire « avoir » à l’imparfait + participe passé (qui ne s’accorde pas avec le sujet !).',
        },
        {
          kind: 'astuce',
          title: 'Le mot « déjà »',
          content:
            'Le plus-que-parfait est souvent accompagné d’indices comme « déjà », « avant », « la veille ».',
        },
      ],
    },
    exercises: [
      {
        id: 'conj-29-ex-1',
        type: 'texte_trous',
        title: 'Conjuguer au plus-que-parfait avec avoir',
        instruction: 'Conjugue chaque verbe entre parenthèses au plus-que-parfait.',
        difficulty: 1,
        mode: 'input',
        items: [
          { id: 't1', before: 'La veille, Paul ', after: ' (préparer) son exposé avec soin.', hint: 'avoir imparfait + préparé', acceptedAnswers: ['avait préparé'], explanation: 'Paul avait préparé.' },
          { id: 't2', before: 'Nous ', after: ' (choisir) les règles de respect ensemble.', hint: 'nous avions + choisi', acceptedAnswers: ['avions choisi'], explanation: 'Nous avions choisi.' },
          { id: 't3', before: 'Les élèves ', after: ' (écouter) les conseils du 3018.', hint: 'ils avaient + écouté', acceptedAnswers: ['avaient écouté'], explanation: 'Les élèves avaient écouté.' },
          { id: 't4', before: 'Tu ', after: ' (prendre) la défense de ton camarade.', hint: 'tu avais + pris', acceptedAnswers: ['avais pris'], explanation: 'Tu avais pris.' },
        ],
      },
      {
        id: 'conj-29-ex-2',
        type: 'association',
        title: 'Transformer le passé composé en plus-que-parfait',
        instruction: 'Associe chaque verbe au passé composé à sa forme au plus-que-parfait.',
        difficulty: 1,
        leftHeader: 'Passé composé',
        rightHeader: 'Plus-que-parfait',
        pairs: [
          { id: 'p1', left: 'j’ai aidé', right: 'j’avais aidé', explanation: 'ai → avais.' },
          { id: 'p2', left: 'elle a dit', right: 'elle avait dit', explanation: 'a → avait.' },
          { id: 'p3', left: 'vous avez réussi', right: 'vous aviez réussi', explanation: 'avez → aviez.' },
          { id: 'p4', left: 'ils ont vu', right: 'ils avaient vu', explanation: 'ont → avaient.' },
        ],
      },
      {
        id: 'conj-29-ex-3',
        type: 'qcm',
        title: 'Reconnaître le plus-que-parfait',
        instruction: 'Choisis la phrase conjuguée au plus-que-parfait.',
        difficulty: 2,
        questions: [
          { id: 'q1', prompt: 'Quelle phrase est au plus-que-parfait ?', options: ['Elle avait rassuré son voisin.', 'Elle rassurait son voisin.', 'Elle a rassuré son voisin.'], correctIndex: 0, explanation: '« avait » (imparfait) + « rassuré » (participe passé) = plus-que-parfait.' },
          { id: 'q2', prompt: 'Complète : « Avant la réunion, les déléguées … toutes les idées. » (noter)', options: ['avaient notées', 'avaient noté', 'ont noté'], correctIndex: 1, explanation: 'Auxiliaire avoir à l’imparfait → avaient noté (pas d’accord avec le sujet).' },
          { id: 'q3', prompt: 'Complète : « J’… que tu avais besoin d’aide. » (comprendre)', options: ['avais compris', 'avait compris', 'ai compris'], correctIndex: 0, explanation: 'Je → j’avais compris.' },
        ],
      },
      {
        id: 'conj-29-ex-4',
        type: 'correction',
        title: 'Corriger les fautes au plus-que-parfait',
        instruction: 'Corrige la forme verbale mal écrite.',
        difficulty: 2,
        items: [
          { id: 'cr1', sentenceBefore: 'Elles ', wrongOrBaseSegment: 'avaient applaudies', sentenceAfter: ' la prestation de Léo.', hint: 'Avec avoir, pas d’accord avec le sujet.', acceptedAnswers: ['avaient applaudi'], explanation: 'Elles avaient applaudi.' },
          { id: 'cr2', sentenceBefore: 'Nous ', wrongOrBaseSegment: 'avons fini', sentenceAfter: ' l’affiche avant midi (au plus-que-parfait).', hint: 'Mets l’auxiliaire à l’imparfait.', acceptedAnswers: ['avions fini'], explanation: 'Au plus-que-parfait : nous avions fini.' },
          { id: 'cr3', sentenceBefore: 'Il ', wrongOrBaseSegment: 'avait faitent', sentenceAfter: ' un beau geste.', hint: 'Participe passé de faire.', acceptedAnswers: ['avait fait'], explanation: 'Il avait fait.' },
        ],
      },
      {
        id: 'conj-29-ex-5',
        type: 'vrai_faux',
        title: 'Vrai ou faux sur le plus-que-parfait (avoir)',
        instruction: 'Indique si chaque affirmation est vraie ou fausse.',
        difficulty: 3,
        items: [
          { id: 'vf1', statement: '« J’avais eu » est le plus-que-parfait du verbe avoir.', isTrue: true, explanation: 'Vrai ! Auxiliaire avoir à l’imparfait + participe passé « eu ».' },
          { id: 'vf2', statement: '« Nous avions été solidaires » est conjugué au plus-que-parfait.', isTrue: true, explanation: 'Vrai ! C’est le plus-que-parfait du verbe être (avec auxiliaire avoir).' },
          { id: 'vf3', statement: 'Le plus-que-parfait est un temps simple.', isTrue: false, explanation: 'Faux ! Il est composé de 2 mots : auxiliaire + participe passé.' },
        ],
      },
    ],
  },
  {
    id: 'conj-30',
    domainId: 'conjugaison',
    numberLabel: '30',
    sectionTitle: 'Le plus-que-parfait',
    title: 'Le plus-que-parfait formé avec l’auxiliaire être',
    shortDescription:
      'Conjuguer au plus-que-parfait avec « être » à l’imparfait (étais, était, étions, étiez, étaient) + participe passé accordé avec le sujet.',
    badge: {
      id: 'badge-conj-30',
      title: 'Expert du Plus-que-parfait (être)',
      subtitle: 'Plus-que-parfait avec être maîtrisé',
      icon: 'star',
    },
    lesson: {
      introSituation: {
        contextLabel: 'Avant la sonnerie · Accord avec le sujet',
        text: '« Avant la cloche, Samia était venue saluer Noa et les deux amies étaient restées près de lui. »',
        observation:
          'Avec « être » à l’imparfait (étais, était, étions, étiez, étaient), le participe passé s’accorde toujours en genre et en nombre avec le sujet !',
      },
      sections: [
        {
          heading: '1. Formation : être à l’imparfait + participe passé accordé',
          explanation:
            'Les mêmes verbes qu’au passé composé (aller, venir, arriver, partir, rester, entrer, sortir, tomber, devenir, verbes pronominaux…) utilisent l’auxiliaire « être » :',
          examples: [
            { sentence: 'Maya était arrivée en avance.', highlight: 'était arrivée (fém. sing.)' },
            { sentence: 'Les élèves étaient allés voir la maîtresse.', highlight: 'étaient allés (masc. plur.)' },
            { sentence: 'Elles s’étaient entraidées toute la semaine.', highlight: 's’étaient entraidées (fém. plur.)' },
          ],
        },
        {
          heading: '2. Ne pas confondre imparfait de « être » + adjectif et plus-que-parfait',
          explanation:
            '« Elle était venue » est le plus-que-parfait du verbe « venir ». « Elle était gentille » est le verbe « être » à l’imparfait suivi d’un adjectif.',
        },
      ],
      visual: {
        type: 'table',
        title: 'Plus-que-parfait du verbe « venir » (auxiliaire être)',
        headers: ['Sujet', 'Auxiliaire (être imparfait)', 'Participe passé accordé'],
        rows: [
          ['Paul (il)', 'était', 'venu'],
          ['Nora (elle)', 'était', 'venue (-e)'],
          ['Les garçons (ils)', 'étaient', 'venus (-s)'],
          ['Les filles (elles)', 'étaient', 'venues (-es)'],
        ],
      },
      callouts: [
        {
          kind: 'retenir',
          title: 'À retenir',
          content:
            'Dès que tu vois « étais / était / étions / étiez / étaient » devant un participe passé, pense immédiatement à accorder la fin du participe passé avec le sujet !',
        },
        {
          kind: 'astuce',
          title: 'Vérifier le sujet pluriel',
          content:
            'Avec « nous » ou « vous », le participe passé prend au moins un -s (ou -es si le groupe est uniquement féminin) : « Nous étions partis ensemble. »',
        },
      ],
    },
    exercises: [
      {
        id: 'conj-30-ex-1',
        type: 'texte_trous',
        title: 'Accorder au plus-que-parfait avec être',
        instruction: 'Choisis le participe passé correctement accordé.',
        difficulty: 1,
        mode: 'choices',
        items: [
          { id: 't1', before: 'Inès était ', after: ' prévenir le surveillant.', choices: ['allé', 'allée', 'allés'], acceptedAnswers: ['allée'], explanation: 'Inès (féminin singulier) → allée.' },
          { id: 't2', before: 'Les médiatrices étaient ', after: ' avant la récréation.', choices: ['arrivé', 'arrivés', 'arrivées'], acceptedAnswers: ['arrivées'], explanation: 'Les médiatrices (féminin pluriel) → arrivées.' },
          { id: 't3', before: 'Tom et Paul étaient ', after: ' près du banc de l’amitié.', choices: ['resté', 'restés', 'restées'], acceptedAnswers: ['restés'], explanation: 'Masculin pluriel → restés.' },
          { id: 't4', before: 'La nouvelle élève était ', after: ' très confiante.', choices: ['devenu', 'devenue', 'devenues'], acceptedAnswers: ['devenue'], explanation: 'Féminin singulier → devenue.' },
        ],
      },
      {
        id: 'conj-30-ex-2',
        type: 'texte_trous',
        title: 'Conjuguer au plus-que-parfait avec être',
        instruction: 'Écris l’auxiliaire « être » à l’imparfait + le participe passé accordé.',
        difficulty: 2,
        mode: 'input',
        items: [
          { id: 't1', before: 'Clara ', after: ' (venir) soutenir son amie.', hint: 'être imparfait + fém. sing.', acceptedAnswers: ['était venue'], explanation: 'Clara était venue.' },
          { id: 't2', before: 'Les enfants ', after: ' (entrer) calmement en classe.', hint: 'être imparfait + masc. plur.', acceptedAnswers: ['étaient entrés'], explanation: 'Les enfants étaient entrés.' },
          { id: 't3', before: 'Maya et Nora ', after: ' (partir) chercher de l’aide.', hint: 'être imparfait + fém. plur.', acceptedAnswers: ['étaient parties'], explanation: 'Maya et Nora étaient parties.' },
        ],
      },
      {
        id: 'conj-30-ex-3',
        type: 'classement',
        title: 'Plus-que-parfait avec avoir ou avec être ?',
        instruction: 'Classe chaque phrase selon l’auxiliaire utilisé.',
        difficulty: 1,
        categories: [
          { id: 'etre', label: 'Plus-que-parfait avec être' },
          { id: 'avoir', label: 'Plus-que-parfait avec avoir' },
        ],
        items: [
          { id: 'c1', text: 'Elle était sortie dans la cour.', categoryId: 'etre', explanation: 'Auxiliaire « était ».' },
          { id: 'c2', text: 'Ils avaient défendu leur camarade.', categoryId: 'avoir', explanation: 'Auxiliaire « avaient ».' },
          { id: 'c3', text: 'Nous étions revenus ensemble.', categoryId: 'etre', explanation: 'Auxiliaire « étions ».' },
          { id: 'c4', text: 'Tu avais écrit un message gentil.', categoryId: 'avoir', explanation: 'Auxiliaire « avais ».' },
          { id: 'c5', text: 'Elles étaient tombées dans la cour.', categoryId: 'etre', explanation: 'Auxiliaire « étaient ».' },
          { id: 'c6', text: 'J’avais compris la règle.', categoryId: 'avoir', explanation: 'Auxiliaire « avais ».' },
        ],
      },
      {
        id: 'conj-30-ex-4',
        type: 'correction',
        title: 'Corriger les accords du plus-que-parfait',
        instruction: 'Corrige le participe passé mal accordé.',
        difficulty: 2,
        items: [
          { id: 'cr1', sentenceBefore: 'Les deux filles étaient ', wrongOrBaseSegment: 'monté', sentenceAfter: ' voir la directrice.', hint: 'Féminin pluriel.', acceptedAnswers: ['montées'], explanation: 'Sujet féminin pluriel → montées.' },
          { id: 'cr2', sentenceBefore: 'Paul et Léo étaient ', wrongOrBaseSegment: 'allé', sentenceAfter: ' accueillir le nouveau.', hint: 'Masculin pluriel.', acceptedAnswers: ['allés'], explanation: 'Sujet masculin pluriel → allés.' },
          { id: 'cr3', sentenceBefore: 'Samia était ', wrongOrBaseSegment: 'retourné', sentenceAfter: ' chercher son ami.', hint: 'Féminin singulier.', acceptedAnswers: ['retournée'], explanation: 'Samia était retournée (-e).' },
        ],
      },
      {
        id: 'conj-30-ex-5',
        type: 'vrai_faux',
        title: 'Vrai ou faux sur le plus-que-parfait avec être',
        instruction: 'Vérifie tes acquis.',
        difficulty: 3,
        items: [
          { id: 'vf1', statement: '« Elles étaient venues ensemble » est au plus-que-parfait.', isTrue: true, explanation: 'Vrai ! Être à l’imparfait + participe passé accordé.' },
          { id: 'vf2', statement: '« Nous sommes arrivés » est au plus-que-parfait.', isTrue: false, explanation: 'Faux ! « sommes » est au présent → c’est du passé composé.' },
          { id: 'vf3', statement: 'Avec « être » au plus-que-parfait, le participe passé s’accorde toujours avec le sujet.', isTrue: true, explanation: 'Vrai !' },
        ],
      },
    ],
  },
  {
    id: 'conj-31',
    domainId: 'conjugaison',
    numberLabel: '31',
    sectionTitle: 'Le plus-que-parfait',
    title: 'Le passé composé et le plus-que-parfait',
    shortDescription:
      'Distinguer le passé composé et le plus-que-parfait et les employer ensemble pour situer l’ordre chronologique de deux événements passés.',
    badge: {
      id: 'badge-conj-31',
      title: 'Chronologue du Passé',
      subtitle: 'Passé composé et plus-que-parfait maîtrisés',
      icon: 'compass',
    },
    lesson: {
      introSituation: {
        contextLabel: 'Quelle action a eu lieu en premier ?',
        text: '« Paul a souri (action 2) parce que ses camarades l’avaient invité à jouer (action 1, plus ancienne). »',
        observation:
          'Quand deux actions passées se succèdent, la plus ancienne se met au PLUS-QUE-PARFAIT et la plus récente au PASSÉ COMPOSÉ !',
      },
      sections: [
        {
          heading: '1. Comment les reconnaître au premier coup d’œil ?',
          explanation: 'Regarde uniquement le temps de l’auxiliaire (être ou avoir) :',
          bullets: [
            'Auxiliaire au PRÉSENT (ai, as, a, avons, avez, ont / suis, es, est, sommes, êtes, sont) → Passé composé.',
            'Auxiliaire à l’IMPARFAIT (avais, avait, avions… / étais, était, étions…) → Plus-que-parfait.',
          ],
        },
        {
          heading: '2. Exprimer l’antériorité (ce qui s’est passé AVANT)',
          explanation:
            'Le plus-que-parfait raconte l’événement qui s’était déjà produit avant le fait rapporté au passé composé :',
          examples: [
            { sentence: 'Elle a remercié Léo qui l’avait défendue la veille.', highlight: 'avait défendue (1er) → a remercié (2e)' },
          ],
        },
      ],
      visual: {
        type: 'steps',
        title: 'Ordonner deux actions passées sur la ligne du temps',
        steps: [
          {
            stepNumber: '1',
            heading: 'Action la plus ancienne → Plus-que-parfait',
            detail: 'Auxiliaire à l’imparfait + participe passé.',
            example: 'Les élèves avaient préparé une affiche.',
          },
          {
            stepNumber: '2',
            heading: 'Action qui vient après → Passé composé',
            detail: 'Auxiliaire au présent + participe passé.',
            example: 'Puis ils ont accroché cette affiche dans le hall.',
          },
        ],
      },
      callouts: [
        {
          kind: 'retenir',
          title: 'À retenir',
          content:
            'Passé composé = auxiliaire au présent. Plus-que-parfait = auxiliaire à l’imparfait (action encore plus ancienne !).',
        },
        {
          kind: 'astuce',
          title: 'Numérote les actions dans ta tête',
          content:
            'Demande-toi : « Qu’est-ce qui s’est passé EN PREMIER ? » → Mets cette action-là au plus-que-parfait !',
        },
      ],
    },
    exercises: [
      {
        id: 'conj-31-ex-1',
        type: 'classement',
        title: 'Passé composé ou plus-que-parfait ?',
        instruction: 'Observe l’auxiliaire pour classer chaque phrase.',
        difficulty: 1,
        categories: [
          { id: 'pc', label: 'Passé composé' },
          { id: 'pqp', label: 'Plus-que-parfait' },
        ],
        items: [
          { id: 'c1', text: 'Nous avons écouté son témoignage.', categoryId: 'pc', explanation: 'Auxiliaire « avons » au présent → passé composé.' },
          { id: 'c2', text: 'Nous avions écouté son témoignage.', categoryId: 'pqp', explanation: 'Auxiliaire « avions » à l’imparfait → plus-que-parfait.' },
          { id: 'c3', text: 'Elle est venue aider son amie.', categoryId: 'pc', explanation: 'Auxiliaire « est » au présent → passé composé.' },
          { id: 'c4', text: 'Elle était venue aider son amie.', categoryId: 'pqp', explanation: 'Auxiliaire « était » à l’imparfait → plus-que-parfait.' },
          { id: 'c5', text: 'Ils avaient déjà prévenu la directrice.', categoryId: 'pqp', explanation: 'Auxiliaire « avaient » à l’imparfait.' },
          { id: 'c6', text: 'Tu as fait preuve de respect.', categoryId: 'pc', explanation: 'Auxiliaire « as » au présent.' },
        ],
      },
      {
        id: 'conj-31-ex-2',
        type: 'qcm',
        title: 'Quelle action a eu lieu en premier ?',
        instruction: 'Lis chaque phrase et repère l’action la plus ancienne.',
        difficulty: 2,
        questions: [
          { id: 'q1', prompt: '« Noa a retrouvé le sourire car Maya lui avait proposé de jouer. » Qu’est-ce qui s’est passé EN PREMIER ?', options: ['Noa a retrouvé le sourire', 'Maya lui avait proposé de jouer'], correctIndex: 1, explanation: '« avait proposé » (plus-que-parfait) précède « a retrouvé » (passé composé).' },
          { id: 'q2', prompt: '« La maîtresse a félicité les élèves qui avaient aidé le nouveau. » Qu’est-ce qui s’est passé EN PREMIER ?', options: ['Les élèves avaient aidé le nouveau', 'La maîtresse a félicité les élèves'], correctIndex: 0, explanation: 'Le plus-que-parfait « avaient aidé » marque l’action antérieure.' },
          { id: 'q3', prompt: '« Comme ils étaient arrivés en avance, ils ont installé les chaises. » Qu’est-ce qui s’est passé EN SECOND ?', options: ['Ils étaient arrivés', 'Ils ont installé les chaises'], correctIndex: 1, explanation: 'Le passé composé « ont installé » vient après le plus-que-parfait.' },
        ],
      },
      {
        id: 'conj-31-ex-3',
        type: 'texte_trous',
        title: 'Choisir le bon temps pour respecter la chronologie',
        instruction: 'Complète avec le passé composé ou le plus-que-parfait selon l’ordre des faits.',
        difficulty: 2,
        mode: 'choices',
        items: [
          { id: 't1', before: 'Tom a réussi son exposé parce qu’il ', after: ' avec sa voisine.', choices: ['a révisé', 'avait révisé'], acceptedAnswers: ['avait révisé'], explanation: 'La révision a eu lieu AVANT la réussite → plus-que-parfait.' },
          { id: 't2', before: 'La dispute s’est arrêtée dès que la médiatrice ', after: '.', choices: ['était arrivée', 'est arrivée'], acceptedAnswers: ['est arrivée'], explanation: 'Action qui provoque l’arrêt au même moment → passé composé.' },
          { id: 't3', before: 'Inès a rendu le cahier qu’elle ', after: ' la veille.', choices: ['avait emprunté', 'a emprunté'], acceptedAnswers: ['avait emprunté'], explanation: '« la veille » indique une action antérieure → plus-que-parfait.' },
        ],
      },
      {
        id: 'conj-31-ex-4',
        type: 'texte_trous',
        title: 'Conjuguer le duo passé composé / plus-que-parfait',
        instruction: 'Conjugue l’action la plus ancienne au plus-que-parfait.',
        difficulty: 3,
        mode: 'input',
        items: [
          { id: 't1', before: 'Paul est soulagé : il a parlé du souci qui l’', after: ' (inquiéter) toute la semaine.', hint: 'Plus-que-parfait (avoir)', acceptedAnswers: ['avait inquiété'], explanation: 'Plus-que-parfait : avait inquiété.' },
          { id: 't2', before: 'Elles ont montré les affiches qu’elles ', after: ' (dessiner) mardi.', hint: 'Plus-que-parfait (avoir, sans accord sujet)', acceptedAnswers: ['avaient dessinées', 'avaient dessiné'], explanation: 'Plus-que-parfait : avaient dessiné (ou dessinées avec le COD « que » devant).' },
          { id: 't3', before: 'Nous avons retrouvé nos amis qui ', after: ' (venir) nous encourager.', hint: 'Plus-que-parfait avec être (masc. plur.)', acceptedAnswers: ['étaient venus'], explanation: 'Plus-que-parfait avec être : étaient venus.' },
        ],
      },
      {
        id: 'conj-31-ex-5',
        type: 'ordre',
        title: 'Construire des phrases chronologiques',
        instruction: 'Remets les blocs dans l’ordre pour exprimer clairement la chronologie.',
        difficulty: 3,
        items: [
          { id: 'o1', prompt: 'Ordre logique :', correctOrder: ['Samia a remercié', 'les camarades', 'qui l’avaient soutenue', 'dans la cour.'], explanation: 'Passé composé + subordonnée au plus-que-parfait.' },
          { id: 'o2', prompt: 'Ordre logique :', correctOrder: ['Quand le directeur', 'est arrivé,', 'les élèves avaient déjà', 'retrouvé leur calme.'], explanation: 'L’action au plus-que-parfait était déjà terminée.' },
          { id: 'o3', prompt: 'Ordre logique :', correctOrder: ['Nous avons lu', 'la charte', 'que la classe avait écrite', 'ensemble.'], explanation: 'La charte avait été écrite avant d’être lue.' },
        ],
      },
    ],
  },
];
