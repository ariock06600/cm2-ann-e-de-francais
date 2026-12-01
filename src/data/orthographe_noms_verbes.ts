import type { ChapterDefinition } from '../types/curriculum';

export const ORTHOGRAPHE_NOMS_VERBES: ChapterDefinition[] = [
  {
    id: 'orth-35',
    domainId: 'orthographe',
    numberLabel: '35',
    sectionTitle: 'Le nombre et le genre des noms',
    title: 'Le singulier et le pluriel des noms',
    shortDescription:
      'Former le pluriel régulier (-s) et maîtriser tous les pluriels particuliers (-s/-x/-z, -au/-eau/-eu, -ou, -al, -ail).',
    badge: {
      id: 'badge-orth-35',
      title: 'Maître des Pluriels',
      subtitle: 'Pluriel des noms maîtrisé',
      icon: 'star',
    },
    lesson: {
      introSituation: {
        contextLabel: 'Observer les fins de noms au pluriel',
        text: '« Nos journaux de classe racontent des jeux nouveaux, des cailloux peints et des travaux d’équipe. »',
        observation:
          'La plupart des noms prennent un -s au pluriel, mais certaines terminaisons prennent un -x ou deviennent -aux !',
      },
      sections: [
        {
          heading: '1. La règle générale et les noms invariables',
          explanation: 'En général, on ajoute -s au pluriel (un ami → des amis). Les noms déjà terminés par -s, -x ou -z ne changent pas (un propos → des propos, une voix → des voix, un nez → des nez).',
        },
        {
          heading: '2. Les pluriels particuliers en -x et -aux',
          explanation: 'Retiens ces 4 familles :',
          bullets: [
            '-au, -eau, -eu → -x (un jeu → des jeux, un tableau → des tableaux) — sauf landaus, bleus, pneus.',
            '-ou → -s (un clou → des clous) — sauf 7 mots en -oux : bijou, caillou, chou, genou, hibou, joujou, pou !',
            '-al → -aux (un journal → des journaux, un animal → des animaux) — sauf bals, carnavals, festivals, chacals, récitals.',
            '-ail → -ails (un détail → des détails) — sauf 7 mots en -aux (travail → travaux, corail, émail, soupirail, vitrail, bail, vantail).',
          ],
        },
      ],
      visual: {
        type: 'table',
        title: 'Tous les pluriels des noms en CM2',
        headers: ['Terminaison', 'Règle', 'Exemples', 'Exceptions clés'],
        rows: [
          ['Générale / -s, -x, -z', '+ s / invariable', 'des amis, des voix', '—'],
          ['-au, -eau, -eu', '+ x', 'des jeux, des préaux', 'bleus, pneus, landaus'],
          ['-ou', '+ s', 'des trous, des sous', '7 en -oux (bijoux, cailloux…)'],
          ['-al', '-aux', 'des journaux, des signaux', 'bals, festivals, carnavals'],
          ['-ail', '+ s', 'des portails, des détails', 'travaux, vitraux, coraux'],
        ],
      },
      callouts: [
        { kind: 'retenir', title: 'Les 7 mots en -oux', content: '« Viens mon chou, mon bijou, mon joujou, sur mes genoux, et jette des cailloux à ce hibou plein de poux ! »' },
        { kind: 'astuce', title: 'Un festival → des festivals', content: 'Beaucoup de mots joyeux en -al gardent -als : des bals, des carnavals, des festivals !' },
      ],
    },
    exercises: [
      {
        id: 'orth-35-ex-1',
        type: 'texte_trous',
        title: 'Mettre les noms au pluriel',
        instruction: 'Écris au pluriel le nom entre parenthèses.',
        difficulty: 1,
        mode: 'input',
        items: [
          { id: 't1', before: 'Nous inventons des ', after: ' (jeu) où personne n’est exclu.', hint: '-eu → -x', acceptedAnswers: ['jeux'], explanation: 'Un jeu → des jeux.' },
          { id: 't2', before: 'La classe prépare des ', after: ' (travail) de groupe.', hint: 'Exception en -ail → -aux', acceptedAnswers: ['travaux'], explanation: 'Un travail → des travaux.' },
          { id: 't3', before: 'Nos ', after: ' (journal) scolaires parlent de solidarité.', hint: '-al → -aux', acceptedAnswers: ['journaux'], explanation: 'Un journal → des journaux.' },
          { id: 't4', before: 'Ils ont peint de jolis ', after: ' (caillou) de l’amitié.', hint: 'Un des 7 mots en -oux !', acceptedAnswers: ['cailloux'], explanation: 'Un caillou → des cailloux.' },
        ],
      },
      {
        id: 'orth-35-ex-2',
        type: 'classement',
        title: 'Pluriel en -s ou en -x / -aux ?',
        instruction: 'Classe chaque nom selon la marque qu’il prend au pluriel.',
        difficulty: 2,
        categories: [
          { id: 's', label: 'Prend -s (ou invariable)' },
          { id: 'x', label: 'Prend -x ou -aux' },
        ],
        items: [
          { id: 'c1', text: 'un festival', categoryId: 's', explanation: 'Exception en -al → des festivals.' },
          { id: 'c2', text: 'un tableau', categoryId: 'x', explanation: '-eau → des tableaux.' },
          { id: 'c3', text: 'un pneu', categoryId: 's', explanation: 'Exception en -eu → des pneus.' },
          { id: 'c4', text: 'un genou', categoryId: 'x', explanation: 'Un des 7 mots en -ou → des genoux.' },
          { id: 'c5', text: 'un portail', categoryId: 's', explanation: 'Règle générale en -ail → des portails.' },
          { id: 'c6', text: 'un signal', categoryId: 'x', explanation: '-al → des signaux.' },
        ],
      },
      {
        id: 'orth-35-ex-3',
        type: 'qcm',
        title: 'Déjouer les exceptions du pluriel',
        instruction: 'Choisis le pluriel correct.',
        difficulty: 2,
        questions: [
          { id: 'q1', prompt: '« Pendant la fête, il y aura deux … de musique. » (festival)', options: ['festivaux', 'festivals', 'festivalx'], correctIndex: 1, explanation: 'Exception : des festivals.' },
          { id: 'q2', prompt: '« Les élèves ont discuté de tous les … de la charte. » (détail)', options: ['détaux', 'détails', 'détailx'], correctIndex: 1, explanation: 'Un détail → des détails.' },
          { id: 'q3', prompt: '« Ils ont échangé des … rassurants. » (propos)', options: ['proposs', 'propos', 'propaux'], correctIndex: 1, explanation: 'Terminé par -s au singulier, donc invariable : des propos.' },
        ],
      },
      {
        id: 'orth-35-ex-4',
        type: 'correction',
        title: 'Corriger les pluriels fautifs',
        instruction: 'Corrige le nom mal mis au pluriel.',
        difficulty: 2,
        items: [
          { id: 'cr1', sentenceBefore: 'Les élèves ont eu des ', wrongOrBaseSegment: 'bleux', sentenceAfter: ' en tombant.', hint: 'Exception en -eu !', acceptedAnswers: ['bleus'], explanation: 'Bleu est une exception : des bleus.' },
          { id: 'cr2', sentenceBefore: 'Nos ', wrongOrBaseSegment: 'travails', sentenceAfter: ' d’équipe sont exposés.', hint: 'Travail fait son pluriel en -aux.', acceptedAnswers: ['travaux'], explanation: 'Des travaux.' },
          { id: 'cr3', sentenceBefore: 'Ils s’abritent sous les ', wrongOrBaseSegment: 'préaus', sentenceAfter: ' quand il pleut.', hint: 'Nom en -au.', acceptedAnswers: ['préaux'], explanation: 'Un préau → des préaux.' },
        ],
      },
      {
        id: 'orth-35-ex-5',
        type: 'vrai_faux',
        title: 'Vrai ou faux sur le pluriel des noms',
        instruction: 'Indique si chaque pluriel est juste.',
        difficulty: 3,
        items: [
          { id: 'vf1', statement: 'On écrit « des voix calmes » sans ajouter de -s à « voix ».', isTrue: true, explanation: 'Vrai ! Un nom terminé par -x au singulier ne change pas au pluriel.' },
          { id: 'vf2', statement: 'Le pluriel de « un hibou » est « des hibous ».', isTrue: false, explanation: 'Faux ! Hibou fait partie des 7 noms en -oux → des hiboux.' },
          { id: 'vf3', statement: 'Le pluriel de « un carnaval » est « des carnavals ».', isTrue: true, explanation: 'Vrai ! Carnaval est une exception en -als.' },
        ],
      },
    ],
  },
  {
    id: 'orth-36',
    domainId: 'orthographe',
    numberLabel: '36',
    sectionTitle: 'Le nombre et le genre des noms',
    title: 'Le féminin et le masculin des noms',
    shortDescription:
      'Former le féminin des noms animés (-e, -enne, -onne, -ière, -euse, -trice, -esse) et repérer les noms épicènes (un/une élève).',
    badge: {
      id: 'badge-orth-36',
      title: 'Expert du Genre des Noms',
      subtitle: 'Féminin et masculin maîtrisés',
      icon: 'feather',
    },
    lesson: {
      introSituation: {
        contextLabel: 'Égalité filles-garçons · Tous les métiers et rôles !',
        text: '« Un médiateur et une médiatrice, un délégué et une déléguée, un musicien et une musicienne, un élève et une élève ! »',
        observation:
          'Pour former le féminin d’un nom, on ajoute souvent un -e, mais la terminaison change selon le suffixe du masculin.',
      },
      sections: [
        {
          heading: '1. Les grandes transformations au féminin',
          explanation: 'Observe la fin du nom masculin :',
          bullets: [
            'Règle générale : + e (un ami → une amie, un voisin → une voisine, un délégué → une déléguée).',
            'Noms déjà en -e : identiques (un camarade → une camarade, un élève → une élève).',
            '-er → -ère (un écolier → une écolière) · -en / -on → -enne / -onne (un gardien → une gardienne, un champion → une championne).',
            '-eur → -euse (un joueur → une joueuse) · -teur → -trice (un directeur → une directrice, un médiateur → une médiatrice).',
          ],
        },
        {
          heading: '2. Des féminins particuliers',
          explanation:
            'Certains noms changent complètement (un garçon / une fille, un frère / une sœur, un héros / une héroïne) ou prennent -esse (un maître / une maîtresse).',
        },
      ],
      visual: {
        type: 'table',
        title: 'Former le féminin des noms',
        headers: ['Masculin', 'Féminin', 'Exemples'],
        rows: [
          ['Règle générale', '+ e', 'un ami → une amie · un voisin → une voisine'],
          ['-er / -ier', '-ère / -ière', 'un écolier → une écolière'],
          ['-en / -on', '-enne / -onne', 'un citoyen → une citoyenne · un champion → une championne'],
          ['-eur / -teur', '-euse / -trice', 'un danseur → une danseuse · un médiateur → une médiatrice'],
        ],
      },
      callouts: [
        { kind: 'retenir', title: 'À retenir', content: 'Attention aux noms en -teur : si on peut faire un verbe de la même famille sans « t » (chanteur → chanter), c’est -euse (chanteuse) ; sinon (directeur, médiateur, acteur), c’est -trice !' },
        { kind: 'astuce', title: 'Noms à genre fixe', content: 'Certains noms d’objets ou d’idées n’ont qu’un seul genre : « le respect » (masculin), « l’amitié » (féminin), « une école » (féminin).' },
      ],
    },
    exercises: [
      {
        id: 'orth-36-ex-1',
        type: 'texte_trous',
        title: 'Mettre les noms au féminin',
        instruction: 'Écris la forme féminine de chaque nom.',
        difficulty: 1,
        mode: 'input',
        items: [
          { id: 't1', before: 'Un médiateur → une ', after: '.', hint: '-teur → -trice', acceptedAnswers: ['médiatrice'], explanation: 'Un médiateur → une médiatrice.' },
          { id: 't2', before: 'Un écolier → une ', after: '.', hint: '-ier → -ière', acceptedAnswers: ['écolière'], explanation: 'Un écolier → une écolière.' },
          { id: 't3', before: 'Un champion → une ', after: '.', hint: '-on → -onne', acceptedAnswers: ['championne'], explanation: 'Un champion → une championne.' },
          { id: 't4', before: 'Un joueur → une ', after: '.', hint: '-eur → -euse', acceptedAnswers: ['joueuse'], explanation: 'Un joueur → une joueuse.' },
        ],
      },
      {
        id: 'orth-36-ex-2',
        type: 'association',
        title: 'Associer masculin et féminin',
        instruction: 'Relie chaque nom masculin à son féminin exact.',
        difficulty: 1,
        leftHeader: 'Masculin',
        rightHeader: 'Féminin',
        pairs: [
          { id: 'p1', left: 'un ambassadeur', right: 'une ambassadrice', explanation: 'Ambassadeur → ambassadrice.' },
          { id: 'p2', left: 'un citoyen', right: 'une citoyenne', explanation: '-en → -enne.' },
          { id: 'p3', left: 'un maître', right: 'une maîtresse', explanation: 'Maître → maîtresse.' },
          { id: 'p4', left: 'un héros', right: 'une héroïne', explanation: 'Héros → héroïne.' },
        ],
      },
      {
        id: 'orth-36-ex-3',
        type: 'classement',
        title: 'Féminin en -euse ou en -trice ?',
        instruction: 'Classe chaque nom masculin selon la terminaison de son féminin.',
        difficulty: 2,
        categories: [
          { id: 'euse', label: 'Féminin en -euse' },
          { id: 'trice', label: 'Féminin en -trice' },
        ],
        items: [
          { id: 'c1', text: 'un directeur', categoryId: 'trice', explanation: 'Une directrice.' },
          { id: 'c2', text: 'un chanteur', categoryId: 'euse', explanation: 'Une chanteuse (verbe chanter).' },
          { id: 'c3', text: 'un animateur', categoryId: 'trice', explanation: 'Une animatrice.' },
          { id: 'c4', text: 'un conteur', categoryId: 'euse', explanation: 'Une conteuse (verbe conter).' },
          { id: 'c5', text: 'un dessinateur', categoryId: 'trice', explanation: 'Une dessinatrice.' },
          { id: 'c6', text: 'un nageur', categoryId: 'euse', explanation: 'Une nageuse (verbe nager).' },
        ],
      },
      {
        id: 'orth-36-ex-4',
        type: 'correction',
        title: 'Corriger les féminins mal formés',
        instruction: 'Réécris correctement le nom féminin souligné.',
        difficulty: 2,
        items: [
          { id: 'cr1', sentenceBefore: 'Inès est une ', wrongOrBaseSegment: 'gardienne', sentenceAfter: ' attentive de la paix. (Si c’est juste, recopie !)', hint: 'gardien → gardienne', acceptedAnswers: ['gardienne'], explanation: 'Exact : gardienne (2 n + e) !' },
          { id: 'cr2', sentenceBefore: 'Nora est élue ', wrongOrBaseSegment: 'délégué', sentenceAfter: ' de la classe.', hint: 'Nora est féminin singulier.', acceptedAnswers: ['déléguée'], explanation: 'Une déléguée (-ée).' },
          { id: 'cr3', sentenceBefore: 'C’est une ', wrongOrBaseSegment: 'copine', sentenceAfter: ' formidable. (Transforme « copain » → féminin)', hint: 'copain → copine', acceptedAnswers: ['copine'], explanation: 'Un copain → une copine.' },
        ],
      },
      {
        id: 'orth-36-ex-5',
        type: 'qcm',
        title: 'Genre des noms pièges (masculin ou féminin ?)',
        instruction: 'Détermine le vrai genre grammatical de ces noms courants.',
        difficulty: 3,
        questions: [
          { id: 'q1', prompt: 'Dit-on « un » ou « une » pétale / atmosphère ? Quel est le genre de « atmosphère » ?', options: ['Masculin (un atmosphère)', 'Féminin (une atmosphère)'], correctIndex: 1, explanation: '« atmosphère » est féminin : une atmosphère sereine !' },
          { id: 'q2', prompt: 'Quel est le genre du nom « exercice » ?', options: ['Masculin (un bel exercice)', 'Féminin (une belle exercice)'], correctIndex: 0, explanation: '« exercice » est masculin : un exercice réussi.' },
          { id: 'q3', prompt: 'Quel est le féminin de « un compagnon » ?', options: ['une compagnonne', 'une compagne', 'une compagnée'], correctIndex: 1, explanation: 'Féminin irrégulier : une compagne !' },
        ],
      },
    ],
  },
  {
    id: 'orth-37',
    domainId: 'orthographe',
    numberLabel: '37',
    sectionTitle: 'Le nombre et le genre des noms',
    title: 'Le genre et le nombre des noms',
    shortDescription:
      'Combiner simultanément les marques du genre (féminin/masculin) et du nombre (singulier/pluriel) dans toute la chaîne d’accord du groupe nominal.',
    badge: {
      id: 'badge-orth-37',
      title: 'Maître de la Chaîne d’Accord',
      subtitle: 'Genre et nombre combinés maîtrisés',
      icon: 'shield',
    },
    lesson: {
      introSituation: {
        contextLabel: 'Double accord · Féminin + Pluriel',
        text: '« Un voisin attentif → des voisines attentives. Un médiateur volontaire → des médiatrices volontaires. »',
        observation:
          'Quand un nom passe au féminin ET au pluriel, on fait deux étapes dans l’ordre : 1) d’abord le féminin, 2) ensuite la marque du pluriel !',
      },
      sections: [
        {
          heading: '1. La méthode en 2 étapes (Féminin puis Pluriel)',
          explanation: 'Ne brûle jamais une étape :',
          examples: [
            { sentence: 'un écolier → (1) une écolière → (2) des écolières', highlight: 'écolières' },
            { sentence: 'un musicien → (1) une musicienne → (2) des musiciennes', highlight: 'musiciennes' },
            { sentence: 'un acteur → (1) une actrice → (2) des actrices', highlight: 'actrices' },
          ],
        },
        {
          heading: '2. Faire attention à toute la chaîne du GN',
          explanation:
            'Le déterminant, le nom et les adjectifs qui l’accompagnent doivent tous porter le même genre et le même nombre : « ces nouvelles ambassadrices courageuses ».',
        },
      ],
      visual: {
        type: 'steps',
        title: 'Passer du masculin singulier au féminin pluriel',
        steps: [
          { stepNumber: '1', heading: 'Trouver le féminin singulier', detail: 'Transforme la terminaison du nom.', example: 'un délégué → une déléguée · un gardien → une gardienne' },
          { stepNumber: '2', heading: 'Ajouter la marque du pluriel', detail: 'Ajoute -s au déterminant, au nom et aux adjectifs.', example: 'des déléguées · des gardiennes attentives' },
        ],
      },
      callouts: [
        { kind: 'retenir', title: 'À retenir', content: 'Tous les noms féminins formés en -e, -ée, -ière, -enne, -euse, -trice prennent simplement un « -s » au pluriel !' },
        { kind: 'astuce', title: 'Vérifier les bulles d’accord', content: 'Relis ton groupe nominal en reliant mentalement le déterminant au nom et aux adjectifs : « des » → « s » partout !' },
      ],
    },
    exercises: [
      {
        id: 'orth-37-ex-1',
        type: 'texte_trous',
        title: 'Transformer au féminin pluriel',
        instruction: 'Passe chaque nom au féminin pluriel.',
        difficulty: 1,
        mode: 'input',
        items: [
          { id: 't1', before: 'un ami → des ', after: '.', hint: 'féminin + pluriel', acceptedAnswers: ['amies'], explanation: 'une amie → des amies.' },
          { id: 't2', before: 'un médiateur → des ', after: '.', hint: '-teur → -trices', acceptedAnswers: ['médiatrices'], explanation: 'une médiatrice → des médiatrices.' },
          { id: 't3', before: 'un citoyen → des ', after: '.', hint: '-en → -ennes', acceptedAnswers: ['citoyennes'], explanation: 'une citoyenne → des citoyennes.' },
          { id: 't4', before: 'un écolier → des ', after: '.', hint: '-ier → -ières', acceptedAnswers: ['écolières'], explanation: 'une écolière → des écolières.' },
        ],
      },
      {
        id: 'orth-37-ex-2',
        type: 'classement',
        title: 'Identifier genre et nombre des noms',
        instruction: 'Classe chaque groupe nominal selon son genre et son nombre.',
        difficulty: 1,
        categories: [
          { id: 'ms', label: 'Masculin sing.' },
          { id: 'mp', label: 'Masculin plur.' },
          { id: 'fs', label: 'Féminin sing.' },
          { id: 'fp', label: 'Féminin plur.' },
        ],
        items: [
          { id: 'c1', text: 'un conseil', categoryId: 'ms', explanation: 'Masculin singulier.' },
          { id: 'c2', text: 'des joueuses', categoryId: 'fp', explanation: 'Féminin pluriel.' },
          { id: 'c3', text: 'une héroïne', categoryId: 'fs', explanation: 'Féminin singulier.' },
          { id: 'c4', text: 'des journaux', categoryId: 'mp', explanation: 'Masculin pluriel.' },
          { id: 'c5', text: 'des amitiés', categoryId: 'fp', explanation: 'Féminin pluriel.' },
          { id: 'c6', text: 'des champions', categoryId: 'mp', explanation: 'Masculin pluriel.' },
        ],
      },
      {
        id: 'orth-37-ex-3',
        type: 'correction',
        title: 'Corriger la chaîne d’accord dans le GN',
        instruction: 'Corrige le nom mal accordé en genre et/ou en nombre.',
        difficulty: 2,
        items: [
          { id: 'cr1', sentenceBefore: 'Les nouvelles ', wrongOrBaseSegment: 'délégué', sentenceAfter: ' (filles) animent la réunion.', hint: 'Féminin pluriel.', acceptedAnswers: ['déléguées'], explanation: 'Les nouvelles déléguées.' },
          { id: 'cr2', sentenceBefore: 'Ces deux ', wrongOrBaseSegment: 'animatrice', sentenceAfter: ' organisent des jeux calmes.', hint: 'Déterminant pluriel « Ces deux ».', acceptedAnswers: ['animatrices'], explanation: 'Ces deux animatrices (-s).' },
          { id: 'cr3', sentenceBefore: 'Nos ', wrongOrBaseSegment: 'camarade', sentenceAfter: ' soutiennent Paul.', hint: '« Nos » est au pluriel.', acceptedAnswers: ['camarades'], explanation: 'Nos camarades (-s).' },
        ],
      },
      {
        id: 'orth-37-ex-4',
        type: 'qcm',
        title: 'Choisir le groupe nominal parfaitement accordé',
        instruction: 'Repère la seule phrase sans aucune faute d’accord de genre ou de nombre.',
        difficulty: 2,
        questions: [
          { id: 'q1', prompt: 'Quelle phrase est correcte ?', options: ['Des écolières solidaires', 'Des écoliers solidaire', 'Des écolière solidaires'], correctIndex: 0, explanation: 'Tout est au féminin pluriel : Des écolières solidaires.' },
          { id: 'q2', prompt: 'Quelle phrase est correcte ?', options: ['Deux championne heureuse', 'Deux championnes heureuses', 'Deux championnes heureux'], correctIndex: 1, explanation: 'Féminin pluriel partout : Deux championnes heureuses.' },
          { id: 'q3', prompt: 'Quelle phrase est correcte ?', options: ['De beaux signaux positifs', 'De beau signaux positifs', 'De beaux signals positifs'], correctIndex: 0, explanation: 'Masculin pluriel : beaux signaux positifs.' },
        ],
      },
      {
        id: 'orth-37-ex-5',
        type: 'association',
        title: 'Associer singulier et pluriel exacts',
        instruction: 'Relie chaque groupe au singulier à sa transformation correcte au pluriel.',
        difficulty: 3,
        leftHeader: 'Singulier',
        rightHeader: 'Pluriel',
        pairs: [
          { id: 'p1', left: 'une directrice attentive', right: 'des directrices attentives', explanation: 'Féminin pluriel.' },
          { id: 'p2', left: 'un travail collectif', right: 'des travaux collectifs', explanation: 'travail → travaux.' },
          { id: 'p3', left: 'une gardienne patiente', right: 'des gardiennes patientes', explanation: 'Féminin pluriel.' },
          { id: 'p4', left: 'un jeu amical', right: 'des jeux amicaux', explanation: 'jeu → jeux, amical → amicaux.' },
        ],
      },
    ],
  },
  {
    id: 'orth-38',
    domainId: 'orthographe',
    numberLabel: '38',
    sectionTitle: 'L’accord du verbe',
    title: 'Les accords du verbe avec le sujet',
    shortDescription:
      'Accorder systématiquement le verbe en personne et en nombre avec son sujet, à tous les temps étudiés en CM2.',
    badge: {
      id: 'badge-orth-38',
      title: 'Gardien des Accords',
      subtitle: 'Accords sujet-verbe maîtrisés',
      icon: 'shield',
    },
    lesson: {
      introSituation: {
        contextLabel: 'Réflexe d’or en dictée',
        text: '« Un élève écoute → Les élèves écoutent. Toi et moi choisissons → Vous choisissez. »',
        observation:
          'Le verbe ne décide jamais seul de sa terminaison : c’est son SUJET qui commande !',
      },
      sections: [
        {
          heading: '1. La démarche en 3 secondes avant d’écrire un verbe',
          explanation: 'À chaque verbe conjugué, fais ce contrôle rapide :',
          bullets: [
            '1) Pose la question « Qui est-ce qui + verbe ? » pour repérer le sujet.',
            '2) Remplace le sujet par un pronom (je, tu, il/elle, nous, vous, ils/elles).',
            '3) Vérifie le temps (présent, imparfait, futur, passé composé) et écris la bonne terminaison !',
          ],
        },
        {
          heading: '2. Ne pas confondre le pluriel des noms (-s) et des verbes (-nt)',
          explanation:
            'Les noms et adjectifs prennent -s (ou -x) au pluriel ; les verbes à la 3e personne du pluriel prennent TOUJOURS -nt (« Les élèves respectent les règles »).',
        },
      ],
      visual: {
        type: 'comparison',
        title: 'Singulier vs Pluriel : nom vs verbe',
        columns: [
          { heading: 'Les noms / adjectifs', subtitle: 'Marque du pluriel : -s / -x', examples: ['un ami → des amis', 'une parole → des paroles'], accent: 'teal' },
          { heading: 'Les verbes (ils / elles)', subtitle: 'Marque du pluriel : -nt', examples: ['il parle → ils parlent', 'elle agissait → elles agissaient'], accent: 'amber' },
        ],
      },
      callouts: [
        { kind: 'retenir', title: 'À retenir', content: 'Deux sujets singuliers reliés par « et » forment un sujet PLURIEL : « Samia et Léo encouragent Paul. »' },
        { kind: 'astuce', title: 'Attention à « on » !', content: 'Même si « on » désigne plusieurs personnes (« On s’entraide tous ! »), le verbe se conjugue TOUJOURS à la 3e personne du SINGULIER !' },
      ],
    },
    exercises: [
      {
        id: 'orth-38-ex-1',
        type: 'texte_trous',
        title: 'Choisir la bonne terminaison verbale',
        instruction: 'Repère le sujet et choisis la forme bien accordée.',
        difficulty: 1,
        mode: 'choices',
        items: [
          { id: 't1', before: 'On ', after: ' toujours un adulte en cas de harcèlement.', choices: ['prévient', 'préviennent', 'préviens'], acceptedAnswers: ['prévient'], explanation: '« On » = 3e personne du singulier → prévient.' },
          { id: 't2', before: 'Maya et Nora ', after: ' le nouvel élève.', choices: ['accueille', 'accueilles', 'accueillent'], acceptedAnswers: ['accueillent'], explanation: 'Deux sujets reliés par « et » → 3e personne du pluriel : accueillent.' },
          { id: 't3', before: 'Mon voisin et moi ', after: ' le ballon.', choices: ['partagent', 'partageons', 'partagez'], acceptedAnswers: ['partageons'], explanation: '« Mon voisin et moi » = nous → partageons.' },
          { id: 't4', before: 'Léo et toi ', after: ' un super duo !', choices: ['forment', 'formons', 'formez'], acceptedAnswers: ['formez'], explanation: '« Léo et toi » = vous → formez.' },
        ],
      },
      {
        id: 'orth-38-ex-2',
        type: 'correction',
        title: 'Corriger les fautes d’accord sujet-verbe',
        instruction: 'Corrige la terminaison du verbe dans chaque phrase.',
        difficulty: 2,
        items: [
          { id: 'cr1', sentenceBefore: 'Les délégués ', wrongOrBaseSegment: 'prépare', sentenceAfter: ' la journée de l’amitié.', hint: 'Sujet pluriel : ils.', acceptedAnswers: ['préparent'], explanation: 'Les délégués préparent (-ent).' },
          { id: 'cr2', sentenceBefore: 'Les élèves ', wrongOrBaseSegment: 'jouais', sentenceAfter: ' ensemble dans la cour.', hint: 'Imparfait avec « ils ».', acceptedAnswers: ['jouaient'], explanation: 'Les élèves jouaient (-aient).' },
          { id: 'cr3', sentenceBefore: 'Tu ', wrongOrBaseSegment: 'écoute', sentenceAfter: ' les conseils du médiateur.', hint: 'Sujet = tu.', acceptedAnswers: ['écoutes'], explanation: 'Tu écoutes (-es).' },
        ],
      },
      {
        id: 'orth-38-ex-3',
        type: 'texte_trous',
        title: 'Accorder au temps demandé',
        instruction: 'Conjugue et accorde chaque verbe avec son sujet.',
        difficulty: 2,
        mode: 'input',
        items: [
          { id: 't1', before: 'Les enfants ', after: ' (choisir, présent) un jeu collectif.', hint: 'ils → -issent', acceptedAnswers: ['choisissent'], explanation: 'Les enfants choisissent.' },
          { id: 't2', before: 'Cette classe ', after: ' (refuser, présent) les moqueries.', hint: 'elle → -e', acceptedAnswers: ['refuse'], explanation: '« Cette classe » est singulier → refuse.' },
          { id: 't3', before: 'Demain, nos amis ', after: ' (venir, futur) nous encourager.', hint: 'ils → viendront', acceptedAnswers: ['viendront'], explanation: 'Nos amis viendront.' },
        ],
      },
      {
        id: 'orth-38-ex-4',
        type: 'qcm',
        title: 'Nom pluriel (-s) ou verbe pluriel (-nt) ?',
        instruction: 'Ne tombe pas dans le piège des mots identiques !',
        difficulty: 2,
        questions: [
          { id: 'q1', prompt: '« Les élèves … des … rassurantes. »', options: ['parles / parole', 'parlent / paroles', 'parles / paroles'], correctIndex: 1, explanation: '« parlent » est le verbe (-nt) ; « paroles » est le nom (-s).' },
          { id: 'q2', prompt: '« Ces … … toujours le respect. »', options: ['affiches / rappellent', 'affichent / rappelles', 'affiches / rappelle'], correctIndex: 0, explanation: '« affiches » (nom, -s) + « rappellent » (verbe, -nt).' },
          { id: 'q3', prompt: '« Les … … avec le sourire. »', options: ['groupes / coopèrent', 'groupent / coopères', 'groupes / coopères'], correctIndex: 0, explanation: '« groupes » (nom) + « coopèrent » (verbe).' },
        ],
      },
      {
        id: 'orth-38-ex-5',
        type: 'vrai_faux',
        title: 'Vrai ou faux sur l’accord sujet-verbe',
        instruction: 'Indique si chaque phrase est sans faute d’accord.',
        difficulty: 3,
        items: [
          { id: 'vf1', statement: '« Tout le monde respectent les règles de l’école. »', isTrue: false, explanation: 'Faux ! « Tout le monde » est singulier (il) → « Tout le monde respecte ».' },
          { id: 'vf2', statement: '« Chacun a le droit de se sentir en sécurité. »', isTrue: true, explanation: 'Vrai ! « Chacun » est au singulier → « a ».' },
          { id: 'vf3', statement: '« Mes amis et moi préparons un exposé. »', isTrue: true, explanation: 'Vrai ! « Mes amis et moi » = nous → préparons.' },
        ],
      },
    ],
  },
  {
    id: 'orth-39',
    domainId: 'orthographe',
    numberLabel: '39',
    sectionTitle: 'L’accord du verbe',
    title: 'Les accords du verbe avec le sujet : cas particuliers',
    shortDescription:
      'Réussir l’accord du verbe avec un sujet inversé, un pronom écran (les, leur), un sujet complexe (le groupe des…) ou le pronom relatif « qui ».',
    badge: {
      id: 'badge-orth-39',
      title: 'Démineur des Accords Pièges',
      subtitle: 'Accords verbaux complexes maîtrisés',
      icon: 'spark',
    },
    lesson: {
      introSituation: {
        contextLabel: 'Pièges classiques de dictée en CM2',
        text: '« La directrice les écoute. C’est toi qui aides Paul. Dans la salle arrivent les élèves. »',
        observation:
          'Même quand un autre mot se glisse devant le verbe, ou quand le sujet est caché derrière le verbe ou derrière « qui », cherche toujours QUI fait l’action !',
      },
      sections: [
        {
          heading: '1. Les 4 grands pièges d’accord en CM2',
          explanation: 'Apprends à les reconnaître instantanément :',
          bullets: [
            'Le pronom écran (le, la, les, leur) devant le verbe : « Elle les rassure » (sujet = Elle, singulier !). « Les amis le soutiennent » (sujet = Les amis, pluriel !).',
            'Le sujet inversé après le verbe : « Sous le préau jouent les enfants. »',
            'Le GN avec complément du nom : « L’équipe des délégués prépare la fête » (noyau = L’équipe, singulier !).',
            'Le pronom relatif « qui » : le verbe s’accorde avec le mot que remplace « qui » (son antécédent) : « C’est moi qui parle » / « C’est toi qui parles » / « Ce sont eux qui parlent ».',
          ],
        },
        {
          heading: '2. Un même sujet pour plusieurs verbes',
          explanation:
            'Pense à accorder TOUS les verbes d’une énumération : « Les témoins s’approchent, rassurent Paul et préviennent un adulte. »',
        },
      ],
      visual: {
        type: 'table',
        title: 'Les 4 pièges et le bon réflexe',
        headers: ['Piège', 'Exemple', 'Vrai sujet → Accord'],
        rows: [
          ['Pronom écran', 'Le maître les félicite.', 'Le maître (il) → félicite'],
          ['Sujet inversé', 'Dans la cour brillent nos dessins.', 'nos dessins (ils) → brillent'],
          ['GN + CDN', 'Le groupe des CM2 avance.', 'Le groupe (il) → avance'],
          ['Pronom « qui »', 'C’est toi qui décides.', 'toi (tu) → décides'],
        ],
      },
      callouts: [
        { kind: 'retenir', title: 'À retenir avec « qui »', content: '« Qui » est un miroir : il recopie la personne et le nombre du mot placé juste avant lui ! (« Les élèves qui osent parler… »).' },
        { kind: 'attention', title: 'Ne te laisse pas tromper par le mot le plus proche !', content: 'Dans « Le courage de ces enfants impressionne », c’est « Le courage » (singulier) qui impressionne !' },
      ],
    },
    exercises: [
      {
        id: 'orth-39-ex-1',
        type: 'texte_trous',
        title: 'Déjouer le pronom écran',
        instruction: 'Accorde le verbe avec son VRAI sujet (et pas avec le pronom écran !).',
        difficulty: 1,
        mode: 'choices',
        items: [
          { id: 't1', before: 'La maîtresse les ', after: ' calmement.', choices: ['écoute', 'écoutent'], acceptedAnswers: ['écoute'], explanation: 'Sujet = La maîtresse (singulier) → écoute.' },
          { id: 't2', before: 'Ses amis le ', after: ' chaque matin.', choices: ['salue', 'saluent'], acceptedAnswers: ['saluent'], explanation: 'Sujet = Ses amis (pluriel) → saluent.' },
          { id: 't3', before: 'Nora leur ', after: ' les règles du jeu.', choices: ['explique', 'expliquent'], acceptedAnswers: ['explique'], explanation: 'Sujet = Nora (singulier) → explique.' },
          { id: 't4', before: 'Les délégués la ', after: ' vers la salle.', choices: ['guide', 'guident'], acceptedAnswers: ['guident'], explanation: 'Sujet = Les délégués (pluriel) → guident.' },
        ],
      },
      {
        id: 'orth-39-ex-2',
        type: 'texte_trous',
        title: 'Accorder le verbe après le pronom « qui »',
        instruction: 'Regarde le mot remplacé par « qui » pour conjuguer au présent.',
        difficulty: 2,
        mode: 'input',
        items: [
          { id: 't1', before: 'C’est toi qui ', after: ' (proposer) le jeu aujourd’hui.', hint: 'qui = toi (tu)', acceptedAnswers: ['proposes'], explanation: 'Toi → tu proposes (-es).' },
          { id: 't2', before: 'Ce sont eux qui ', after: ' (aider) le nouvel élève.', hint: 'qui = eux (ils)', acceptedAnswers: ['aident'], explanation: 'Eux → ils aident (-ent).' },
          { id: 't3', before: 'C’est nous qui ', after: ' (organiser) la médiation.', hint: 'qui = nous', acceptedAnswers: ['organisons'], explanation: 'Nous → organisons (-ons).' },
        ],
      },
      {
        id: 'orth-39-ex-3',
        type: 'qcm',
        title: 'Sujet inversé et GN complexe',
        instruction: 'Choisis l’accord exact.',
        difficulty: 2,
        questions: [
          { id: 'q1', prompt: '« Sur les murs du couloir … nos affiches solidaires. »', options: ['brille', 'brillent'], correctIndex: 1, explanation: 'Sujet inversé : « nos affiches solidaires » (pluriel) → brillent.' },
          { id: 'q2', prompt: '« La classe des CM2 … une pièce de théâtre sur le respect. »', options: ['prépare', 'préparent'], correctIndex: 0, explanation: 'Nom noyau du sujet : « La classe » (singulier) → prépare.' },
          { id: 'q3', prompt: '« “Merci pour ton aide !” … les deux frères. »', options: ['répondit', 'répondirent'], correctIndex: 1, explanation: 'Sujet inversé : « les deux frères » (pluriel) → répondirent.' },
        ],
      },
      {
        id: 'orth-39-ex-4',
        type: 'correction',
        title: 'Corriger les accords complexes',
        instruction: 'Corrige chaque verbe mal accordé.',
        difficulty: 3,
        items: [
          { id: 'cr1', sentenceBefore: 'Les élèves de cette école ', wrongOrBaseSegment: 'pratique', sentenceAfter: ' la bienveillance.', hint: 'Nom noyau = Les élèves (pluriel).', acceptedAnswers: ['pratiquent'], explanation: 'Les élèves pratiquent (-ent).' },
          { id: 'cr2', sentenceBefore: 'C’est toi qui ', wrongOrBaseSegment: 'a', sentenceAfter: ' eu cette bonne idée.', hint: 'qui = toi (tu).', acceptedAnswers: ['as'], explanation: 'Tu as → C’est toi qui as.' },
          { id: 'cr3', sentenceBefore: 'Ils s’approchent, sourient et ', wrongOrBaseSegment: 'invite', sentenceAfter: ' Paul.', hint: 'Même sujet pluriel « Ils » pour les 3 verbes !', acceptedAnswers: ['invitent'], explanation: 'Ils invitent (-ent).' },
        ],
      },
      {
        id: 'orth-39-ex-5',
        type: 'vrai_faux',
        title: 'Vrai ou faux sur les cas particuliers d’accord',
        instruction: 'Vérifie si chaque phrase est juste.',
        difficulty: 3,
        items: [
          { id: 'vf1', statement: '« Le surveillant les appelle aussitôt. » est correctement accordée.', isTrue: true, explanation: 'Vrai ! Sujet singulier « Le surveillant » → appelle.' },
          { id: 'vf2', statement: '« Les amis de Paul l’attendent près du portail. » est correctement accordée.', isTrue: true, explanation: 'Vrai ! Sujet pluriel « Les amis » → attendent.' },
          { id: 'vf3', statement: '« C’est moi qui défends mon camarade. » comporte une erreur.', isTrue: false, explanation: 'Faux ! Elle est juste : moi → je défends (-s).' },
        ],
      },
    ],
  },
];
