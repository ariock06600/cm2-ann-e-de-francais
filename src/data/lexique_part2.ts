import type { ChapterDefinition } from '../types/curriculum';

export const LEXIQUE_PART2: ChapterDefinition[] = [
  {
    id: 'lex-53',
    domainId: 'lexique',
    numberLabel: '53',
    sectionTitle: 'La dérivation',
    title: 'Les préfixes',
    shortDescription:
      'Identifier les préfixes placés devant le radical (re-, in-/im-, dé-/dés-, pré-, anti-, co-, mal-) et comprendre comment ils modifient le sens du mot.',
    badge: {
      id: 'badge-lex-53',
      title: 'Expert des Préfixes',
      subtitle: 'Les préfixes maîtrisés',
      icon: 'leaf',
    },
    lesson: {
      introSituation: {
        contextLabel: 'Un petit morceau devant le mot !',
        text: '« Coopérer, réconforter, prévenir, anti-harcèlement, injuste : le préfixe placé DEVANT le radical transforme le sens du mot ! »',
        observation:
          'Le préfixe ne change presque jamais la classe grammaticale du mot (juste → injuste restent des adjectifs), mais il en change profondément le sens !',
      },
      sections: [
        {
          heading: '1. Les grands préfixes à connaître en CM2',
          explanation: 'Chaque préfixe porte un sens précis :',
          bullets: [
            'Contraire / négation : in-, im-, il-, ir- (injuste, impoli, irrespectueux) · dé-/dés- (désaccord) · mal- (malveillant).',
            'Répétition : re-, ré-, r- (redire, réconcilier, rassembler).',
            'Ensemble / avec : co-, com-, con-, entre- (coopérer, s’entraider).',
            'Avant / contre / au-dessus : pré- (prévenir = avertir avant), anti- (anti-harcèlement), sur- (surmonter).',
          ],
        },
        {
          heading: '2. Attention : le préfixe ne change pas la nature du mot',
          explanation: '« faire » (verbe) → « refaire » (verbe) ; « honnête » (adjectif) → « malhonnête » (adjectif).',
        },
      ],
      visual: {
        type: 'table',
        title: 'Les préfixes les plus fréquents et leur sens',
        headers: ['Préfixe', 'Sens', 'Exemples'],
        rows: [
          ['in- / im- / ir- / dé- / mal-', 'Contraire', 'injuste, impoli, irrespect, malveillant'],
          ['re- / ré-', 'À nouveau', 'réconcilier, recommencer, rassurer'],
          ['co- / entre-', 'Ensemble / l’un l’autre', 'coopérer, coéquipier, s’entraider'],
          ['pré- / anti-', 'Avant / contre', 'prévenir, anticiper, anti-moquerie'],
        ],
      },
      callouts: [
        { kind: 'retenir', title: 'À retenir', content: '« s’entraider » = préfixe « entre- » (les uns les autres) + « aider » !' },
        { kind: 'astuce', title: 'Attention aux faux préfixes !', content: 'Dans « regarder » ou « repos », « re- » ne signifie pas « à nouveau » ; mais dans « relire » ou « redire », oui !' },
      ],
    },
    exercises: [
      {
        id: 'lex-53-ex-1',
        type: 'association',
        title: 'Associer chaque préfixe à son sens',
        instruction: 'Relie chaque préfixe au sens qu’il apporte au mot.',
        difficulty: 1,
        leftHeader: 'Préfixe',
        rightHeader: 'Sens',
        pairs: [
          { id: 'p1', left: 'co- (coéquipier, coopérer)', right: 'avec, ensemble', explanation: 'Coopérer = agir ensemble.' },
          { id: 'p2', left: 're- (reconstruire, redire)', right: 'à nouveau', explanation: 'Faire une deuxième fois.' },
          { id: 'p3', left: 'pré- (prévenir, prévoir)', right: 'avant', explanation: 'Voir ou avertir avant.' },
          { id: 'p4', left: 'mal- (malveillant, maladroit)', right: 'mal, contraire', explanation: 'Sens négatif.' },
        ],
      },
      {
        id: 'lex-53-ex-2',
        type: 'texte_trous',
        title: 'Construire un mot à l’aide d’un préfixe',
        instruction: 'Ajoute le bon préfixe au mot entre parenthèses.',
        difficulty: 1,
        mode: 'input',
        items: [
          { id: 't1', before: 'En classe, nous aimons ', after: ' (opérer → agir ensemble).', hint: 'Préfixe co-', acceptedAnswers: ['coopérer'], explanation: 'co + opérer = coopérer.' },
          { id: 't2', before: 'Un ', after: ' (équipier → partenaire de la même équipe) encourage ses amis.', hint: 'Préfixe co-', acceptedAnswers: ['coéquipier'], explanation: 'co + équipier = coéquipier.' },
          { id: 't3', before: 'Les deux enfants ont décidé de se ', after: ' (parler à nouveau).', hint: 'Préfixe re-', acceptedAnswers: ['reparler'], explanation: 're + parler = reparler.' },
          { id: 't4', before: 'Il est ', after: ' (tolérable → qu’on ne peut tolérer) de harceler un élève.', hint: 'Préfixe in-', acceptedAnswers: ['intolérable'], explanation: 'in + tolérable = intolérable.' },
        ],
      },
      {
        id: 'lex-53-ex-3',
        type: 'classement',
        title: 'Sens contraire ou répétition ?',
        instruction: 'Classe chaque mot selon le sens de son préfixe.',
        difficulty: 2,
        categories: [
          { id: 'cont', label: 'Préfixe de sens contraire' },
          { id: 'rep', label: 'Préfixe de répétition (à nouveau)' },
        ],
        items: [
          { id: 'c1', text: 'recommencer', categoryId: 'rep', explanation: 'Commencer à nouveau.' },
          { id: 'c2', text: 'désapprouver', categoryId: 'cont', explanation: 'Ne pas approuver.' },
          { id: 'c3', text: 'redonner', categoryId: 'rep', explanation: 'Donner à nouveau.' },
          { id: 'c4', text: 'incapable', categoryId: 'cont', explanation: 'Contraire de capable.' },
          { id: 'c5', text: 'réinventer', categoryId: 'rep', explanation: 'Inventer à nouveau.' },
          { id: 'c6', text: 'irrespectueux', categoryId: 'cont', explanation: 'Contraire de respectueux.' },
        ],
      },
      {
        id: 'lex-53-ex-4',
        type: 'qcm',
        title: 'Deviner le sens d’un mot grâce à son préfixe',
        instruction: 'Analyse le préfixe pour trouver la bonne définition.',
        difficulty: 2,
        questions: [
          { id: 'q1', prompt: 'Que signifie le mot « surmonter » (préfixe sur- + monter) ?', options: ['Descendre en dessous', 'Passer au-dessus d’une difficulté', 'Oublier'], correctIndex: 1, explanation: '« sur- » signifie au-dessus → réussir à dépasser un obstacle.' },
          { id: 'q2', prompt: 'Que signifie « prévenir » un adulte ?', options: ['Venir après la fin', 'Avertir avant que la situation ne s’aggrave', 'Ne rien dire'], correctIndex: 1, explanation: '« pré- » signifie avant.' },
          { id: 'q3', prompt: 'Dans « s’entraider », que signifie « entre- » ?', options: ['S’aider les uns les autres', 'Entrer dans la classe', 'Rester seul'], correctIndex: 0, explanation: '« entre- » marque la réciprocité.' },
        ],
      },
      {
        id: 'lex-53-ex-5',
        type: 'vrai_faux',
        title: 'Vrai ou faux sur les préfixes',
        instruction: 'Vérifie tes connaissances.',
        difficulty: 3,
        items: [
          { id: 'vf1', statement: 'Un préfixe se place toujours APRÈS le radical.', isTrue: false, explanation: 'Faux ! « pré- » signifie avant : le préfixe est placé DEVANT le radical.' },
          { id: 'vf2', statement: 'Un même mot peut contenir à la fois un préfixe et un suffixe (ex. : in-tolér-able).', isTrue: true, explanation: 'Vrai ! Préfixe in- + radical tolér- + suffixe -able.' },
          { id: 'vf3', statement: 'Le préfixe change rarement la classe grammaticale d’un mot.', isTrue: true, explanation: 'Vrai !' },
        ],
      },
    ],
  },
  {
    id: 'lex-54',
    domainId: 'lexique',
    numberLabel: '54',
    sectionTitle: 'La dérivation',
    title: 'Les suffixes',
    shortDescription:
      'Reconnaître les suffixes placés après le radical (-tion, -ment, -age, -eur/-trice, -able, -eux, -ette) et comprendre comment ils changent souvent la classe grammaticale.',
    badge: {
      id: 'badge-lex-54',
      title: 'Artisan des Suffixes',
      subtitle: 'Les suffixes maîtrisés',
      icon: 'spark',
    },
    lesson: {
      introSituation: {
        contextLabel: 'Un petit morceau après le radical !',
        text: '« Calme → calmement (adverbe). Partager → partage. Respecter → respectueux (adjectif). Médier → médiation (nom) et médiateur (personne). »',
        observation:
          'Contrairement au préfixe, le suffixe placé APRÈS le radical change très souvent la classe grammaticale du mot !',
      },
      sections: [
        {
          heading: '1. Les grands suffixes et ce qu’ils fabriquent',
          explanation: 'Observe la classe grammaticale créée par chaque suffixe :',
          bullets: [
            'Former des NOMS d’action ou de qualité : -tion / -ation (médiation), -ment (encouragement), -té (solidarité), -esse (gentillesse).',
            'Former des NOMS de personnes : -eur / -euse (joueur), -teur / -trice (médiateur, protectrice), -ier / -ière (écolier).',
            'Former des ADJECTIFS : -able / -ible (acceptable, sensible), -eux / -euse (courageux, respectueux).',
            'Former des ADVERBES : -ment (calmement, doucement).',
          ],
        },
        {
          heading: '2. Des suffixes qui nuancent la taille (diminutifs)',
          explanation: 'Les suffixes -et / -ette / -on forment des diminutifs affectueux ou petits : maison → maisonnette, ours → ourson, fille → fillette.',
        },
      ],
      visual: {
        type: 'table',
        title: 'Les suffixes et la classe grammaticale qu’ils créent',
        headers: ['Suffixe', 'Classe créée', 'Exemples'],
        rows: [
          ['-tion / -ment / -té / -esse', 'Nom', 'médiation, encouragement, amitié, sagesse'],
          ['-eur / -teur / -trice', 'Nom (personne)', 'défenseur, médiateur, protectrice'],
          ['-able / -eux / -if', 'Adjectif', 'respectable, courageux, attentif'],
          ['-ment (sur adjectif)', 'Adverbe', 'calmement, gentiment, solidairement'],
        ],
      },
      callouts: [
        { kind: 'retenir', title: 'À retenir', content: 'Le suffixe se place APRÈS le radical et permet de passer d’un verbe à un nom (encourager → encouragement) ou d’un nom à un adjectif (courage → courageux) !' },
        { kind: 'astuce', title: 'Sens du suffixe -able / -ible', content: 'Il signifie « qu’on peut… » : « acceptable » = qu’on peut accepter ; « inacceptable » = qu’on ne peut pas accepter !' },
      ],
    },
    exercises: [
      {
        id: 'lex-54-ex-1',
        type: 'association',
        title: 'Relier chaque suffixe à son rôle',
        instruction: 'Associe chaque suffixe au type de mot qu’il permet de former.',
        difficulty: 1,
        leftHeader: 'Suffixe',
        rightHeader: 'Ce qu’il forme',
        pairs: [
          { id: 'p1', left: '-able (respectable, acceptable)', right: 'un adjectif (« qu’on peut… »)', explanation: 'Respectable = qui mérite d’être respecté.' },
          { id: 'p2', left: '-teur / -trice (médiateur)', right: 'un nom de personne qui agit', explanation: 'Celui ou celle qui fait la médiation.' },
          { id: 'p3', left: '-tion (réconciliation)', right: 'un nom d’action', explanation: 'L’action de se réconcilier.' },
          { id: 'p4', left: '-ment (doucement)', right: 'un adverbe de manière', explanation: 'Indique la manière d’agir.' },
        ],
      },
      {
        id: 'lex-54-ex-2',
        type: 'texte_trous',
        title: 'Former des noms d’action avec un suffixe',
        instruction: 'Transforme chaque verbe en nom grâce au suffixe adapté (-tion, -ment, -age).',
        difficulty: 1,
        mode: 'input',
        items: [
          { id: 't1', before: 'Encourager → un ', after: '.', hint: 'Suffixe -ment', acceptedAnswers: ['encouragement'], explanation: 'encourager → encouragement.' },
          { id: 't2', before: 'Coopérer → la ', after: '.', hint: 'Suffixe -ation', acceptedAnswers: ['coopération'], explanation: 'coopérer → coopération.' },
          { id: 't3', before: 'Harceler → le ', after: '.', hint: 'Suffixe -ment (avec è)', acceptedAnswers: ['harcèlement'], explanation: 'harceler → harcèlement.' },
          { id: 't4', before: 'Partager → le ', after: '.', hint: 'Nom masculin', acceptedAnswers: ['partage'], explanation: 'partager → partage.' },
        ],
      },
      {
        id: 'lex-54-ex-3',
        type: 'classement',
        title: 'Nom, adjectif ou adverbe ? Observe le suffixe !',
        instruction: 'Classe chaque mot dérivé selon la classe grammaticale indiquée par son suffixe.',
        difficulty: 2,
        categories: [
          { id: 'nom', label: 'Nom' },
          { id: 'adj', label: 'Adjectif' },
          { id: 'adv', label: 'Adverbe' },
        ],
        items: [
          { id: 'c1', text: 'gentillesse', categoryId: 'nom', explanation: 'Suffixe -esse → nom féminin.' },
          { id: 'c2', text: 'chaleureux', categoryId: 'adj', explanation: 'Suffixe -eux → adjectif.' },
          { id: 'c3', text: 'poliment', categoryId: 'adv', explanation: 'Suffixe -ment sur adjectif → adverbe.' },
          { id: 'c4', text: 'défenseur', categoryId: 'nom', explanation: 'Suffixe -eur → nom de personne.' },
          { id: 'c5', text: 'admirable', categoryId: 'adj', explanation: 'Suffixe -able → adjectif.' },
          { id: 'c6', text: 'patiemment', categoryId: 'adv', explanation: 'Suffixe -emment → adverbe.' },
        ],
      },
      {
        id: 'lex-54-ex-4',
        type: 'qcm',
        title: 'Analyser la construction d’un mot',
        instruction: 'Décompose correctement chaque mot (préfixe + radical + suffixe).',
        difficulty: 2,
        questions: [
          { id: 'q1', prompt: 'Quel est le suffixe dans le mot « inacceptable » ?', options: ['in-', 'accept', '-able'], correctIndex: 2, explanation: 'in- (préfixe) + accept (radical) + -able (suffixe).' },
          { id: 'q2', prompt: 'Quel est le suffixe dans « gentillesse » ?', options: ['genti-', '-esse', '-ll-'], correctIndex: 1, explanation: 'Suffixe -esse qui forme un nom de qualité.' },
          { id: 'q3', prompt: 'Que signifie le mot « réconfortant » grâce à son suffixe -ant ?', options: ['Qui apporte du réconfort', 'Sans réconfort', 'Petit réconfort'], correctIndex: 0, explanation: 'Adjectif signifiant « qui réconforte ».' },
        ],
      },
      {
        id: 'lex-54-ex-5',
        type: 'vrai_faux',
        title: 'Vrai ou faux sur les suffixes',
        instruction: 'Indique si chaque affirmation est vraie ou fausse.',
        difficulty: 3,
        items: [
          { id: 'vf1', statement: 'Le suffixe -ment sert uniquement à former des adverbes.', isTrue: false, explanation: 'Faux ! Il forme aussi des NOMS à partir de verbes (ex. : encouragement, applaudissement).' },
          { id: 'vf2', statement: 'Dans « écolière », le suffixe est -ière.', isTrue: true, explanation: 'Vrai ! Radical écol- + suffixe -ière.' },
          { id: 'vf3', statement: 'Un suffixe permet souvent de changer la classe grammaticale d’un mot.', isTrue: true, explanation: 'Vrai !' },
        ],
      },
    ],
  },
  {
    id: 'lex-55',
    domainId: 'lexique',
    numberLabel: '55',
    sectionTitle: 'La dérivation',
    title: 'Construction de deux arbres-outils — Rédaction d’un récit biographique',
    shortDescription:
      'Construire deux arbres-outils (parcours de vie + qualités humaines) avec préfixes et suffixes pour rédiger un court récit biographique inspirant.',
    badge: {
      id: 'badge-lex-55',
      title: 'Biographe Engagé',
      subtitle: 'Arbres-outils biographiques maîtrisés',
      icon: 'book',
    },
    lesson: {
      introSituation: {
        contextLabel: 'Atelier deux arbres-outils · Récit biographique',
        text: '« Enfant, Ruby Bridges a affronté des moqueries avec un courage admirable. Devenue adulte, elle s’est engagée pour l’égalité à l’école. »',
        observation:
          'Une biographie raconte la vie vraie d’une personne marquante (un scientifique, un sportif, un défenseur des droits). Deux arbres-outils aident à parler à la fois de son PARCOURS et de ses QUALITÉS !',
      },
      sections: [
        {
          heading: '1. Arbre-outil n°1 : les étapes d’une vie',
          explanation: 'Naître, grandir, étudier, découvrir, s’engager, surmonter, accomplir, inspirer (avec des repères de temps : dans son enfance, plus tard, à l’âge de…).',
        },
        {
          heading: '2. Arbre-outil n°2 : les qualités et engagements (dérivation)',
          explanation: 'Persévérance / persévérant · générosité / généreux · détermination / déterminé · tolérance / tolérant · injustice / juste.',
        },
      ],
      visual: {
        type: 'word_tree',
        title: 'Arbres-outils : raconter la vie d’une personne inspirante',
        root: 'Récit biographique',
        rootLabel: 'Deux axes complémentaires',
        branches: [
          { word: 'Arbre 1 · Étapes', detail: 'enfance, naissance, parcours, réussite, engagement' },
          { word: 'Arbre 1 · Verbes', detail: 'grandir, persévérer, défendre, inventer, inspirer' },
          { word: 'Arbre 2 · Qualités', detail: 'admirable, persévérant, tolérant, juste, audacieux' },
          { word: 'Arbre 2 · Repères', detail: 'très jeune, quelques années plus tard, toute sa vie' },
        ],
      },
      callouts: [
        { kind: 'retenir', title: 'À retenir', content: '« Biographie » vient du grec bios (vie) et graphein (écrire) : c’est le récit de la vie d’une personne réelle !' },
        { kind: 'astuce', title: 'Employer la 3e personne', content: 'Une biographie s’écrit à la 3e personne (il / elle), au passé (passé composé ou passé simple + imparfait).' },
      ],
    },
    exercises: [
      {
        id: 'lex-55-ex-1',
        type: 'classement',
        title: 'Remplir les deux arbres-outils biographiques',
        instruction: 'Range chaque mot dans l’arbre 1 (Parcours) ou l’arbre 2 (Qualités humaines).',
        difficulty: 1,
        categories: [
          { id: 'parcours', label: 'Arbre 1 : Parcours & étapes' },
          { id: 'qualites', label: 'Arbre 2 : Qualités & valeurs' },
        ],
        items: [
          { id: 'c1', text: 'l’enfance', categoryId: 'parcours', explanation: 'Étape de la vie.' },
          { id: 'c2', text: 'la persévérance', categoryId: 'qualites', explanation: 'Qualité morale.' },
          { id: 'c3', text: 'étudier', categoryId: 'parcours', explanation: 'Action du parcours.' },
          { id: 'c4', text: 'admirable', categoryId: 'qualites', explanation: 'Adjectif de qualité.' },
          { id: 'c5', text: 'l’engagement', categoryId: 'qualites', explanation: 'Valeur morale.' },
          { id: 'c6', text: 'la naissance', categoryId: 'parcours', explanation: 'Début de la vie.' },
        ],
      },
      {
        id: 'lex-55-ex-2',
        type: 'association',
        title: 'Passer du nom de qualité à l’adjectif',
        instruction: 'Relie chaque qualité à son adjectif dérivé pour enrichir ton portrait.',
        difficulty: 1,
        leftHeader: 'Nom de qualité',
        rightHeader: 'Adjectif dérivé',
        pairs: [
          { id: 'p1', left: 'persévérance', right: 'persévérant', explanation: 'Qui ne renonce pas.' },
          { id: 'p2', left: 'audace', right: 'audacieux', explanation: 'Qui ose agir.' },
          { id: 'p3', left: 'détermination', right: 'déterminé', explanation: 'Qui a une volonté ferme.' },
          { id: 'p4', left: 'fraternité', right: 'fraternel', explanation: 'Qui agit en frère/sœur solidaire.' },
        ],
      },
      {
        id: 'lex-55-ex-3',
        type: 'texte_trous',
        title: 'Compléter une mini-biographie',
        instruction: 'Complète ce court portrait avec les mots des deux arbres-outils.',
        difficulty: 2,
        mode: 'choices',
        items: [
          { id: 't1', before: 'Dans son ', after: ', Rosa Parks a connu de graves injustices.', choices: ['enfance', 'admirable', 'inventer'], acceptedAnswers: ['enfance'], explanation: 'Repère de l’arbre 1 (Parcours).' },
          { id: 't2', before: 'Grâce à sa ', after: ', elle a défendu l’égalité sans violence.', choices: ['détermination', 'naissance', 'écolier'], acceptedAnswers: ['détermination'], explanation: 'Qualité de l’arbre 2.' },
          { id: 't3', before: 'Son courage ', after: ' encore aujourd’hui des millions d’enfants.', choices: ['inspire', 'étudie', 'naît'], acceptedAnswers: ['inspire'], explanation: 'Verbe précis : inspirer.' },
        ],
      },
      {
        id: 'lex-55-ex-4',
        type: 'ordre',
        title: 'Ordonner les étapes d’une biographie',
        instruction: 'Remets les phrases de cette courte biographie dans l’ordre chronologique.',
        difficulty: 2,
        items: [
          {
            id: 'o1',
            prompt: 'Ordre chronologique du parcours de Marie Curie :',
            correctOrder: ['Très jeune, Marie adore apprendre malgré les difficultés.', 'À 24 ans, elle vient étudier les sciences à Paris.', 'Après des années d’efforts, elle fait des découvertes majeures.', 'Aujourd’hui encore, son parcours inspire de nombreux chercheurs.'],
            explanation: 'Enfance → études → découvertes → héritage aujourd’hui.',
          },
          {
            id: 'o2',
            prompt: 'Ordre chronologique d’un parcours engagé :',
            correctOrder: ['Enfant, il observe des injustices dans son école.', 'Plus tard, il décide de devenir enseignant.', 'Toute sa vie, il encourage l’entraide entre élèves.', 'Ses anciens élèves se souviennent de sa bienveillance.'],
            explanation: 'Enfant → Plus tard → Toute sa vie → Souvenir.',
          },
          {
            id: 'o3',
            prompt: 'Ordre d’une présentation biographique :',
            correctOrder: ['Née en 1954, Ruby Bridges n’a que six ans lors de sa rentrée.', 'Malgré les moqueries, elle entre en classe avec dignité.', 'Sa maîtresse l’accueille chaleureusement chaque matin.', 'Devenue adulte, elle lutte contre le racisme et l’exclusion.'],
            explanation: 'Naissance/âge → épreuve → soutien → engagement adulte.',
          },
        ],
      },
      {
        id: 'lex-55-ex-5',
        type: 'ecriture_guidee',
        title: 'Atelier d’écriture : un court portrait biographique',
        instruction: 'Rédige 2 à 3 phrases biographiques sur une personne réelle ou inventée qui a défendu le respect et la solidarité.',
        difficulty: 3,
        scenario: 'Tu présentes pour le journal de l’école le parcours d’une personne admirée pour son courage et son engagement contre les injustices.',
        choiceSteps: [
          {
            id: 'st1',
            prompt: 'Étape 1 : À quelle personne écrit-on une biographie ?',
            options: [
              { label: 'À la 3e personne (il ou elle).', isAppropriate: true, feedback: 'Exact ! Une biographie raconte la vie d’une autre personne.' },
              { label: 'À la 2e personne (tu).', isAppropriate: false, feedback: 'Pour une biographie, on emploie la 3e personne (il / elle).' },
            ],
          },
          {
            id: 'st2',
            prompt: 'Étape 2 : Que faut-il associer dans ton portrait ?',
            options: [
              { label: 'Des repères de temps (enfance, plus tard) et des qualités précises.', isAppropriate: true, feedback: 'Bravo ! C’est tout l’intérêt de tes deux arbres-outils.' },
              { label: 'Uniquement une date sans rien expliquer.', isAppropriate: false, feedback: 'Explique aussi les actes et les qualités de la personne.' },
            ],
          },
        ],
        writingPrompt: 'Rédige un court portrait biographique (2-3 phrases) avec un repère de temps et une qualité de tes arbres-outils (enfance, plus tard, courage, persévérance, admirable, inspirer, défendre, égalité) :',
        starterChips: [
          'Dans son enfance, elle a surmonté',
          'des difficultés avec une persévérance admirable.',
          'Plus tard, elle a défendu l’égalité et le respect.',
          'Son parcours inspire aujourd’hui beaucoup d’élèves.',
        ],
        checks: [
          { id: 'c1', label: 'Commencer par une majuscule', type: 'capital_start', hint: 'N’oublie pas la majuscule.' },
          { id: 'c2', label: 'Terminer par un point', type: 'punctuation', hint: 'Ajoute un point final.' },
          { id: 'c3', label: 'Écrire au moins 12 mots', type: 'min_words', value: 12, hint: 'Écris au moins 12 mots.' },
          { id: 'c4', label: 'Utiliser un mot des arbres-outils biographiques', type: 'contains_any', value: ['enfance', 'plus tard', 'persévéran', 'admirable', 'inspir', 'défend', 'parcours', 'courage', 'égalité', 'engag'], hint: 'Ajoute un mot comme « enfance », « persévérance », « admirable » ou « inspirer ».' },
        ],
        modelExample: 'Dans son enfance, elle a affronté l’exclusion avec une persévérance admirable. Plus tard, elle a défendu le respect et l’égalité à l’école. Son parcours inspire encore aujourd’hui de nombreux enfants.',
      },
    ],
  },
  {
    id: 'lex-56',
    domainId: 'lexique',
    numberLabel: '56',
    sectionTitle: 'La polysémie',
    title: 'La polysémie : les différents sens d’un mot',
    shortDescription:
      'Comprendre qu’un même mot peut avoir plusieurs sens selon le contexte et distinguer sens propre (concret) et sens figuré (imagé).',
    badge: {
      id: 'badge-lex-56',
      title: 'Détective de la Polysémie',
      subtitle: 'Polysémie et sens figuré maîtrisés',
      icon: 'compass',
    },
    lesson: {
      introSituation: {
        contextLabel: 'Un seul mot, plusieurs sens !',
        text: '« Il tend la main à son ami tombé (sens propre) · Il tend la main au nouvel élève en l’invitant à jouer (sens figuré = l’aider). »',
        observation:
          'Beaucoup de mots français sont polysémiques (du grec poly = plusieurs) : seul le CONTEXTE de la phrase permet de connaître leur sens exact !',
      },
      sections: [
        {
          heading: '1. Lire le contexte pour comprendre un mot polysémique',
          explanation: 'Observe le mot « règle » dans trois phrases :',
          examples: [
            { sentence: 'Prête-moi ta règle pour tracer ce trait.', highlight: 'Instrument de géométrie' },
            { sentence: 'Nous respectons la règle de la classe.', highlight: 'Loi, consigne de vie' },
            { sentence: 'Elle applique la règle d’orthographe.', highlight: 'Principe grammatical' },
          ],
        },
        {
          heading: '2. Sens propre vs sens figuré',
          explanation:
            'Le sens propre est le sens premier, concret (« avoir le cœur qui bat vite »). Le sens figuré est un sens imagé (« avoir le cœur gros » = être triste ; « avoir bon cœur » = être généreux).',
        },
      ],
      visual: {
        type: 'comparison',
        title: 'Sens propre vs Sens figuré',
        columns: [
          { heading: 'Sens propre (concret)', subtitle: 'Sens premier, réel', examples: ['Briser un verre en verre', 'Une pièce froide en hiver', 'Porter un lourd cartable'], accent: 'teal' },
          { heading: 'Sens figuré (imagé)', subtitle: 'Image, expression', examples: ['Briser le silence', 'Un accueil froid (peu aimable)', 'Avoir un poids sur le cœur'], accent: 'magenta' },
        ],
      },
      callouts: [
        { kind: 'retenir', title: 'À retenir', content: 'Dans le dictionnaire, les différents sens d’un mot polysémique sont numérotés (1., 2., 3.) et « Fig. » indique le sens figuré !' },
        { kind: 'astuce', title: 'Comprendre les expressions', content: '« Prendre quelqu’un sous son aile » (sens figuré) signifie le protéger et le soutenir !' },
      ],
    },
    exercises: [
      {
        id: 'lex-56-ex-1',
        type: 'association',
        title: 'Les différents sens du mot « classe » et « cœur »',
        instruction: 'Relie chaque phrase au sens précis du mot en MAJUSCULES.',
        difficulty: 1,
        leftHeader: 'Phrase en contexte',
        rightHeader: 'Sens exact',
        pairs: [
          { id: 'p1', left: 'Paul a le CŒUR gros aujourd’hui.', right: 'Il est très triste (sens figuré)', explanation: 'Expression imagée de la tristesse.' },
          { id: 'p2', left: 'Après la course, son CŒUR bat fort.', right: 'L’organe dans la poitrine (sens propre)', explanation: 'Sens concret.' },
          { id: 'p3', left: 'Nous décorons notre CLASSE.', right: 'La salle où l’on travaille', explanation: 'Lieu.' },
          { id: 'p4', left: 'Toute la CLASSE applaudit Nora.', right: 'Le groupe d’élèves', explanation: 'Personnes.' },
        ],
      },
      {
        id: 'lex-56-ex-2',
        type: 'classement',
        title: 'Sens propre ou sens figuré ?',
        instruction: 'Classe chaque phrase selon que l’expression est employée au sens propre ou au sens figuré.',
        difficulty: 1,
        categories: [
          { id: 'propre', label: 'Sens propre (concret)' },
          { id: 'figure', label: 'Sens figuré (imagé)' },
        ],
        items: [
          { id: 'c1', text: 'Maya brise le silence pour défendre Paul.', categoryId: 'figure', explanation: 'On ne casse pas le silence : on ose parler.' },
          { id: 'c2', text: 'Il a brisé une assiette à la cantine.', categoryId: 'propre', explanation: 'Action concrète de casser.' },
          { id: 'c3', text: 'Ces paroles blessantes font mal au cœur.', categoryId: 'figure', explanation: 'Douleur morale (tristesse).' },
          { id: 'c4', text: 'Elle s’est blessée au genou en courant.', categoryId: 'propre', explanation: 'Blessure physique réelle.' },
          { id: 'c5', text: 'Nora est un vrai rayon de soleil.', categoryId: 'figure', explanation: 'Image pour dire qu’elle apporte de la joie.' },
          { id: 'c6', text: 'Un rayon de soleil éclaire le tableau.', categoryId: 'propre', explanation: 'Lumière réelle du soleil.' },
        ],
      },
      {
        id: 'lex-56-ex-3',
        type: 'qcm',
        title: 'Comprendre des expressions au sens figuré',
        instruction: 'Choisis la bonne explication de chaque expression imagée.',
        difficulty: 2,
        questions: [
          { id: 'q1', prompt: 'Que signifie « tendre la main à un camarade » ?', options: ['Lui proposer son aide et son amitié', 'Mesurer son bras', 'Lui demander un stylo'], correctIndex: 0, explanation: 'Sens figuré : offrir son soutien.' },
          { id: 'q2', prompt: 'Que signifie « briser la glace » avec un nouvel élève ?', options: ['Casser des glaçons', 'Mettre fin à la gêne pour commencer à discuter', 'Jouer dans la neige'], correctIndex: 1, explanation: 'Sens figuré : créer un premier contact chaleureux.' },
          { id: 'q3', prompt: 'Que signifie « mettre de l’eau dans son vin » ?', options: ['Préparer une boisson', 'Accepter de faire des efforts pour apaiser une dispute', 'Boire à la cantine'], correctIndex: 1, explanation: 'Sens figuré : modérer sa colère pour trouver un accord.' },
        ],
      },
      {
        id: 'lex-56-ex-4',
        type: 'texte_trous',
        title: 'Compléter avec le même mot polysémique',
        instruction: 'Trouve le SEUL mot français qui complète correctement les deux phrases !',
        difficulty: 2,
        mode: 'choices',
        items: [
          { id: 't1', before: '1) Il tourne la ', after: ' de son livre. / 2) Elle tourne la ___ après cette dispute.', choices: ['page', 'porte', 'règle'], acceptedAnswers: ['page'], explanation: 'Tourner la page : au sens propre (livre) et au sens figuré (passer à autre chose).' },
          { id: 't2', before: '1) Il range son ', after: ' de billes. / 2) Elle a un grand ___ d’amitié (ici : « cercle »).', choices: ['cercle', 'sac', 'crayon'], acceptedAnswers: ['cercle'], explanation: 'Cercle géométrique / cercle d’amis.' },
          { id: 't3', before: '1) Un ', after: ' chaud pour l’hiver. / 2) Il adopte un ___ calme pour discuter.', choices: ['ton', 'manteau', 'son'], acceptedAnswers: ['ton'], explanation: 'Un ton de couleur chaude / le ton de la voix.' },
        ],
      },
      {
        id: 'lex-56-ex-5',
        type: 'vrai_faux',
        title: 'Vrai ou faux sur la polysémie',
        instruction: 'Vérifie tes acquis.',
        difficulty: 3,
        items: [
          { id: 'vf1', statement: 'Un mot polysémique s’écrit toujours pareil mais possède plusieurs sens.', isTrue: true, explanation: 'Vrai !' },
          { id: 'vf2', statement: 'Dans « un accueil chaleureux », l’adjectif « chaleureux » est employé au sens figuré.', isTrue: true, explanation: 'Vrai ! Il signifie aimable et affectueux, pas une température.' },
          { id: 'vf3', statement: 'On peut connaître le sens d’un mot polysémique sans lire la phrase autour.', isTrue: false, explanation: 'Faux ! C’est le contexte qui indique quel sens est utilisé.' },
        ],
      },
    ],
  },
  {
    id: 'lex-57',
    domainId: 'lexique',
    numberLabel: '57',
    sectionTitle: 'La polysémie',
    title: 'Construction de deux arbres-outils — Rédaction d’un récit humoristique',
    shortDescription:
      'Construire deux arbres-outils (expressions imagées + réactions drôles) pour rédiger un récit humoristique jouant sur les mots sans jamais se moquer d’une personne.',
    badge: {
      id: 'badge-lex-57',
      title: 'Artiste de l’Humour Bienveillant',
      subtitle: 'Arbres-outils humour maîtrisés',
      icon: 'heart',
    },
    lesson: {
      introSituation: {
        contextLabel: 'Atelier deux arbres-outils · Rire AVEC, jamais CONTRE !',
        text: '« Le maître dit : “N’ayez pas peur de tomber dans les pommes !” Et le petit frère de Léo cherche aussitôt des pommes par terre ! »',
        observation:
          'L’humour bienveillant fait rire tout le monde grâce aux jeux de mots et aux quiproquos entre sens propre et sens figuré — sans jamais blesser ni humilier quelqu’un !',
      },
      sections: [
        {
          heading: '1. La règle d’or de l’humour respectueux',
          explanation:
            'Faire rire AVEC ses amis (quiproquos, jeux de mots, situations rigolotes) rapproche la classe. Se moquer d’un défaut ou d’une différence n’est PAS de l’humour : c’est blessant.',
        },
        {
          heading: '2. Deux arbres-outils pour écrire une scène drôle',
          explanation:
            'Arbre 1 : expressions polysémiques (avoir la tête dans les nuages, donner sa langue au chat, casser les pieds, avoir un chat dans la gorge). Arbre 2 : verbes et noms du rire bienveillant (sourire, pouffer, éclater de rire, quiproquo, farce).',
        },
      ],
      visual: {
        type: 'word_tree',
        title: 'Arbres-outils : le récit humoristique bienveillant',
        root: 'Récit humoristique',
        rootLabel: 'Jeux sur les sens des mots',
        branches: [
          { word: 'Arbre 1 · Expressions', detail: 'donner sa langue au chat, avoir un chat dans la gorge, couper la parole' },
          { word: 'Arbre 1 · Quiproquos', detail: 'malentendu, confusion, prendre au pied de la lettre' },
          { word: 'Arbre 2 · Rire', detail: 'sourire, glousser, éclater de rire, s’amuser' },
          { word: 'Arbre 2 · Adjectifs', detail: 'drôle, cocasse, malicieux, complice, joyeux' },
        ],
      },
      callouts: [
        { kind: 'retenir', title: 'À retenir', content: 'Un quiproquo humoristique naît souvent quand un personnage comprend au SENS PROPRE une expression dite au SENS FIGURÉ !' },
        { kind: 'astuce', title: 'Vérifier son humour', content: 'Pose-toi toujours la question : « Est-ce que TOUT le monde rit, y compris la personne dont on parle ? » Si oui, c’est de l’humour bienveillant !' },
      ],
    },
    exercises: [
      {
        id: 'lex-57-ex-1',
        type: 'association',
        title: 'Associer chaque expression drôle à son vrai sens figuré',
        instruction: 'Relie chaque expression imagée à sa signification.',
        difficulty: 1,
        leftHeader: 'Expression',
        rightHeader: 'Sens figuré',
        pairs: [
          { id: 'p1', left: 'avoir un chat dans la gorge', right: 'avoir la voix enrouée', explanation: 'Pas un vrai chat !' },
          { id: 'p2', left: 'donner sa langue au chat', right: 'renoncer à deviner une énigme', explanation: 'Demander la réponse.' },
          { id: 'p3', left: 'avoir la tête dans les nuages', right: 'être distrait, rêveur', explanation: 'Penser à autre chose.' },
          { id: 'p4', left: 'tomber des nues', right: 'être extrêmement surpris', explanation: 'Grande surprise.' },
        ],
      },
      {
        id: 'lex-57-ex-2',
        type: 'classement',
        title: 'Humour bienveillant ou moquerie blessante ?',
        instruction: 'Fais bien la différence entre faire rire ensemble et se moquer.',
        difficulty: 1,
        categories: [
          { id: 'humour', label: 'Humour bienveillant (on rit ensemble)' },
          { id: 'moquerie', label: 'Moquerie blessante (à éviter)' },
        ],
        items: [
          { id: 'c1', text: 'Inventer une devinette drôle sur les animaux.', categoryId: 'humour', explanation: 'Amuse tout le monde sans viser personne.' },
          { id: 'c2', text: 'Rire des lunettes ou des vêtements d’un camarade.', categoryId: 'moquerie', explanation: 'Cible une personne : c’est blessant.' },
          { id: 'c3', text: 'Faire un quiproquo rigolo sur « un chat dans la gorge ».', categoryId: 'humour', explanation: 'Jeu sur la langue française.' },
          { id: 'c4', text: 'Donner un surnom méchant à un élève timide.', categoryId: 'moquerie', explanation: 'C’est une forme de harcèlement.' },
          { id: 'c5', text: 'Raconter une petite maladresse qu’on a faite soi-même.', categoryId: 'humour', explanation: 'L’autodérision fait rire sans blesser.' },
          { id: 'c6', text: 'Imiter l’accent d’un nouvel élève pour faire rire les autres.', categoryId: 'moquerie', explanation: 'Humiliant et irrespectueux.' },
        ],
      },
      {
        id: 'lex-57-ex-3',
        type: 'texte_trous',
        title: 'Compléter une scène humoristique de quiproquo',
        instruction: 'Complète ce court passage drôle avec les mots des arbres-outils.',
        difficulty: 2,
        mode: 'choices',
        items: [
          { id: 't1', before: 'Léo toussote et dit qu’il a « un ', after: ' dans la gorge ».', choices: ['chat', 'cahier', 'ballon'], acceptedAnswers: ['chat'], explanation: 'Expression imagée : avoir un chat dans la gorge.' },
          { id: 't2', before: 'Sa petite sœur, prenant la phrase au sens propre, lui propose un bol de lait : quel ', after: ' !', choices: ['quiproquo', 'règlement', 'cartable'], acceptedAnswers: ['quiproquo'], explanation: 'Un quiproquo = un malentendu comique.' },
          { id: 't3', before: 'Toute la famille ', after: ' de bon cœur.', choices: ['éclata de rire', 'se fâcha', 'pleura'], acceptedAnswers: ['éclata de rire'], explanation: 'Rire complice et joyeux.' },
        ],
      },
      {
        id: 'lex-57-ex-4',
        type: 'qcm',
        title: 'Choisir le bon vocabulaire du rire',
        instruction: 'Distingue les nuances des verbes liés au rire.',
        difficulty: 2,
        questions: [
          { id: 'q1', prompt: 'Quel adjectif décrit une situation drôle et inattendue ?', options: ['cocasse', 'triste', 'sévère'], correctIndex: 0, explanation: '« cocasse » signifie plaisamment original, amusant.' },
          { id: 'q2', prompt: 'Quel verbe signifie « essayer de retenir un fou rire » ?', options: ['pouffer', 'gronder', 'murmurer'], correctIndex: 0, explanation: '« pouffer de rire » = laisser échapper un rire retenu.' },
          { id: 'q3', prompt: 'Que signifie « prendre une expression au pied de la lettre » ?', options: ['La comprendre au sens propre, mot à mot', 'La découper avec des ciseaux', 'La recopier'], correctIndex: 0, explanation: 'C’est le moteur classique des quiproquos drôles !' },
        ],
      },
      {
        id: 'lex-57-ex-5',
        type: 'ecriture_guidee',
        title: 'Atelier d’écriture : un petit quiproquo humoristique',
        instruction: 'Imagine 2 à 3 phrases drôles où un personnage prend au sens propre une expression imagée (sans aucune moquerie !).',
        difficulty: 3,
        scenario: 'Un personnage entend l’expression « donner sa langue au chat » ou « avoir la tête dans les nuages » et la comprend au sens propre, ce qui fait rire gentiment tout le groupe.',
        choiceSteps: [
          {
            id: 'st1',
            prompt: 'Étape 1 : Sur quoi repose le comique de ton récit ?',
            options: [
              { label: 'Un malentendu rigolo entre sens propre et sens figuré.', isAppropriate: true, feedback: 'Parfait ! C’est drôle, malin et 100 % bienveillant.' },
              { label: 'Une critique méchante sur un camarade.', isAppropriate: false, feedback: 'L’humour vrai ne blesse personne.' },
            ],
          },
          {
            id: 'st2',
            prompt: 'Étape 2 : Quelle atmosphère crée la fin de ton texte ?',
            options: [
              { label: 'Un rire partagé et complice.', isAppropriate: true, feedback: 'Bravo ! Tout le monde s’amuse ensemble.' },
              { label: 'De la gêne pour un élève.', isAppropriate: false, feedback: 'Fais en sorte que tout le monde sourie à la fin !' },
            ],
          },
        ],
        writingPrompt: 'Écris ton court passage humoristique avec au moins un mot des arbres-outils (quiproquo, rire, sourire, cocasse, chat, nuages, drôle, complice) :',
        starterChips: [
          'Quand Maya a dit qu’elle donnait sa langue au chat,',
          'son petit frère a cherché le chat sous la table !',
          'Devant ce quiproquo cocasse,',
          'tout le monde a éclaté de rire avec complicité.',
        ],
        checks: [
          { id: 'c1', label: 'Commencer par une majuscule', type: 'capital_start', hint: 'Pense à la majuscule.' },
          { id: 'c2', label: 'Terminer par une ponctuation finale (. ! ?)', type: 'punctuation', hint: 'Ajoute un point ou un point d’exclamation.' },
          { id: 'c3', label: 'Écrire au moins 12 mots', type: 'min_words', value: 12, hint: 'Développe en au moins 12 mots.' },
          { id: 'c4', label: 'Inclure un mot de l’arbre-outil humoristique', type: 'contains_any', value: ['quiproquo', 'rire', 'sourire', 'cocasse', 'drôle', 'chat', 'nuages', 'complice', 'pouff'], hint: 'Ajoute un mot comme « quiproquo », « cocasse », « rire » ou « sourire ».' },
        ],
        modelExample: 'Quand Maya a dit qu’elle donnait sa langue au chat, son petit frère a cherché le chat sous la table ! Devant ce quiproquo cocasse, toute la classe a éclaté de rire avec complicité.',
      },
    ],
  },
  {
    id: 'lex-58',
    domainId: 'lexique',
    numberLabel: '58',
    sectionTitle: 'Le dictionnaire',
    title: 'Lire un article de dictionnaire papier ou numérique',
    shortDescription:
      'Décoder tous les éléments d’un article de dictionnaire : mot-entrée, abréviations de classe (n.f., v., adj.), définitions numérotées, exemples, synonymes et antonymes.',
    badge: {
      id: 'badge-lex-58',
      title: 'Décodeur du Dictionnaire',
      subtitle: 'Lecture d’article de dictionnaire maîtrisée',
      icon: 'book',
    },
    lesson: {
      introSituation: {
        contextLabel: 'Observer un article de dictionnaire',
        text: '« EMPATHIE [ɑ̃pati] n.f. — Capacité à comprendre ce que ressent une autre personne. Ex. : Faire preuve d’empathie aide à prévenir le harcèlement. Syn. : compréhension. Ant. : indifférence. »',
        observation:
          'Un article de dictionnaire contient une mine d’informations codées par des abréviations qu’il faut savoir lire !',
      },
      sections: [
        {
          heading: '1. Les abréviations indispensables',
          explanation: 'Elles indiquent la classe grammaticale et le genre du mot :',
          bullets: [
            'n.m. = nom masculin · n.f. = nom féminin · adj. = adjectif · v. = verbe · adv. = adverbe · inv. = invariable.',
            'Syn. = synonyme · Ant. ou Contr. = antonyme (contraire) · Fig. = sens figuré · Fam. = langage familier.',
          ],
        },
        {
          heading: '2. Lire les numéros et les exemples',
          explanation:
            'Les chiffres 1., 2., 3. séparent les différents sens d’un mot polysémique. Les exemples (souvent en italique) montrent comment employer le mot dans une vraie phrase.',
        },
      ],
      visual: {
        type: 'table',
        title: 'Décodage rapide d’un article de dictionnaire',
        headers: ['Code / Partie', 'Signification', 'Exemple'],
        rows: [
          ['n.f. / n.m.', 'Nom féminin / Nom masculin', 'solidarité n.f. · respect n.m.'],
          ['v. / adj. / adv.', 'Verbe / Adjectif / Adverbe', 'apaiser v. · loyal adj. · calmement adv.'],
          ['1. / 2. / 3.', 'Plusieurs sens (polysémie)', 'règle : 1. instrument · 2. loi'],
          ['Syn. / Ant. / Fig.', 'Synonyme / Contraire / Sens figuré', 'Syn. : entraide · Ant. : égoïsme'],
        ],
      },
      callouts: [
        { kind: 'retenir', title: 'À retenir', content: 'Dans un dictionnaire, les VERBES sont toujours à l’infinitif, les NOMS au singulier et les ADJECTIFS au masculin singulier !' },
        { kind: 'astuce', title: 'Dictionnaire numérique', content: 'Sur un dictionnaire numérique, on peut aussi écouter la prononciation audio et cliquer directement sur les synonymes !' },
      ],
    },
    exercises: [
      {
        id: 'lex-58-ex-1',
        type: 'association',
        title: 'Décoder les abréviations du dictionnaire',
        instruction: 'Associe chaque abréviation à sa signification complète.',
        difficulty: 1,
        leftHeader: 'Abréviation',
        rightHeader: 'Signification',
        pairs: [
          { id: 'p1', left: 'n.f.', right: 'nom féminin', explanation: 'Ex. : bienveillance n.f.' },
          { id: 'p2', left: 'adj.', right: 'adjectif qualificatif', explanation: 'Ex. : solidaire adj.' },
          { id: 'p3', left: 'Ant.', right: 'antonyme (contraire)', explanation: 'Indique un mot de sens opposé.' },
          { id: 'p4', left: 'inv.', right: 'mot invariable', explanation: 'Qui ne change jamais d’orthographe.' },
        ],
      },
      {
        id: 'lex-58-ex-2',
        type: 'qcm',
        title: 'Lire un article complet de dictionnaire',
        instruction: 'Lis cet article et réponds aux questions.',
        difficulty: 1,
        passage: {
          title: 'Article : MÉDIATION',
          text: 'MÉDIATION [medjasjɔ̃] n.f. — 1. Action d’une personne neutre qui aide deux personnes en désaccord à trouver une solution calme. Ex. : Grâce à la médiation, les deux élèves ont fait la paix. Syn. : conciliation. — Famille : médiateur, médiatrice.',
        },
        questions: [
          { id: 'q1', prompt: 'Quelle est la classe grammaticale et le genre du mot « médiation » ?', options: ['Verbe', 'Nom féminin', 'Adjectif masculin'], correctIndex: 1, explanation: 'Indiqué par « n.f. ».' },
          { id: 'q2', prompt: 'Quel synonyme est proposé dans cet article ?', options: ['désaccord', 'conciliation', 'médiateur'], correctIndex: 1, explanation: '« Syn. : conciliation ».' },
          { id: 'q3', prompt: 'Quel est le rôle de la phrase « Grâce à la médiation, les deux élèves ont fait la paix. » ?', options: ['C’est un exemple d’emploi', 'C’est l’orthographe phonétique', 'C’est un antonyme'], correctIndex: 0, explanation: 'Introduit par « Ex. : ».' },
        ],
      },
      {
        id: 'lex-58-ex-3',
        type: 'texte_trous',
        title: 'Trouver la forme d’entrée dans le dictionnaire',
        instruction: 'Sous quelle forme exacte dois-tu chercher chacun de ces mots dans le dictionnaire ?',
        difficulty: 2,
        mode: 'input',
        items: [
          { id: 't1', before: 'Pour vérifier « nous applaudissions », je cherche : ', after: '.', hint: 'Infinitif du verbe', acceptedAnswers: ['applaudir'], explanation: 'Les verbes se cherchent à l’infinitif : applaudir.' },
          { id: 't2', before: 'Pour vérifier « généreuses », je cherche : ', after: '.', hint: 'Masculin singulier', acceptedAnswers: ['généreux'], explanation: 'Les adjectifs se cherchent au masculin singulier : généreux.' },
          { id: 't3', before: 'Pour vérifier « des journaux », je cherche : ', after: '.', hint: 'Singulier', acceptedAnswers: ['journal'], explanation: 'Les noms se cherchent au singulier : journal.' },
        ],
      },
      {
        id: 'lex-58-ex-4',
        type: 'classement',
        title: 'Identifier les parties d’un article',
        instruction: 'Classe chaque extrait selon la rubrique de l’article de dictionnaire.',
        difficulty: 2,
        categories: [
          { id: 'def', label: 'Définition / Exemple' },
          { id: 'gram', label: 'Information grammaticale / Lien' },
        ],
        items: [
          { id: 'c1', text: 'n.m. (nom masculin)', categoryId: 'gram', explanation: 'Nature et genre.' },
          { id: 'c2', text: 'Sentiment qui pousse à aider autrui.', categoryId: 'def', explanation: 'Définition du mot.' },
          { id: 'c3', text: 'Ant. : malveillance', categoryId: 'gram', explanation: 'Lien lexical (antonyme).' },
          { id: 'c4', text: 'Ex. : Elle parle avec douceur.', categoryId: 'def', explanation: 'Exemple en contexte.' },
          { id: 'c5', text: 'adj. inv.', categoryId: 'gram', explanation: 'Information grammaticale.' },
          { id: 'c6', text: 'Action de protéger un camarade.', categoryId: 'def', explanation: 'Définition.' },
        ],
      },
      {
        id: 'lex-58-ex-5',
        type: 'vrai_faux',
        title: 'Vrai ou faux sur l’article de dictionnaire',
        instruction: 'Indique si chaque affirmation est vraie ou fausse.',
        difficulty: 3,
        items: [
          { id: 'vf1', statement: 'L’abréviation « Fam. » signifie « Famille de mots ».', isTrue: false, explanation: 'Faux ! « Fam. » signifie « registre familier » (ex. : copain).' },
          { id: 'vf2', statement: 'Si un article contient les chiffres 1., 2., 3., cela signifie que le mot est polysémique.', isTrue: true, explanation: 'Vrai ! Chaque chiffre présente un sens différent.' },
          { id: 'vf3', statement: 'On trouve l’adjectif « courageuse » à l’entrée « courageux ».', isTrue: true, explanation: 'Vrai ! Les adjectifs sont classés au masculin singulier.' },
        ],
      },
    ],
  },
  {
    id: 'lex-59',
    domainId: 'lexique',
    numberLabel: '59',
    sectionTitle: 'Le dictionnaire',
    title: 'Utiliser un dictionnaire papier ou numérique',
    shortDescription:
      'Maîtriser l’ordre alphabétique (jusqu’à la 3e/4e lettre), les mots-repères en haut des pages et la recherche intelligente dans un dictionnaire numérique.',
    badge: {
      id: 'badge-lex-59',
      title: 'Navigateur du Dictionnaire',
      subtitle: 'Utilisation du dictionnaire maîtrisée',
      icon: 'compass',
    },
    lesson: {
      introSituation: {
        contextLabel: 'Trouver un mot en moins de 10 secondes !',
        text: '« Entre les mots-repères SOLIDAIRE et SOURIRE, on trouve bien SOLIDARITÉ, mais pas RESPECT ni SOUTIEN ! »',
        observation:
          'Pour chercher vite dans un dictionnaire papier, on utilise l’ordre alphabétique lettre par lettre et les deux mots-repères en haut de la double page.',
      },
      sections: [
        {
          heading: '1. L’ordre alphabétique lettre après lettre',
          explanation:
            'Si deux mots commencent par la même lettre, on compare la 2e lettre, puis la 3e, puis la 4e… Ex. : AMICAL → AMITIÉ → AMOUR (c avant i, i avant o).',
        },
        {
          heading: '2. Les mots-repères (papier) et la barre de recherche (numérique)',
          explanation:
            'Sur une page papier, le mot-repère de gauche est le 1er mot de la page, celui de droite est le dernier. Sur un dictionnaire numérique, il faut taper le mot au singulier ou à l’infinitif et bien choisir parmi les suggestions.',
        },
      ],
      visual: {
        type: 'steps',
        title: 'Les 3 réflexes pour chercher un mot efficacement',
        steps: [
          { stepNumber: '1', heading: 'Trouver la forme de base', detail: 'Infinitif pour un verbe, singulier pour un nom, masculin singulier pour un adjectif.', example: 'rassurées → rassurer' },
          { stepNumber: '2', heading: 'Comparer les mots-repères', detail: 'Vérifie que ton mot se situe entre le 1er et le dernier mot de la page.', example: 'raconter ← RASSURER → rayon' },
          { stepNumber: '3', heading: 'Vérifier le bon sens', detail: 'Lis tous les sens numérotés pour choisir celui qui correspond à ta phrase.', example: 'règle (sens 2 : règle de vie)' },
        ],
      },
      callouts: [
        { kind: 'retenir', title: 'À retenir', content: 'Pour vérifier l’orthographe d’un mot qu’on ne sait pas écrire (ex. : pharmacie ou farmacie ?), pense aux différentes façons d’écrire le son (f / ph, c / qu / k, s / c) !' },
        { kind: 'astuce', title: 'Partager l’alphabet en 4 zones', content: 'A–D (début), E–L (premier milieu), M–R (second milieu), S–Z (fin) : tu ouvres directement près de la bonne page !' },
      ],
    },
    exercises: [
      {
        id: 'lex-59-ex-1',
        type: 'ordre',
        title: 'Classer des mots dans l’ordre alphabétique',
        instruction: 'Range chaque série de mots dans l’ordre strict du dictionnaire.',
        difficulty: 1,
        items: [
          { id: 'o1', prompt: 'Ordre alphabétique (1re lettre) :', correctOrder: ['amitié', 'bienveillance', 'courage', 'respect'], explanation: 'A → B → C → R.' },
          { id: 'o2', prompt: 'Ordre alphabétique (2e et 3e lettres) :', correctOrder: ['calme', 'camarade', 'classe', 'conseil'], explanation: 'ca-l → ca-m → cl → co.' },
          { id: 'o3', prompt: 'Ordre alphabétique (4e lettre !) :', correctOrder: ['solidaire', 'solidarité', 'sourire', 'soutien'], explanation: 'solidai- → solidar- → souri- → souti-.' },
        ],
      },
      {
        id: 'lex-59-ex-2',
        type: 'classement',
        title: 'Utiliser les mots-repères : avant, sur la page ou après ?',
        instruction: 'Les mots-repères de la page sont : RESPECT — SAGESSE. Où se trouve chaque mot ?',
        difficulty: 2,
        categories: [
          { id: 'avant', label: 'Avant la page (avant RESPECT)' },
          { id: 'page', label: 'Sur cette page (RESPECT → SAGESSE)' },
          { id: 'apres', label: 'Après la page (après SAGESSE)' },
        ],
        items: [
          { id: 'c1', text: 'rassurer', categoryId: 'avant', explanation: 'ra- est avant re-.' },
          { id: 'c2', text: 'réussir', categoryId: 'page', explanation: 'réu- est après res- et avant sag-.' },
          { id: 'c3', text: 'solidaire', categoryId: 'apres', explanation: 'so- est après sa-.' },
          { id: 'c4', text: 'rumeur', categoryId: 'page', explanation: 'ru- est entre respect et sagesse.' },
          { id: 'c5', text: 'partage', categoryId: 'avant', explanation: 'p est avant r.' },
          { id: 'c6', text: 'soutien', categoryId: 'apres', explanation: 'so- est après sa-.' },
        ],
      },
      {
        id: 'lex-59-ex-3',
        type: 'qcm',
        title: 'Résoudre une difficulté d’orthographe grâce au dictionnaire',
        instruction: 'Comment trouver ces mots si tu hésites sur leur première syllabe ?',
        difficulty: 2,
        questions: [
          { id: 'q1', prompt: 'Tu ne trouves pas « fonétique » à la lettre F. Où dois-tu chercher ?', options: ['À la lettre P (ph-)', 'À la lettre V', 'À la lettre S'], correctIndex: 0, explanation: 'Le son [f] peut s’écrire « ph » (phonétique).' },
          { id: 'q2', prompt: 'Tu cherches « s’entraidèrent » dans un dictionnaire papier. Quel mot cherches-tu ?', options: ['entraidèrent', 'entraider', 's’entraider (à la lettre S)'], correctIndex: 1, explanation: 'On cherche toujours l’infinitif sans « se » → entraider (lettre E).' },
          { id: 'q3', prompt: 'Dans un dictionnaire numérique, quel mot faut-il taper pour connaître le sens de « bienveillantes » ?', options: ['bienveillant', 'bienveillantes', 'bienveillamment'], correctIndex: 0, explanation: 'L’entrée d’un adjectif est au masculin singulier : bienveillant.' },
        ],
      },
      {
        id: 'lex-59-ex-4',
        type: 'texte_trous',
        title: 'Trouver le mot qui s’intercale',
        instruction: 'Choisis le seul mot qui peut s’intercaler entre les deux mots donnés.',
        difficulty: 2,
        mode: 'choices',
        items: [
          { id: 't1', before: 'écoute — ', after: ' — entraide', choices: ['école', 'émotion', 'épaule'], acceptedAnswers: ['émotion'], explanation: 'éc- → ém- → en- (« école » est avant « écoute » car éco- précède écou-, et « épaule » est après « entraide » car p suit n).' },
          { id: 't2', before: 'paix — ', after: ' — partager', choices: ['page', 'parole', 'passion'], acceptedAnswers: ['parole'], explanation: 'pai- → paro- → part- (« page » est avant « paix » car g précède i, et « passion » est après « partager » car s suit r).' },
          { id: 't3', before: 'calme — ', after: ' — classe', choices: ['camarade', 'cahier', 'courage'], acceptedAnswers: ['camarade'], explanation: 'cal- → cam- → cl- (« cahier » est avant calme, « courage » est après classe).' },
        ],
      },
      {
        id: 'lex-59-ex-5',
        type: 'vrai_faux',
        title: 'Vrai ou faux sur l’utilisation du dictionnaire',
        instruction: 'Indique si chaque méthode est correcte.',
        difficulty: 3,
        items: [
          { id: 'vf1', statement: 'Le mot « harcèlement » se trouve à la lettre H, avant « heureux ».', isTrue: true, explanation: 'Vrai ! ha- vient avant he-.' },
          { id: 'vf2', statement: 'Pour trouver « elles allèrent », on cherche à la lettre A le mot « allèrent ».', isTrue: false, explanation: 'Faux ! On cherche l’infinitif « aller ».' },
          { id: 'vf3', statement: 'Sur un dictionnaire numérique, l’ordre alphabétique n’est pas nécessaire pour taper le mot, mais connaître la forme de base reste très utile.', isTrue: true, explanation: 'Vrai !' },
        ],
      },
    ],
  },
];
