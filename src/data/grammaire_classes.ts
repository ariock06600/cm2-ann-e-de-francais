import type { ChapterDefinition } from '../types/curriculum';

export const GRAMMAIRE_CLASSES: ChapterDefinition[] = [
  {
    id: 'gram-1',
    domainId: 'grammaire',
    numberLabel: '1',
    sectionTitle: 'Les classes grammaticales',
    title: 'Le verbe',
    shortDescription:
      'Reconnaître le verbe conjugué et son infinitif, distinguer verbes d’action et verbes d’état, et identifier les 3 groupes.',
    badge: {
      id: 'badge-gram-1',
      title: 'Moteur de la Phrase',
      subtitle: 'Le verbe maîtrisé',
      icon: 'spark',
    },
    lesson: {
      introSituation: {
        contextLabel: 'Dans la cour · Agir et ressentir',
        text: '« Inès rassure son camarade. Il semble soulagé et rejoint aussitôt la partie. »',
        observation:
          'Les mots « rassure », « semble » et « rejoint » font vivre la phrase : ce sont des verbes conjugués.',
      },
      sections: [
        {
          heading: '1. Comment reconnaître le verbe conjugué ?',
          explanation:
            'Le verbe est le noyau de la phrase. Il change de forme selon la personne (le sujet) et le temps (passé, présent, futur) :',
          bullets: [
            'Astuce 1 : Change le temps de la phrase (hier / demain). Le mot qui change est le verbe !',
            'Astuce 2 : Mets la phrase à la forme négative (ne… pas). Les mots de négation encadrent le verbe conjugué.',
          ],
          examples: [
            {
              sentence: 'Léo défend son ami. → Demain, Léo défendra son ami.',
              highlight: 'défend / défendra',
              note: 'Le mot qui change est le verbe « défendre ».',
            },
          ],
        },
        {
          heading: '2. Verbes d’action, verbes d’état et les 3 groupes',
          explanation:
            'Pour trouver l’infinitif d’un verbe, on utilise « Il faut… ». L’infinitif permet de classer le verbe en 3 groupes :',
          bullets: [
            '1er groupe : infinitif en -er (sauf aller) → écouter, aider, partager.',
            '2e groupe : infinitif en -ir qui fait -issons avec nous → choisir, grandir, applaudir.',
            '3e groupe : tous les autres verbes + aller → venir, dire, comprendre, être, avoir.',
            'Verbes d’état : être, paraître, sembler, devenir, rester, demeurer, avoir l’air.',
          ],
        },
      ],
      visual: {
        type: 'table',
        title: 'Les 3 groupes de verbes à l’infinitif',
        headers: ['Groupe', 'Terminaison', 'Exemples du vivre-ensemble'],
        rows: [
          ['1er groupe', '-er (sauf aller)', 'aider, écouter, rassurer, encourager'],
          ['2e groupe', '-ir (-issons avec nous)', 'choisir, réussir, applaudir, unir'],
          ['3e groupe', '-ir, -oir, -re + aller', 'dire, comprendre, défendre, soutenir, aller'],
        ],
      },
      callouts: [
        {
          kind: 'retenir',
          title: 'À retenir',
          content:
            '« Être » et « avoir » sont des verbes particuliers : ils servent aussi d’auxiliaires pour former les temps composés (« Il a aidé », « Elle est venue »).',
        },
        {
          kind: 'astuce',
          title: 'Piège du 2e vs 3e groupe en -ir',
          content:
            '« Finir » → nous finissons (2e groupe). « Venir » → nous venons (pas -issons → 3e groupe !).',
        },
      ],
    },
    exercises: [
      {
        id: 'gram-1-ex-1',
        type: 'identification',
        title: 'Repérer le verbe conjugué',
        instruction: 'Clique sur le verbe conjugué dans chaque phrase.',
        difficulty: 1,
        sentences: [
          {
            id: 's1',
            prompt: 'Trouve le verbe conjugué :',
            tokens: ['Les', 'élèves', 'écoutent', 'le', 'témoignage', 'de', 'Nora.'],
            targetIndices: [2],
            explanation: '« écoutent » est le verbe écouter conjugué au présent.',
          },
          {
            id: 's2',
            prompt: 'Trouve le verbe d’état :',
            tokens: ['Le', 'nouveau', 'camarade', 'semble', 'très', 'heureux.'],
            targetIndices: [3],
            explanation: '« semble » est un verbe d’état (infinitif : sembler).',
          },
          {
            id: 's3',
            prompt: 'Trouve le verbe conjugué :',
            tokens: ['Hier,', 'Sam', 'a', 'défendu', 'son', 'voisin.'],
            targetIndices: [2, 3],
            explanation: 'Au passé composé, le verbe est composé de deux mots : « a défendu » (verbe défendre).',
          },
          {
            id: 's4',
            prompt: 'Trouve le verbe conjugué :',
            tokens: ['Nous', 'choisissons', 'toujours', 'le', 'respect.'],
            targetIndices: [1],
            explanation: '« choisissons » est le verbe choisir (2e groupe).',
          },
        ],
      },
      {
        id: 'gram-1-ex-2',
        type: 'classement',
        title: 'Classer les verbes dans les 3 groupes',
        instruction: 'Range chaque verbe à l’infinitif dans son groupe.',
        difficulty: 1,
        categories: [
          { id: 'g1', label: '1er groupe' },
          { id: 'g2', label: '2e groupe' },
          { id: 'g3', label: '3e groupe' },
        ],
        items: [
          { id: 'c1', text: 'encourager', categoryId: 'g1', explanation: 'Infinitif en -er → 1er groupe.' },
          { id: 'c2', text: 'applaudir', categoryId: 'g2', explanation: 'Nous applaudissons → 2e groupe.' },
          { id: 'c3', text: 'aller', categoryId: 'g3', explanation: 'Aller est la seule exception en -er du 3e groupe.' },
          { id: 'c4', text: 'soutenir', categoryId: 'g3', explanation: 'Nous soutenons (pas -issons) → 3e groupe.' },
          { id: 'c5', text: 'réussir', categoryId: 'g2', explanation: 'Nous réussissons → 2e groupe.' },
          { id: 'c6', text: 'partager', categoryId: 'g1', explanation: 'Infinitif en -er → 1er groupe.' },
        ],
      },
      {
        id: 'gram-1-ex-3',
        type: 'texte_trous',
        title: 'Retrouver l’infinitif du verbe conjugué',
        instruction: 'Écris l’infinitif du verbe mis entre parenthèses dans chaque phrase.',
        difficulty: 2,
        mode: 'input',
        items: [
          {
            id: 't1',
            before: 'Lina (comprend) la tristesse de son ami. → Infinitif : ',
            after: '.',
            hint: 'Il faut …',
            acceptedAnswers: ['comprendre'],
            explanation: '« comprend » est le verbe « comprendre » (3e groupe).',
          },
          {
            id: 't2',
            before: 'Nous (agissons) vite face aux moqueries. → Infinitif : ',
            after: '.',
            hint: 'Verbe du 2e groupe',
            acceptedAnswers: ['agir'],
            explanation: '« agissons » est le verbe « agir » (2e groupe).',
          },
          {
            id: 't3',
            before: 'Ils (vont) prévenir l’enseignant. → Infinitif : ',
            after: '.',
            hint: 'Il faut …',
            acceptedAnswers: ['aller'],
            explanation: '« vont » est le verbe « aller » (3e groupe).',
          },
          {
            id: 't4',
            before: 'Tu (dis) un mot gentil chaque matin. → Infinitif : ',
            after: '.',
            hint: 'Il faut …',
            acceptedAnswers: ['dire'],
            explanation: '« dis » est le verbe « dire » (3e groupe).',
          },
        ],
      },
      {
        id: 'gram-1-ex-4',
        type: 'qcm',
        title: 'Verbe d’action ou verbe d’état ?',
        instruction: 'Distinguons le sens et la construction des verbes.',
        difficulty: 2,
        questions: [
          {
            id: 'q1',
            prompt: 'Dans « Ce camarade devient très confiant », quel type de verbe est « devient » ?',
            options: ['Un verbe d’action', 'Un verbe d’état', 'Un adverbe'],
            correctIndex: 1,
            explanation: '« devenir » est un verbe d’état : on peut le remplacer par « est ».',
          },
          {
            id: 'q2',
            prompt: 'Lequel de ces verbes appartient au 2e groupe ?',
            options: ['courir', 'venir', 'grandir', 'dormir'],
            correctIndex: 2,
            explanation: 'On dit « nous grandissons » → 2e groupe ! (nous courons, venons, dormons → 3e groupe).',
          },
          {
            id: 'q3',
            prompt: 'Dans « Elle veut aider son voisin », quel verbe est à l’infinitif ?',
            options: ['veut', 'aider', 'voisin'],
            correctIndex: 1,
            explanation: '« veut » est conjugué, « aider » est à l’infinitif.',
          },
        ],
      },
      {
        id: 'gram-1-ex-5',
        type: 'vrai_faux',
        title: 'Défi : déjouer les pièges sur le verbe',
        instruction: 'Indique si chaque affirmation est vraie ou fausse.',
        difficulty: 3,
        items: [
          {
            id: 'vf1',
            statement: 'Le verbe « aller » appartient au 1er groupe parce qu’il se termine par -er.',
            isTrue: false,
            explanation: 'Faux ! « Aller » est irrégulier et appartient au 3e groupe.',
          },
          {
            id: 'vf2',
            statement: 'Dans « Le sourire rassure Paul », le mot « sourire » est ici un nom et pas un verbe conjugué.',
            isTrue: true,
            explanation: 'Vrai ! Il est précédé du déterminant « Le » ; le verbe conjugué est « rassure ».',
          },
          {
            id: 'vf3',
            statement: '« Paraître », « sembler » et « rester » sont des verbes d’état.',
            isTrue: true,
            explanation: 'Vrai ! Ils relient le sujet à une qualité ou un état.',
          },
          {
            id: 'vf4',
            statement: 'Dans « Nous avons écouté Léo », le verbe conjugué n’est que le mot « écouté ».',
            isTrue: false,
            explanation: 'Faux ! Au passé composé, le verbe est formé de l’auxiliaire + participe passé : « avons écouté ».',
          },
        ],
      },
    ],
  },
  {
    id: 'gram-2',
    domainId: 'grammaire',
    numberLabel: '2',
    sectionTitle: 'Les classes grammaticales',
    title: 'Le nom et le groupe nominal (GN)',
    shortDescription:
      'Identifier le nom noyau, son déterminant et ses expansions (adjectifs, complément du nom).',
    badge: {
      id: 'badge-gram-2',
      title: 'Architecte du GN',
      subtitle: 'Groupe nominal maîtrisé',
      icon: 'shield',
    },
    lesson: {
      introSituation: {
        contextLabel: 'Situation de classe · Cour de récréation',
        text: '« Un élève courageux de CM2 propose un jeu collectif au nouveau camarade. »',
        observation:
          'Autour du nom principal « élève », plusieurs mots apportent des précisions : « Un » (déterminant), « courageux » (adjectif) et « de CM2 » (complément du nom). Ensemble, ils forment un groupe nominal !',
      },
      sections: [
        {
          heading: '1. Qu’est-ce qu’un nom ?',
          explanation:
            'Le nom désigne une personne, un animal, un lieu, un objet ou une idée. On distingue deux sortes de noms :',
          bullets: [
            'Le nom commun : précédé d’un déterminant, il s’écrit avec une minuscule (un camarade, la solidarité, une cour).',
            'Le nom propre : il désigne une personne ou un lieu précis et porte toujours une majuscule (Inès, Lyon, France).',
          ],
          examples: [
            {
              sentence: 'Maya défend son ami avec respect.',
              highlight: 'Maya (nom propre) · ami, respect (noms communs)',
            },
          ],
        },
        {
          heading: '2. Le groupe nominal minimal et le groupe nominal enrichi',
          explanation:
            'Le groupe nominal (GN) s’organise toujours autour d’un nom noyau. On peut l’enrichir pour rendre la phrase plus précise :',
          bullets: [
            'GN minimal = déterminant + nom noyau (ex. : « un élève »).',
            'GN enrichi = on ajoute un adjectif qualificatif (« un élève attentif ») et/ou un complément du nom introduit par une préposition comme de, à, en, sans (« un élève de la classe »).',
          ],
        },
      ],
      visual: {
        type: 'sentence_blocks',
        title: 'Anatomie d’un groupe nominal enrichi',
        caption: 'Tous les éléments du GN s’organisent autour du nom noyau.',
        rows: [
          {
            label: 'GN minimal',
            tokens: [
              { text: 'Une', role: 'Déterminant', color: 'teal' },
              { text: 'camarade', role: 'Nom noyau', color: 'green' },
            ],
          },
          {
            label: 'GN enrichi',
            tokens: [
              { text: 'Une', role: 'Déterminant', color: 'teal' },
              { text: 'camarade', role: 'Nom noyau', color: 'green' },
              { text: 'bienveillante', role: 'Adjectif', color: 'amber' },
              { text: 'de CM2', role: 'Complément du nom', color: 'magenta' },
            ],
          },
        ],
      },
      callouts: [
        {
          kind: 'retenir',
          title: 'À retenir',
          content:
            'Dans un groupe nominal, le déterminant et l’adjectif s’accordent toujours en genre (masculin/féminin) et en nombre (singulier/pluriel) avec le nom noyau.',
        },
        {
          kind: 'astuce',
          title: 'Astuce pour trouver le nom noyau',
          content:
            'Demande-toi : « De qui ou de quoi parle-t-on principalement dans ce groupe ? » Dans « les grandes affiches de la classe », le nom noyau est « affiches ».',
        },
      ],
    },
    exercises: [
      {
        id: 'gram-2-ex-1',
        type: 'qcm',
        title: 'Reconnaître le nom noyau du GN',
        instruction: 'Pour chaque phrase sur la vie de classe, choisis le nom noyau du groupe nominal entre guillemets.',
        difficulty: 1,
        questions: [
          {
            id: 'q1',
            prompt: '« Un grand sourire chaleureux » rassure le nouvel élève.',
            options: ['grand', 'sourire', 'chaleureux', 'Un'],
            correctIndex: 1,
            explanation: '« sourire » est le nom noyau ; « grand » et « chaleureux » sont des adjectifs.',
          },
          {
            id: 'q2',
            prompt: '« Les délégués de la classe » proposent une réunion calme.',
            options: ['classe', 'délégués', 'Les', 'de'],
            correctIndex: 1,
            explanation: 'On parle des « délégués » ; « de la classe » est le complément du nom.',
          },
          {
            id: 'q3',
            prompt: 'Nora écrit « une belle lettre d’amitié » à son camarade.',
            options: ['belle', 'amitié', 'lettre', 'une'],
            correctIndex: 2,
            explanation: '« lettre » est le nom noyau, enrichi par « belle » et « d’amitié ».',
          },
          {
            id: 'q4',
            prompt: '« Notre école accueillante » refuse toutes les moqueries.',
            options: ['Notre', 'accueillante', 'école', 'moqueries'],
            correctIndex: 2,
            explanation: '« école » est le nom noyau du GN « Notre école accueillante ».',
          },
        ],
      },
      {
        id: 'gram-2-ex-2',
        type: 'identification',
        title: 'Repérer les noms dans la phrase',
        instruction: 'Clique sur TOUS les noms (communs et propres) présents dans chaque phrase.',
        difficulty: 1,
        sentences: [
          {
            id: 's1',
            prompt: 'Repère les 3 noms :',
            tokens: ['Léo', 'écoute', 'son', 'ami', 'avec', 'patience.'],
            targetIndices: [0, 3, 5],
            explanation: '« Léo » (nom propre), « ami » et « patience » (noms communs) sont les 3 noms.',
          },
          {
            id: 's2',
            prompt: 'Repère les 3 noms :',
            tokens: ['Les', 'élèves', 'préparent', 'une', 'affiche', 'sur', 'le', 'respect.'],
            targetIndices: [1, 4, 7],
            explanation: '« élèves », « affiche » et « respect » sont les 3 noms communs.',
          },
          {
            id: 's3',
            prompt: 'Repère les 3 noms :',
            tokens: ['Samia', 'partage', 'son', 'livre', 'dans', 'la', 'cour.'],
            targetIndices: [0, 3, 6],
            explanation: '« Samia », « livre » et « cour » sont les 3 noms de la phrase.',
          },
        ],
      },
      {
        id: 'gram-2-ex-3',
        type: 'classement',
        title: 'GN minimal ou GN enrichi ?',
        instruction: 'Classe chaque groupe nominal selon qu’il est minimal ou enrichi.',
        difficulty: 2,
        categories: [
          { id: 'minimal', label: 'GN minimal (dét. + nom)' },
          { id: 'enrichi', label: 'GN enrichi (+ adjectif / CDN)' },
        ],
        items: [
          { id: 'c1', text: 'un camarade', categoryId: 'minimal', explanation: 'Déterminant « un » + nom « camarade » seulement.' },
          { id: 'c2', text: 'un camarade attentif', categoryId: 'enrichi', explanation: 'Enrichi par l’adjectif « attentif ».' },
          { id: 'c3', text: 'la cour de l’école', categoryId: 'enrichi', explanation: 'Enrichi par le complément du nom « de l’école ».' },
          { id: 'c4', text: 'des jeux', categoryId: 'minimal', explanation: 'Déterminant « des » + nom « jeux » uniquement.' },
          { id: 'c5', text: 'une parole rassurante', categoryId: 'enrichi', explanation: 'Enrichi par l’adjectif « rassurante ».' },
          { id: 'c6', text: 'nos enseignants', categoryId: 'minimal', explanation: 'Déterminant possessif « nos » + nom « enseignants ».' },
        ],
      },
      {
        id: 'gram-2-ex-4',
        type: 'texte_trous',
        title: 'Enrichir un GN avec le bon accord',
        instruction: 'Complète chaque phrase avec l’adjectif correctement accordé avec le nom noyau.',
        difficulty: 2,
        mode: 'choices',
        items: [
          {
            id: 't1',
            before: 'Les élèves rédigent des règles ',
            after: ' pour toute la classe.',
            choices: ['clair', 'claires', 'clairs'],
            acceptedAnswers: ['claires'],
            explanation: '« règles » est féminin pluriel → « claires ».',
          },
          {
            id: 't2',
            before: 'Une parole ',
            after: ' peut redonner confiance à un enfant isolé.',
            choices: ['bienveillante', 'bienveillant', 'bienveillants'],
            acceptedAnswers: ['bienveillante'],
            explanation: '« parole » est féminin singulier → « bienveillante ».',
          },
          {
            id: 't3',
            before: 'Les nouveaux camarades apprécient cet accueil ',
            after: '.',
            choices: ['chaleureuse', 'chaleureux', 'chaleureuses'],
            acceptedAnswers: ['chaleureux'],
            explanation: '« accueil » est masculin singulier → « chaleureux ».',
          },
          {
            id: 't4',
            before: 'Nos médiateurs ',
            after: ' aident à résoudre les disputes calmement.',
            choices: ['volontaire', 'volontaires', 'volontair'],
            acceptedAnswers: ['volontaires'],
            explanation: '« médiateurs » est au pluriel → « volontaires ».',
          },
        ],
      },
      {
        id: 'gram-2-ex-5',
        type: 'ordre',
        title: 'Construire un groupe nominal cohérent',
        instruction: 'Remets les mots dans l’ordre pour bâtir chaque groupe nominal enrichi.',
        difficulty: 3,
        items: [
          {
            id: 'o1',
            prompt: 'Reconstitue le GN qui désigne une équipe solidaire :',
            correctOrder: ['une', 'belle', 'équipe', 'de CM2'],
            explanation: 'Déterminant + adjectif + nom noyau + complément du nom.',
          },
          {
            id: 'o2',
            prompt: 'Reconstitue le GN qui évoque un geste d’entraide :',
            correctOrder: ['des', 'mots', 'doux', 'et encourageants'],
            explanation: '« des mots doux et encourageants ».',
          },
          {
            id: 'o3',
            prompt: 'Reconstitue le GN autour du nom « charte » :',
            correctOrder: ['la', 'nouvelle', 'charte', 'du respect'],
            explanation: '« la nouvelle charte du respect ».',
          },
        ],
      },
    ],
  },
  {
    id: 'gram-3',
    domainId: 'grammaire',
    numberLabel: '3',
    sectionTitle: 'Les classes grammaticales',
    title: 'Les déterminants possessifs et démonstratifs',
    shortDescription:
      'Choisir et accorder les déterminants possessifs (mon, ton, son, notre…) et démonstratifs (ce, cet, cette, ces).',
    badge: {
      id: 'badge-gram-3',
      title: 'Expert des Déterminants',
      subtitle: 'Possessifs et démonstratifs maîtrisés',
      icon: 'compass',
    },
    lesson: {
      introSituation: {
        contextLabel: 'Dans la classe · Prêter et montrer',
        text: '« Cet élève a oublié sa règle. Ma voisine lui prête ce crayon et nos feuilles. »',
        observation:
          '« sa », « ma », « nos » indiquent à qui appartient l’objet (déterminants possessifs). « Cet » et « ce » servent à montrer ou désigner précisément (déterminants démonstratifs).',
      },
      sections: [
        {
          heading: '1. Les déterminants possessifs',
          explanation:
            'Ils indiquent la possession ou le lien : mon, ma, mes / ton, ta, tes / son, sa, ses / notre, nos / votre, vos / leur, leurs.',
          bullets: [
            'Attention devant un nom féminin commençant par une voyelle ou un h muet : on utilise mon, ton, son au lieu de ma, ta, sa ! Ex. : « mon amie », « son histoire », « ton école ».',
            '« leur » devant un nom singulier ne prend pas de -s (« leur ami ») ; « leurs » devant un nom pluriel prend un -s (« leurs amis »).',
          ],
        },
        {
          heading: '2. Les déterminants démonstratifs',
          explanation:
            'Ils servent à montrer quelqu’un ou quelque chose dont on parle : ce, cet, cette, ces.',
          bullets: [
            'ce : devant un nom masculin singulier commençant par une consonne (« ce jeu »).',
            'cet : devant un nom masculin singulier commençant par une voyelle ou un h muet (« cet élève », « cet enfant »).',
            'cette : devant un nom féminin singulier (« cette amie », « cette histoire »).',
            'ces : devant tout nom pluriel (« ces élèves », « ces paroles »).',
          ],
        },
      ],
      visual: {
        type: 'table',
        title: 'Les déterminants démonstratifs',
        headers: ['Genre & nombre', 'Déterminant', 'Exemples'],
        rows: [
          ['Masculin sing. (consonne)', 'ce', 'ce camarade, ce message'],
          ['Masculin sing. (voyelle / h muet)', 'cet', 'cet ami, cet élève, cet homme'],
          ['Féminin singulier', 'cette', 'cette camarade, cette école'],
          ['Masculin / féminin pluriel', 'ces', 'ces amis, ces règles de respect'],
        ],
      },
      callouts: [
        {
          kind: 'retenir',
          title: 'À retenir',
          content:
            'Écris « cet » (1 t) devant un nom masculin avec voyelle (« cet élève »), et « cette » (2 t + e) devant un nom féminin (« cette élève »).',
        },
        {
          kind: 'astuce',
          title: 'Ne confonds pas « ces » et « ses » !',
          content:
            '« ces » montre (on peut dire « ceux-là ») ; « ses » indique l’appartenance (on peut dire « les siens »).',
        },
      ],
    },
    exercises: [
      {
        id: 'gram-3-ex-1',
        type: 'classement',
        title: 'Possessif ou démonstratif ?',
        instruction: 'Classe chaque groupe nominal selon le déterminant utilisé.',
        difficulty: 1,
        categories: [
          { id: 'poss', label: 'Déterminant possessif' },
          { id: 'dem', label: 'Déterminant démonstratif' },
        ],
        items: [
          { id: 'c1', text: 'notre classe', categoryId: 'poss', explanation: '« notre » indique l’appartenance (possessif).' },
          { id: 'c2', text: 'cet élève', categoryId: 'dem', explanation: '« cet » désigne précisément (démonstratif).' },
          { id: 'c3', text: 'leurs cahiers', categoryId: 'poss', explanation: '« leurs » est un déterminant possessif.' },
          { id: 'c4', text: 'ces paroles', categoryId: 'dem', explanation: '« ces » montre ces paroles-là (démonstratif).' },
          { id: 'c5', text: 'son amie', categoryId: 'poss', explanation: '« son » est possessif (employé devant une voyelle).' },
          { id: 'c6', text: 'cette équipe', categoryId: 'dem', explanation: '« cette » est démonstratif féminin singulier.' },
        ],
      },
      {
        id: 'gram-3-ex-2',
        type: 'texte_trous',
        title: 'Choisir entre ce, cet, cette et ces',
        instruction: 'Complète chaque phrase avec le bon déterminant démonstratif.',
        difficulty: 1,
        mode: 'choices',
        items: [
          {
            id: 't1',
            before: 'Nous accueillons ',
            after: ' élève arrivé de Lyon.',
            choices: ['ce', 'cet', 'cette'],
            acceptedAnswers: ['cet'],
            explanation: '« élève » (ici masculin : « arrivé ») commence par une voyelle → « cet ».',
          },
          {
            id: 't2',
            before: 'J’admire ',
            after: ' histoire de courage et d’amitié.',
            choices: ['cet', 'cette', 'ce'],
            acceptedAnswers: ['cette'],
            explanation: '« histoire » est un nom féminin singulier → « cette ».',
          },
          {
            id: 't3',
            before: 'Regarde ',
            after: ' affiches réalisées par les CM2 !',
            choices: ['cette', 'ces', 'ce'],
            acceptedAnswers: ['ces'],
            explanation: '« affiches » est au pluriel → « ces ».',
          },
          {
            id: 't4',
            before: '',
            after: ' atelier nous apprend à mieux écouter les autres.',
            choices: ['Ce', 'Cet', 'Cette'],
            acceptedAnswers: ['Cet'],
            explanation: '« atelier » est masculin singulier et commence par la voyelle « a » → « Cet ».',
          },
        ],
      },
      {
        id: 'gram-3-ex-3',
        type: 'texte_trous',
        title: 'Employer les déterminants possessifs sans piège',
        instruction: 'Choisis le bon déterminant possessif pour chaque phrase.',
        difficulty: 2,
        mode: 'choices',
        items: [
          {
            id: 't1',
            before: 'Clara rassure ',
            after: ' amie inquiète.',
            choices: ['sa', 'son', 'ses'],
            acceptedAnswers: ['son'],
            explanation: 'Devant la voyelle « a » de « amie », on emploie « son » pour éviter « sa amie ».',
          },
          {
            id: 't2',
            before: 'Les élèves rangent ',
            after: ' affaires avant la sortie.',
            choices: ['leur', 'leurs', 'notre'],
            acceptedAnswers: ['leurs'],
            explanation: '« affaires » est au pluriel → « leurs » avec un -s.',
          },
          {
            id: 't3',
            before: 'Ils remercient ',
            after: ' enseignante pour son écoute.',
            choices: ['leur', 'leurs', 'vos'],
            acceptedAnswers: ['leur'],
            explanation: 'Ils ont une seule enseignante (singulier) → « leur » sans -s.',
          },
          {
            id: 't4',
            before: 'Tu peux partager ',
            after: ' idée devant toute la classe.',
            choices: ['ta', 'ton', 'tes'],
            acceptedAnswers: ['ton'],
            explanation: 'Devant la voyelle « i » de « idée », on écrit « ton ».',
          },
        ],
      },
      {
        id: 'gram-3-ex-4',
        type: 'identification',
        title: 'Repérer les déterminants possessifs et démonstratifs',
        instruction: 'Clique sur les déterminants possessifs et démonstratifs dans chaque phrase.',
        difficulty: 2,
        sentences: [
          {
            id: 's1',
            prompt: 'Repère les 2 déterminants (possessif ou démonstratif) :',
            tokens: ['Cette', 'fille', 'prête', 'son', 'cahier', 'à', 'Noa.'],
            targetIndices: [0, 3],
            explanation: '« Cette » (démonstratif) et « son » (possessif).',
          },
          {
            id: 's2',
            prompt: 'Repère les 2 déterminants :',
            tokens: ['Nos', 'délégués', 'présentent', 'ce', 'projet', 'solidaire.'],
            targetIndices: [0, 3],
            explanation: '« Nos » (possessif) et « ce » (démonstratif).',
          },
          {
            id: 's3',
            prompt: 'Repère les 2 déterminants :',
            tokens: ['Cet', 'enfant', 'remercie', 'ses', 'nouveaux', 'amis.'],
            targetIndices: [0, 3],
            explanation: '« Cet » (démonstratif) et « ses » (possessif).',
          },
        ],
      },
      {
        id: 'gram-3-ex-5',
        type: 'correction',
        title: 'Corriger les déterminants mal choisis',
        instruction: 'Remplace le déterminant incorrect par la bonne forme.',
        difficulty: 3,
        items: [
          {
            id: 'cr1',
            sentenceBefore: 'Elle confie ',
            wrongOrBaseSegment: 'sa',
            sentenceAfter: ' inquiétude à la maîtresse.',
            hint: '« inquiétude » commence par une voyelle.',
            acceptedAnswers: ['son'],
            explanation: 'Devant un nom féminin commençant par une voyelle, « sa » devient « son ».',
          },
          {
            id: 'cr2',
            sentenceBefore: 'Nous invitons ',
            wrongOrBaseSegment: 'ce',
            sentenceAfter: ' enfant à jouer avec nous.',
            hint: '« enfant » est masculin et commence par une voyelle.',
            acceptedAnswers: ['cet'],
            explanation: 'Devant une voyelle au masculin singulier, on écrit « cet ».',
          },
          {
            id: 'cr3',
            sentenceBefore: 'Les camarades prêtent ',
            wrongOrBaseSegment: 'leur',
            sentenceAfter: ' feutres à Tom.',
            hint: '« feutres » est au pluriel.',
            acceptedAnswers: ['leurs'],
            explanation: 'Devant un nom pluriel, « leur » prend un -s : « leurs ».',
          },
        ],
      },
    ],
  },
  {
    id: 'gram-4',
    domainId: 'grammaire',
    numberLabel: '4',
    sectionTitle: 'Les classes grammaticales',
    title: 'Les adjectifs',
    shortDescription:
      'Reconnaître l’adjectif qualificatif, comprendre comment il précise le nom et repérer sa place dans le groupe nominal.',
    badge: {
      id: 'badge-gram-4',
      title: 'Coloriste des Adjectifs',
      subtitle: 'Les adjectifs maîtrisés',
      icon: 'feather',
    },
    lesson: {
      introSituation: {
        contextLabel: 'Atelier portrait · Décrire avec justesse',
        text: '« Yanis est un camarade attentif, discret et généreux. Ses paroles apaisantes rassurent la classe. »',
        observation:
          'Les mots « attentif », « discret », « généreux » et « apaisantes » décrivent comment est le nom : ce sont des adjectifs qualificatifs.',
      },
      sections: [
        {
          heading: '1. Le rôle de l’adjectif qualificatif',
          explanation:
            'L’adjectif qualificatif apporte des précisions sur un nom ou un pronom (caractère, émotion, couleur, taille, forme) :',
          bullets: [
            'Il peut être placé juste avant le nom (« un bon conseil ») ou juste après le nom (« un camarade solidaire »).',
            'Il peut aussi être séparé du nom par un verbe d’état (« Cet élève semble rassuré »).',
            'Il s’accorde toujours en genre et en nombre avec le nom qu’il qualifie.',
          ],
        },
        {
          heading: '2. Ne pas confondre l’adjectif avec le nom ou le verbe',
          explanation:
            'Certains mots peuvent être noms ou adjectifs selon la phrase ! Observe toujours les mots voisins :',
          examples: [
            {
              sentence: 'Un jeune élève écoute. / Un jeune écoute.',
              highlight: 'jeune (adjectif) / Un jeune (nom)',
              note: 'Devant « élève », « jeune » est adjectif ; seul après « Un », c’est un nom.',
            },
          ],
        },
      ],
      visual: {
        type: 'sentence_blocks',
        title: 'Où se place l’adjectif ?',
        rows: [
          {
            label: 'Avant et après le nom',
            tokens: [
              { text: 'Un', role: 'Déterminant', color: 'teal' },
              { text: 'grand', role: 'Adjectif', color: 'amber' },
              { text: 'sourire', role: 'Nom', color: 'green' },
              { text: 'sincère', role: 'Adjectif', color: 'amber' },
            ],
          },
          {
            label: 'Après un verbe d’état',
            tokens: [
              { text: 'La classe', role: 'Sujet', color: 'green' },
              { text: 'reste', role: 'Verbe d’état', color: 'slate' },
              { text: 'calme et unie.', role: 'Adjectifs', color: 'amber' },
            ],
          },
        ],
      },
      callouts: [
        {
          kind: 'retenir',
          title: 'À retenir',
          content:
            'Pour vérifier qu’un mot est un adjectif, essaie de mettre « très » devant lui (« très attentif », « très calme ») ou de le faire varier au féminin/pluriel.',
        },
        {
          kind: 'astuce',
          title: 'Enrichir ses rédactions',
          content:
            'Choisir des adjectifs précis (bienveillant, apaisé, respectueux, courageux) évite de répéter « gentil » ou « bien » !',
        },
      ],
    },
    exercises: [
      {
        id: 'gram-4-ex-1',
        type: 'identification',
        title: 'Repérer les adjectifs qualificatifs',
        instruction: 'Clique sur tous les adjectifs qualificatifs dans chaque phrase.',
        difficulty: 1,
        sentences: [
          {
            id: 's1',
            prompt: 'Clique sur les 2 adjectifs :',
            tokens: ['Un', 'petit', 'mot', 'gentil', 'suffit', 'souvent.'],
            targetIndices: [1, 3],
            explanation: '« petit » et « gentil » qualifient le nom « mot ».',
          },
          {
            id: 's2',
            prompt: 'Clique sur les 2 adjectifs :',
            tokens: ['Les', 'élèves', 'courageux', 'défendent', 'les', 'camarades', 'isolés.'],
            targetIndices: [2, 6],
            explanation: '« courageux » qualifie « élèves » et « isolés » qualifie « camarades ».',
          },
          {
            id: 's3',
            prompt: 'Clique sur l’adjectif :',
            tokens: ['Après', 'la', 'discussion,', 'Léo', 'paraît', 'soulagé.'],
            targetIndices: [5],
            explanation: '« soulagé » qualifie « Léo » après le verbe d’état « paraît ».',
          },
        ],
      },
      {
        id: 'gram-4-ex-2',
        type: 'association',
        title: 'Associer chaque nom à un adjectif bien accordé',
        instruction: 'Relie chaque groupe nominal à l’adjectif qui s’accorde correctement avec lui.',
        difficulty: 1,
        leftHeader: 'Nom / GN',
        rightHeader: 'Adjectif accordé',
        pairs: [
          { id: 'p1', left: 'une élève', right: 'courageuse', explanation: 'Féminin singulier → courageuse.' },
          { id: 'p2', left: 'des paroles', right: 'bienveillantes', explanation: 'Féminin pluriel → bienveillantes.' },
          { id: 'p3', left: 'un accueil', right: 'chaleureux', explanation: 'Masculin singulier → chaleureux.' },
          { id: 'p4', left: 'des témoins', right: 'solidaires', explanation: 'Masculin pluriel → solidaires.' },
        ],
      },
      {
        id: 'gram-4-ex-3',
        type: 'qcm',
        title: 'Adjectif ou autre classe grammaticale ?',
        instruction: 'Indique la nature du mot entre guillemets dans chaque phrase.',
        difficulty: 2,
        questions: [
          {
            id: 'q1',
            prompt: 'Dans « Le calme revient dans la cour », quelle est la classe de « calme » ?',
            options: ['Un adjectif', 'Un nom commun', 'Un verbe'],
            correctIndex: 1,
            explanation: 'Précédé du déterminant « Le », « calme » est ici un nom commun.',
          },
          {
            id: 'q2',
            prompt: 'Dans « Une voix calme apaise la dispute », quelle est la classe de « calme » ?',
            options: ['Un adjectif', 'Un nom commun', 'Un adverbe'],
            correctIndex: 0,
            explanation: 'Il qualifie le nom « voix » : c’est un adjectif.',
          },
          {
            id: 'q3',
            prompt: 'Dans « Elle calme les esprits », quelle est la classe de « calme » ?',
            options: ['Un adjectif', 'Un nom', 'Un verbe conjugué'],
            correctIndex: 2,
            explanation: 'Précédé du sujet « Elle », c’est le verbe calmer conjugué au présent.',
          },
        ],
      },
      {
        id: 'gram-4-ex-4',
        type: 'texte_trous',
        title: 'Trouver l’adjectif de la même famille',
        instruction: 'Complète chaque phrase avec l’adjectif qui correspond au nom indiqué.',
        difficulty: 2,
        mode: 'input',
        items: [
          {
            id: 't1',
            before: 'Un élève qui fait preuve de respect est un élève ',
            after: '.',
            hint: 'Famille de « respect » (masculin singulier)',
            acceptedAnswers: ['respectueux'],
            explanation: 'De « respect », on forme l’adjectif « respectueux ».',
          },
          {
            id: 't2',
            before: 'Une classe où règne la solidarité est une classe ',
            after: '.',
            hint: 'Famille de « solidarité »',
            acceptedAnswers: ['solidaire'],
            explanation: 'De « solidarité », on forme l’adjectif « solidaire ».',
          },
          {
            id: 't3',
            before: 'Un camarade qui montre du courage est un camarade ',
            after: '.',
            hint: 'Famille de « courage » (masculin singulier)',
            acceptedAnswers: ['courageux'],
            explanation: 'De « courage », on forme l’adjectif « courageux ».',
          },
        ],
      },
      {
        id: 'gram-4-ex-5',
        type: 'classement',
        title: 'Classer les mots : noms, adjectifs ou adverbes',
        instruction: 'Range chaque mot dans sa vraie classe grammaticale.',
        difficulty: 3,
        categories: [
          { id: 'nom', label: 'Nom' },
          { id: 'adj', label: 'Adjectif' },
          { id: 'adv', label: 'Adverbe' },
        ],
        items: [
          { id: 'c1', text: 'généreux', categoryId: 'adj', explanation: 'Qualifie un nom (un ami généreux).' },
          { id: 'c2', text: 'amitié', categoryId: 'nom', explanation: 'Nom commun féminin (l’amitié).' },
          { id: 'c3', text: 'patiemment', categoryId: 'adv', explanation: 'Adverbe invariable en -ment.' },
          { id: 'c4', text: 'respectueuse', categoryId: 'adj', explanation: 'Adjectif au féminin singulier.' },
          { id: 'c5', text: 'entraide', categoryId: 'nom', explanation: 'Nom commun féminin (l’entraide).' },
          { id: 'c6', text: 'toujours', categoryId: 'adv', explanation: 'Adverbe de temps invariable.' },
        ],
      },
    ],
  },
  {
    id: 'gram-5',
    domainId: 'grammaire',
    numberLabel: '5',
    sectionTitle: 'Les classes grammaticales',
    title: 'Les prépositions',
    shortDescription:
      'Reconnaître les prépositions (à, de, par, pour, sans, avec, dans, sur…) et comprendre comment elles relient les mots.',
    badge: {
      id: 'badge-gram-5',
      title: 'Pont des Prépositions',
      subtitle: 'Les prépositions maîtrisées',
      icon: 'bridge',
    },
    lesson: {
      introSituation: {
        contextLabel: 'Dans le couloir · Relier les idées',
        text: '« Adam marche avec son ami vers la bibliothèque pour choisir un livre sur la solidarité. »',
        observation:
          'Les petits mots « avec », « vers », « pour » et « sur » sont invariables : ils servent de ponts pour introduire un complément.',
      },
      sections: [
        {
          heading: '1. Qu’est-ce qu’une préposition ?',
          explanation:
            'La préposition est un mot invariable qui introduit un groupe nominal, un pronom ou un verbe à l’infinitif. Elle crée un lien de sens (lieu, temps, manière, but, accompagnement) :',
          bullets: [
            'Phrase mnémotechnique célèbre : « Adam part pour Anvers avec deux cents sous, entre derrière chez Decontre » → à, dans, par, pour, en, vers, avec, de, sans, sous, entre, derrière, chez, contre.',
            'Il existe aussi des locutions prépositives en plusieurs mots : à côté de, grâce à, près de, au lieu de.',
          ],
        },
        {
          heading: '2. Ce que la préposition introduit',
          explanation:
            'En CM2, repérer les prépositions est indispensable pour reconnaître les compléments du nom, les COI et les compléments circonstanciels :',
          examples: [
            { sentence: 'un geste d’amitié', highlight: 'd’ (de)', note: 'Introduit un complément du nom.' },
            { sentence: 'Il parle à sa maîtresse.', highlight: 'à', note: 'Introduit un COI.' },
            { sentence: 'Nous jouons dans la cour.', highlight: 'dans', note: 'Introduit un CC de lieu.' },
          ],
        },
      ],
      visual: {
        type: 'table',
        title: 'Les prépositions les plus utilisées en CM2',
        headers: ['Sens exprimé', 'Prépositions', 'Exemple'],
        rows: [
          ['Lieu', 'dans, sur, sous, chez, vers, entre', 'Il s’assoit près de son camarade.'],
          ['Temps', 'avant, après, pendant, depuis', 'Pendant la récréation, nous jouons.'],
          ['Manière / lien', 'avec, sans, par, de, à', 'Elle répond sans colère.'],
          ['But / opposition', 'pour, contre', 'Tous unis contre le harcèlement.'],
        ],
      },
      callouts: [
        {
          kind: 'retenir',
          title: 'À retenir',
          content:
            'Après une préposition (pour, sans, à, de…), un verbe est TOUJOURS à l’infinitif : « pour aider », « sans blesser », « avant de parler ».',
        },
        {
          kind: 'astuce',
          title: 'Préposition invariable',
          content:
            'Une préposition ne change jamais d’orthographe : « avec », « sans », « dans », « pour », « chez » restent toujours identiques.',
        },
      ],
    },
    exercises: [
      {
        id: 'gram-5-ex-1',
        type: 'identification',
        title: 'Repérer les prépositions',
        instruction: 'Clique sur les prépositions dans chaque phrase.',
        difficulty: 1,
        sentences: [
          {
            id: 's1',
            prompt: 'Clique sur les 2 prépositions :',
            tokens: ['Nora', 'joue', 'avec', 'Léo', 'dans', 'la', 'cour.'],
            targetIndices: [2, 4],
            explanation: '« avec » et « dans » sont deux prépositions invariables.',
          },
          {
            id: 's2',
            prompt: 'Clique sur les 2 prépositions :',
            tokens: ['Nous', 'agissons', 'pour', 'le', 'respect', 'sans', 'moquerie.'],
            targetIndices: [2, 5],
            explanation: '« pour » (but) et « sans » (manière) sont des prépositions.',
          },
          {
            id: 's3',
            prompt: 'Clique sur les 2 prépositions :',
            tokens: ['Elle', 'parle', 'à', 'son', 'enseignant', 'après', 'la', 'classe.'],
            targetIndices: [2, 5],
            explanation: '« à » et « après » sont des prépositions.',
          },
        ],
      },
      {
        id: 'gram-5-ex-2',
        type: 'texte_trous',
        title: 'Choisir la préposition adaptée au sens',
        instruction: 'Complète chaque phrase avec la préposition qui convient.',
        difficulty: 1,
        mode: 'choices',
        items: [
          {
            id: 't1',
            before: 'Tous les élèves s’engagent ',
            after: ' le harcèlement scolaire.',
            choices: ['contre', 'chez', 'sous'],
            acceptedAnswers: ['contre'],
            explanation: '« contre » exprime l’opposition.',
          },
          {
            id: 't2',
            before: 'Il écoute son camarade ',
            after: ' lui couper la parole.',
            choices: ['vers', 'sans', 'sur'],
            acceptedAnswers: ['sans'],
            explanation: '« sans » + infinitif indique la manière.',
          },
          {
            id: 't3',
            before: '',
            after: ' la récréation, nous invitons le nouvel élève.',
            choices: ['Pendant', 'Chez', 'Par'],
            acceptedAnswers: ['Pendant'],
            explanation: '« Pendant » indique le moment (temps).',
          },
          {
            id: 't4',
            before: 'Elle s’approche ',
            after: ' son ami pour le réconforter.',
            choices: ['de', 'dans', 'par'],
            acceptedAnswers: ['de'],
            explanation: 'On dit « s’approcher de quelqu’un ».',
          },
        ],
      },
      {
        id: 'gram-5-ex-3',
        type: 'association',
        title: 'Relier chaque préposition au sens qu’elle exprime',
        instruction: 'Associe chaque groupe prépositionnel à l’idée qu’il introduit.',
        difficulty: 2,
        leftHeader: 'Groupe avec préposition',
        rightHeader: 'Sens exprimé',
        pairs: [
          { id: 'p1', left: 'pour aider un ami', right: 'Le but', explanation: '« pour » introduit le but de l’action.' },
          { id: 'p2', left: 'sous le préau', right: 'Le lieu', explanation: '« sous » situe dans l’espace.' },
          { id: 'p3', left: 'depuis ce matin', right: 'Le temps', explanation: '« depuis » situe dans la durée.' },
          { id: 'p4', left: 'avec douceur', right: 'La manière', explanation: '« avec douceur » explique comment.' },
        ],
      },
      {
        id: 'gram-5-ex-4',
        type: 'vrai_faux',
        title: 'Vrai ou faux sur les prépositions',
        instruction: 'Vérifie tes connaissances sur les prépositions.',
        difficulty: 2,
        items: [
          {
            id: 'vf1',
            statement: 'Après la préposition « pour », un verbe s’écrit toujours à l’infinitif.',
            isTrue: true,
            explanation: 'Vrai ! Ex. : « pour rassurer », « pour défendre ».',
          },
          {
            id: 'vf2',
            statement: 'La préposition « avec » prend un -s quand le nom qui suit est au pluriel.',
            isTrue: false,
            explanation: 'Faux ! Toutes les prépositions sont invariables.',
          },
          {
            id: 'vf3',
            statement: 'Dans « un cahier de classe », « de » est une préposition.',
            isTrue: true,
            explanation: 'Vrai ! Elle relie le nom « cahier » à son complément « classe ».',
          },
          {
            id: 'vf4',
            statement: 'Dans « Il a parlé à sa mère », « a » et « à » sont tous les deux des prépositions.',
            isTrue: false,
            explanation: 'Faux ! « a » sans accent est le verbe avoir ; seul « à » avec accent est une préposition.',
          },
        ],
      },
      {
        id: 'gram-5-ex-5',
        type: 'classement',
        title: 'Préposition, article ou adverbe ?',
        instruction: 'Distingue bien la classe grammaticale de chacun de ces petits mots.',
        difficulty: 3,
        categories: [
          { id: 'prep', label: 'Préposition' },
          { id: 'art', label: 'Article' },
          { id: 'adv', label: 'Adverbe' },
        ],
        items: [
          { id: 'c1', text: 'dans', categoryId: 'prep', explanation: 'Préposition de lieu.' },
          { id: 'c2', text: 'une', categoryId: 'art', explanation: 'Article indéfini féminin.' },
          { id: 'c3', text: 'calmement', categoryId: 'adv', explanation: 'Adverbe de manière.' },
          { id: 'c4', text: 'sans', categoryId: 'prep', explanation: 'Préposition invariable.' },
          { id: 'c5', text: 'les', categoryId: 'art', explanation: 'Article défini pluriel.' },
          { id: 'c6', text: 'toujours', categoryId: 'adv', explanation: 'Adverbe de temps.' },
        ],
      },
    ],
  },
];
