import type { ChapterDefinition } from '../types/curriculum';

export const CONJUGAISON_PRESENT_FUTUR: ChapterDefinition[] = [
  {
    id: 'conj-rev-1',
    domainId: 'conjugaison',
    numberLabel: 'Rév.',
    sectionTitle: 'Révisions',
    title: 'L’infinitif et la conjugaison du verbe',
    shortDescription:
      'Retrouver l’infinitif d’un verbe, distinguer radical et terminaison, et situer une action dans le passé, le présent ou le futur.',
    badge: {
      id: 'badge-conj-rev-1',
      title: 'Repère du Temps',
      subtitle: 'Infinitif et temps maîtrisés',
      icon: 'clock',
    },
    lesson: {
      introSituation: {
        contextLabel: 'Révision · La frise du temps',
        text: '« Hier, Maya a consolé son voisin. Aujourd’hui, ils jouent ensemble. Demain, ils présenteront leur exposé. »',
        observation:
          'Le verbe change de forme selon la personne (je, tu, il…) et le moment (passé, présent, futur) : on dit qu’il se conjugue.',
      },
      sections: [
        {
          heading: '1. Radical, terminaison et infinitif',
          explanation:
            'Un verbe conjugué est composé de deux parties : le radical (qui porte le sens) et la terminaison (qui marque la personne et le temps). Pour trouver son infinitif, utilise « Il faut… » :',
          examples: [
            { sentence: 'nous écout-ons → infinitif : écouter (1er groupe)', highlight: 'écout- / -ons' },
            { sentence: 'ils chois-issent → infinitif : choisir (2e groupe)', highlight: 'chois- / -issent' },
          ],
        },
        {
          heading: '2. Temps simples et temps composés',
          explanation:
            'Un verbe peut se conjuguer en un seul mot (temps simple : présent, imparfait, futur, passé simple) ou en deux mots avec être ou avoir + participe passé (temps composé : passé composé, plus-que-parfait).',
        },
      ],
      visual: {
        type: 'comparison',
        title: 'Les 3 moments sur la ligne du temps',
        columns: [
          { heading: 'Passé (hier)', subtitle: 'Imparfait, passé composé, passé simple', examples: ['Il a aidé son ami.', 'Ils jouaient ensemble.'], accent: 'teal' },
          { heading: 'Présent (maintenant)', subtitle: 'Présent de l’indicatif', examples: ['Nous écoutons chacun.', 'Tu respectes les règles.'], accent: 'green' },
          { heading: 'Futur (demain)', subtitle: 'Futur simple', examples: ['Nous réussirons ensemble.', 'Elle parlera à un adulte.'], accent: 'amber' },
        ],
      },
      callouts: [
        {
          kind: 'retenir',
          title: 'À retenir',
          content:
            'Pour savoir si un verbe en -ir appartient au 2e groupe, conjugue-le avec « nous » au présent : s’il fait -issons (nous réussissons), c’est le 2e groupe ; sinon (nous venons), c’est le 3e groupe !',
        },
        {
          kind: 'astuce',
          title: 'Les 6 personnes de conjugaison',
          content:
            'Singulier : je (1re), tu (2e), il/elle/on (3e). Pluriel : nous (1re), vous (2e), ils/elles (3e).',
        },
      ],
    },
    exercises: [
      {
        id: 'conj-rev-1-ex-1',
        type: 'classement',
        title: 'Passé, présent ou futur ?',
        instruction: 'Situe chaque phrase sur la ligne du temps.',
        difficulty: 1,
        categories: [
          { id: 'passe', label: 'Passé' },
          { id: 'present', label: 'Présent' },
          { id: 'futur', label: 'Futur' },
        ],
        items: [
          { id: 'c1', text: 'Hier, Paul a défendu son ami.', categoryId: 'passe', explanation: '« a défendu » est au passé composé.' },
          { id: 'c2', text: 'Aujourd’hui, nous partageons les jeux.', categoryId: 'present', explanation: '« partageons » est au présent.' },
          { id: 'c3', text: 'Demain, la classe créera une charte.', categoryId: 'futur', explanation: '« créera » est au futur simple.' },
          { id: 'c4', text: 'Autrefois, il restait timide.', categoryId: 'passe', explanation: '« restait » est à l’imparfait (passé).' },
          { id: 'c5', text: 'Bientôt, tu connaîtras tout le monde.', categoryId: 'futur', explanation: '« connaîtras » est au futur simple.' },
          { id: 'c6', text: 'En ce moment, Nora écoute Sam.', categoryId: 'present', explanation: '« écoute » est au présent.' },
        ],
      },
      {
        id: 'conj-rev-1-ex-2',
        type: 'texte_trous',
        title: 'Retrouver l’infinitif du verbe',
        instruction: 'Écris l’infinitif de chaque verbe conjugué entre parenthèses.',
        difficulty: 1,
        mode: 'input',
        items: [
          { id: 't1', before: 'Ils (rassurent) le nouvel élève → ', after: '.', hint: '1er groupe', acceptedAnswers: ['rassurer'], explanation: 'Il faut rassurer.' },
          { id: 't2', before: 'Nous (grandissons) ensemble → ', after: '.', hint: '2e groupe', acceptedAnswers: ['grandir'], explanation: 'Il faut grandir.' },
          { id: 't3', before: 'Vous (faites) preuve de respect → ', after: '.', hint: '3e groupe', acceptedAnswers: ['faire'], explanation: 'Il faut faire.' },
          { id: 't4', before: 'Elle (prend) la défense de Tom → ', after: '.', hint: '3e groupe', acceptedAnswers: ['prendre'], explanation: 'Il faut prendre.' },
        ],
      },
      {
        id: 'conj-rev-1-ex-3',
        type: 'qcm',
        title: 'Temps simple ou temps composé ?',
        instruction: 'Observe la forme du verbe dans chaque phrase.',
        difficulty: 2,
        questions: [
          { id: 'q1', prompt: '« Les élèves ont préparé un débat. »', options: ['Temps simple', 'Temps composé'], correctIndex: 1, explanation: '« ont préparé » = auxiliaire avoir + participe passé → temps composé.' },
          { id: 'q2', prompt: '« Vous écouterez attentivement votre voisin. »', options: ['Temps simple', 'Temps composé'], correctIndex: 0, explanation: '« écouterez » est formé d’un seul mot → temps simple (futur).' },
          { id: 'q3', prompt: '« Elle était venue aider son camarade. »', options: ['Temps simple', 'Temps composé'], correctIndex: 1, explanation: '« était venue » = auxiliaire être + participe passé → temps composé.' },
        ],
      },
      {
        id: 'conj-rev-1-ex-4',
        type: 'association',
        title: 'Associer chaque pronom à sa personne',
        instruction: 'Relie chaque pronom sujet à sa personne grammaticale.',
        difficulty: 2,
        leftHeader: 'Pronom sujet',
        rightHeader: 'Personne',
        pairs: [
          { id: 'p1', left: 'Je / J’', right: '1re personne du singulier', explanation: 'Celui qui parle.' },
          { id: 'p2', left: 'Tu', right: '2e personne du singulier', explanation: 'Celui à qui l’on parle.' },
          { id: 'p3', left: 'Nous', right: '1re personne du pluriel', explanation: 'Le groupe incluant celui qui parle.' },
          { id: 'p4', left: 'Ils / Elles', right: '3e personne du pluriel', explanation: 'Les personnes dont on parle.' },
        ],
      },
      {
        id: 'conj-rev-1-ex-5',
        type: 'vrai_faux',
        title: 'Vrai ou faux sur les groupes et l’infinitif',
        instruction: 'Vérifie tes réflexes de conjugaison.',
        difficulty: 3,
        items: [
          { id: 'vf1', statement: '« Partir » appartient au 2e groupe car il se termine par -ir.', isTrue: false, explanation: 'Faux ! On dit « nous partons » (pas « partissons ») → 3e groupe.' },
          { id: 'vf2', statement: 'Le radical d’un verbe régulier reste identique à presque toutes les personnes.', isTrue: true, explanation: 'Vrai ! Ex. : parl-e, parl-es, parl-ons, parl-ez.' },
          { id: 'vf3', statement: '« Aller » est un verbe du 3e groupe.', isTrue: true, explanation: 'Vrai ! C’est le seul verbe en -er qui appartient au 3e groupe.' },
        ],
      },
    ],
  },
  {
    id: 'conj-rev-2',
    domainId: 'conjugaison',
    numberLabel: 'Rév.',
    sectionTitle: 'Révisions',
    title: 'Les terminaisons régulières des verbes conjugués',
    shortDescription:
      'Connaître les régularités des terminaisons personnelles (-s avec tu, -ons avec nous, -ez avec vous, -nt avec ils/elles) pour éviter les fautes.',
    badge: {
      id: 'badge-conj-rev-2',
      title: 'Clé des Terminaisons',
      subtitle: 'Terminaisons régulières maîtrisées',
      icon: 'star',
    },
    lesson: {
      introSituation: {
        contextLabel: 'Révision · Des repères qui marchent presque toujours !',
        text: '« Tu écoutes, tu écoutais, tu écouteras. Nous aidons, nous aidions, nous aiderons. Ils partagent, ils partageaient, ils partageront. »',
        observation:
          'D’un temps à l’autre, les marques de personne reviennent presque toujours : -s avec « tu », -ons avec « nous », -ez avec « vous », -nt avec « ils/elles » !',
      },
      sections: [
        {
          heading: '1. Les grandes régularités par personne',
          explanation:
            'Retenir ces repères évite 80 % des fautes de conjugaison en CM2 :',
          bullets: [
            'Avec « tu » : presque TOUJOURS un -s final (sauf tu peux, tu veux, tu vaux → -x).',
            'Avec « nous » : presque TOUJOURS -ons (sauf nous sommes et le passé simple).',
            'Avec « vous » : presque TOUJOURS -ez (sauf vous êtes, vous dites, vous faites et le passé simple).',
            'Avec « ils / elles » : TOUJOURS -nt (-ent ou -ont).',
          ],
        },
        {
          heading: '2. Attention aux lettres muettes avec je / tu / il',
          explanation:
            'À l’oral, « je parle / tu parles / il parle / ils parlent » s’entendent pareil ! Il faut toujours regarder le sujet pour choisir la bonne terminaison muette.',
        },
      ],
      visual: {
        type: 'table',
        title: 'Les marques régulières des personnes',
        headers: ['Personne', 'Marque régulière', 'Exemples (présent / imparfait / futur)'],
        rows: [
          ['tu', '-s (ou -x)', 'tu aides · tu aidais · tu aideras'],
          ['nous', '-ons', 'nous aidons · nous aidions · nous aiderons'],
          ['vous', '-ez', 'vous aidez · vous aidiez · vous aiderez'],
          ['ils / elles', '-nt (-ent / -ont)', 'ils aident · ils aidaient · ils aideront'],
        ],
      },
      callouts: [
        {
          kind: 'retenir',
          title: 'À retenir',
          content:
            '« Tu » promène toujours son « s » en laisse ! (sauf veux, peux, vaux qui prennent -x).',
        },
        {
          kind: 'attention',
          title: 'Les 3 exceptions célèbres avec « vous »',
          content:
            'Au présent, seuls 3 verbes ne finissent pas par -ez avec « vous » : vous êtes, vous dites, vous faites !',
        },
      ],
    },
    exercises: [
      {
        id: 'conj-rev-2-ex-1',
        type: 'texte_trous',
        title: 'Choisir la bonne terminaison muette',
        instruction: 'Complète chaque phrase en accordant le verbe avec son sujet.',
        difficulty: 1,
        mode: 'choices',
        items: [
          { id: 't1', before: 'Tu ', after: ' toujours ton voisin avec respect.', choices: ['écoute', 'écoutes', 'écoutent'], acceptedAnswers: ['écoutes'], explanation: 'Avec « tu », il faut toujours un -s.' },
          { id: 't2', before: 'Les élèves ', after: ' un jeu pour tous.', choices: ['propose', 'proposes', 'proposent'], acceptedAnswers: ['proposent'], explanation: 'Sujet pluriel → terminaison -nt (-ent).' },
          { id: 't3', before: 'Nous ', after: ' ensemble contre les moqueries.', choices: ['agissons', 'agissez', 'agissent'], acceptedAnswers: ['agissons'], explanation: 'Avec « nous », la terminaison est -ons.' },
          { id: 't4', before: 'Vous ', after: ' preuve de beaucoup de courage.', choices: ['faisez', 'faites', 'font'], acceptedAnswers: ['faites'], explanation: 'Exception célèbre : « vous faites » (pas faisez !).' },
        ],
      },
      {
        id: 'conj-rev-2-ex-2',
        type: 'association',
        title: 'Relier sujet et terminaison régulière',
        instruction: 'Associe chaque sujet à la terminaison qui lui correspond.',
        difficulty: 1,
        leftHeader: 'Sujet',
        rightHeader: 'Verbe correctement terminé',
        pairs: [
          { id: 'p1', left: 'Tu', right: 'rassurais ton ami.', explanation: 'Tu → -s.' },
          { id: 'p2', left: 'Nous', right: 'rassurerons ton ami.', explanation: 'Nous → -ons.' },
          { id: 'p3', left: 'Vous', right: 'rassurez ton ami.', explanation: 'Vous → -ez.' },
          { id: 'p4', left: 'Elles', right: 'rassurent ton ami.', explanation: 'Elles → -nt.' },
        ],
      },
      {
        id: 'conj-rev-2-ex-3',
        type: 'correction',
        title: 'Corriger les terminaisons fautives',
        instruction: 'Corrige la terminaison mal accordée avec le sujet.',
        difficulty: 2,
        items: [
          { id: 'cr1', sentenceBefore: 'Tu ', wrongOrBaseSegment: 'partage', sentenceAfter: ' volontiers ton goûter.', hint: 'N’oublie pas la marque de « tu ».', acceptedAnswers: ['partages'], explanation: 'Avec « tu » : tu partages (-es).' },
          { id: 'cr2', sentenceBefore: 'Vous ', wrongOrBaseSegment: 'disez', sentenceAfter: ' merci à la médiatrice.', hint: 'Attention au verbe « dire » avec vous !', acceptedAnswers: ['dites'], explanation: 'On dit « vous dites ».' },
          { id: 'cr3', sentenceBefore: 'Mes camarades ', wrongOrBaseSegment: 'écoute', sentenceAfter: ' la consigne.', hint: 'Sujet pluriel : ils/elles.', acceptedAnswers: ['écoutent'], explanation: '3e personne du pluriel → -ent.' },
        ],
      },
      {
        id: 'conj-rev-2-ex-4',
        type: 'qcm',
        title: 'Identifier le sujet grâce à la terminaison',
        instruction: 'Quel pronom sujet peut aller devant chacun de ces verbes ?',
        difficulty: 2,
        questions: [
          { id: 'q1', prompt: '« … accueillions tous les élèves. »', options: ['Je', 'Nous', 'Vous', 'Ils'], correctIndex: 1, explanation: 'La terminaison -ions correspond à « Nous ».' },
          { id: 'q2', prompt: '« … viendront aider le groupe. »', options: ['Nous', 'Vous', 'Ils', 'Tu'], correctIndex: 2, explanation: 'La terminaison -ont correspond à « Ils / Elles ».' },
          { id: 'q3', prompt: '« … peux compter sur moi. »', options: ['Tu', 'Il', 'Nous', 'Vous'], correctIndex: 0, explanation: '« peux » (-x) se conjugue avec « je » ou « tu ».' },
        ],
      },
      {
        id: 'conj-rev-2-ex-5',
        type: 'vrai_faux',
        title: 'Vrai ou faux sur les terminaisons',
        instruction: 'Indique si chaque règle est vraie ou fausse.',
        difficulty: 3,
        items: [
          { id: 'vf1', statement: 'Avec « ils » ou « elles », un verbe conjugué se termine toujours par -nt.', isTrue: true, explanation: 'Vrai ! (-ent au présent/imparfait/passé simple, -ont au futur).' },
          { id: 'vf2', statement: 'Avec « vous », on écrit « vous faisez » au présent.', isTrue: false, explanation: 'Faux ! C’est une exception : « vous faites ».' },
          { id: 'vf3', statement: 'Avec « tu », un verbe du 1er groupe au présent se termine par -es.', isTrue: true, explanation: 'Vrai ! Ex. : tu écoutes, tu respectes.' },
        ],
      },
    ],
  },
  {
    id: 'conj-17',
    domainId: 'conjugaison',
    numberLabel: '17',
    sectionTitle: 'Le présent',
    title: 'Le présent des verbes du 1er groupe',
    shortDescription:
      'Conjuguer les verbes en -er au présent, y compris les particularités en -cer, -ger, -yer, -eler/-eter.',
    badge: {
      id: 'badge-conj-17',
      title: 'Chronométreur du 1er Groupe',
      subtitle: 'Présent du 1er groupe maîtrisé',
      icon: 'clock',
    },
    lesson: {
      introSituation: {
        contextLabel: 'Au quotidien · Présent d’habitude',
        text: '« Chaque jour, nous encourageons nos camarades, nous commençons la classe dans le calme et tu essaies d’inclure tout le monde. »',
        observation:
          'Attention aux petits ajustements orthographiques : « encourageons » garde un « e », « commençons » prend un « ç », et « essaies » change le « y » en « i » !',
      },
      sections: [
        {
          heading: '1. Les terminaisons régulières du 1er groupe',
          explanation:
            'On garde le radical et on ajoute : -e, -es, -e, -ons, -ez, -ent (parler → je parle, tu parles, il parle, nous parlons, vous parlez, ils parlent).',
        },
        {
          heading: '2. Les particularités orthographiques à connaître en CM2',
          explanation: 'Pour conserver le bon son, certains verbes du 1er groupe modifient une lettre :',
          bullets: [
            'Verbes en -ger : on ajoute un « e » devant -ons pour garder le son [ʒ] → nous partageons, nous encourageons.',
            'Verbes en -cer : le « c » prend une cédille devant -ons pour garder le son [s] → nous commençons, nous avançons.',
            'Verbes en -oyer / -uyer : le « y » devient « i » devant un e muet → j’appuie, tu nettoies (mais nous appuyons).',
            'Verbes en -eler / -eter : souvent double consonne (j’appelle, tu jettes) ou accent grave (j’achète).',
          ],
        },
      ],
      visual: {
        type: 'table',
        title: 'Les verbes particuliers du 1er groupe au présent',
        headers: ['Type', 'Infinitif', 'Je / Tu / Il', 'Nous (piège !)'],
        rows: [
          ['Régulier', 'écouter', 'j’écoute, tu écoutes', 'nous écoutons'],
          ['En -ger', 'partager', 'je partage, il partage', 'nous partageons (-eons)'],
          ['En -cer', 'commencer', 'je commence, tu commences', 'nous commençons (-çons)'],
          ['En -yer', 'essayer / appuyer', 'j’essaie, j’appuie', 'nous essayons, nous appuyons'],
        ],
      },
      callouts: [
        {
          kind: 'retenir',
          title: 'À retenir',
          content:
            'Au présent du 1er groupe, les terminaisons sont toujours : -e, -es, -e, -ons, -ez, -ent. Pense à -eons (-ger) et -çons (-cer) avec « nous » !',
        },
        {
          kind: 'astuce',
          title: 'Relis à voix haute !',
          content:
            'Si tu écris « nous partagons », cela se lit « parta-gon » ! Le « e » dans « partageons » sauve le son [ʒ].',
        },
      ],
    },
    exercises: [
      {
        id: 'conj-17-ex-1',
        type: 'texte_trous',
        title: 'Conjuguer les verbes réguliers au présent',
        instruction: 'Conjugue chaque verbe du 1er groupe au présent.',
        difficulty: 1,
        mode: 'input',
        items: [
          { id: 't1', before: 'Tu ', after: ' (écouter) ton camarade avec attention.', hint: 'tu → -es', acceptedAnswers: ['écoutes'], explanation: 'Tu écoutes (-es).' },
          { id: 't2', before: 'Les délégués ', after: ' (organiser) un jeu collectif.', hint: 'ils → -ent', acceptedAnswers: ['organisent'], explanation: 'Les délégués organisent (-ent).' },
          { id: 't3', before: 'Je ', after: ' (respecter) les différences de chacun.', hint: 'je → -e', acceptedAnswers: ['respecte'], explanation: 'Je respecte (-e).' },
          { id: 't4', before: 'Vous ', after: ' (aider) les nouveaux élèves.', hint: 'vous → -ez', acceptedAnswers: ['aidez'], explanation: 'Vous aidez (-ez).' },
        ],
      },
      {
        id: 'conj-17-ex-2',
        type: 'texte_trous',
        title: 'Maîtriser les verbes en -ger et -cer avec « nous »',
        instruction: 'Complète au présent avec « nous » sans oublier le « e » ou le « ç ».',
        difficulty: 2,
        mode: 'input',
        items: [
          { id: 't1', before: 'Nous ', after: ' (partager) nos feutres.', hint: 'Verbe en -ger → -eons', acceptedAnswers: ['partageons'], explanation: 'Nous partageons (e devant ons).' },
          { id: 't2', before: 'Nous ', after: ' (encourager) notre équipe.', hint: 'Verbe en -ger → -eons', acceptedAnswers: ['encourageons'], explanation: 'Nous encourageons.' },
          { id: 't3', before: 'Nous ', after: ' (commencer) le conseil de classe.', hint: 'Verbe en -cer → -çons', acceptedAnswers: ['commençons'], explanation: 'Nous commençons (ç devant ons).' },
          { id: 't4', before: 'Nous ', after: ' (avancer) tous ensemble.', hint: 'Verbe en -cer → -çons', acceptedAnswers: ['avançons'], explanation: 'Nous avançons.' },
        ],
      },
      {
        id: 'conj-17-ex-3',
        type: 'qcm',
        title: 'Les verbes en -yer, -eler et -eter',
        instruction: 'Choisis la bonne orthographe au présent.',
        difficulty: 2,
        questions: [
          { id: 'q1', prompt: '« Elle … un adulte dès qu’un élève est en danger. » (appeler)', options: ['appele', 'appelle', 'appelles'], correctIndex: 1, explanation: '« appeler » double le l devant un e muet : elle appelle.' },
          { id: 'q2', prompt: '« Tu … ton ami qui hésite à parler. » (appuyer)', options: ['appuyes', 'appuies', 'appuie'], correctIndex: 1, explanation: 'Verbe en -uyer : le y devient i devant e muet → tu appuies.' },
          { id: 'q3', prompt: '« Nous … de résoudre la dispute calmement. » (essayer)', options: ['essaions', 'essayons', 'essayeons'], correctIndex: 1, explanation: 'Devant -ons, on garde le « y » : nous essayons.' },
        ],
      },
      {
        id: 'conj-17-ex-4',
        type: 'correction',
        title: 'Corriger les fautes du 1er groupe',
        instruction: 'Corrige la forme verbale mal orthographiée.',
        difficulty: 2,
        items: [
          { id: 'cr1', sentenceBefore: 'Nous ', wrongOrBaseSegment: 'protégons', sentenceAfter: ' les plus jeunes.', hint: 'Verbe en -ger : garde le son [ʒ].', acceptedAnswers: ['protégeons'], explanation: 'On ajoute un « e » : nous protégeons.' },
          { id: 'cr2', sentenceBefore: 'Nous ', wrongOrBaseSegment: 'lancons', sentenceAfter: ' une campagne contre le harcèlement.', hint: 'Verbe en -cer : il faut une cédille.', acceptedAnswers: ['lançons'], explanation: 'On écrit « nous lançons » avec un ç.' },
          { id: 'cr3', sentenceBefore: 'Ils ', wrongOrBaseSegment: 'apellent', sentenceAfter: ' le 3018 pour demander conseil.', hint: '2 p et 2 l au verbe appeler.', acceptedAnswers: ['appellent'], explanation: 'Ils appellent (deux p, deux l).' },
        ],
      },
      {
        id: 'conj-17-ex-5',
        type: 'vrai_faux',
        title: 'Vrai ou faux : pièges du 1er groupe',
        instruction: 'Indique si chaque conjugaison au présent est correcte.',
        difficulty: 3,
        items: [
          { id: 'vf1', statement: '« Je crée une affiche sur l’amitié. » est correctement conjugué.', isTrue: true, explanation: 'Vrai ! Créer → radical cré- + -e = je crée.' },
          { id: 'vf2', statement: '« Nous changons d’équipe à chaque tour. » est correct.', isTrue: false, explanation: 'Faux ! Il manque le « e » : « nous changeons ».' },
          { id: 'vf3', statement: '« Ils s’entraident chaque jour. » est correct.', isTrue: true, explanation: 'Vrai ! 3e personne du pluriel → -ent.' },
        ],
      },
    ],
  },
  {
    id: 'conj-18',
    domainId: 'conjugaison',
    numberLabel: '18',
    sectionTitle: 'Le présent',
    title: 'Le présent des verbes du 2e groupe',
    shortDescription:
      'Conjuguer tous les verbes du 2e groupe (-ir / -issons) au présent avec -is, -is, -it, -issons, -issez, -issent.',
    badge: {
      id: 'badge-conj-18',
      title: 'Maître du -issons',
      subtitle: 'Présent du 2e groupe maîtrisé',
      icon: 'spark',
    },
    lesson: {
      introSituation: {
        contextLabel: 'Coopérer · Agir ensemble',
        text: '« Je choisis l’écoute, tu agis avec courage, nous réussissons à apaiser le conflit et les élèves applaudissent. »',
        observation:
          'Tous ces verbes se terminent par -ir et prennent -iss- au pluriel : ce sont des verbes du 2e groupe, 100 % réguliers !',
      },
      sections: [
        {
          heading: '1. Les 6 terminaisons régulières du 2e groupe',
          explanation:
            'On retire -ir de l’infinitif et on ajoute : -is, -is, -it, -issons, -issez, -issent.',
          examples: [
            { sentence: 'agir : j’agis, tu agis, il agit, nous agissons, vous agissez, ils agissent', highlight: '-is, -is, -it, -issons, -issez, -issent' },
          ],
        },
        {
          heading: '2. Ne pas confondre avec le 3e groupe en -ir',
          explanation:
            '« Choisir, finir, réussir, grandir, applaudir, réfléchir, unir, obéir » font -issons (2e groupe). En revanche, « partir, sortir, dormir, venir » font -ons (3e groupe : nous partons).',
        },
      ],
      visual: {
        type: 'table',
        title: 'Conjugaison modèle : choisir & agir',
        headers: ['Pronom', 'choisir', 'agir', 'Terminaison'],
        rows: [
          ['je / j’', 'choisis', 'agis', '-is'],
          ['tu', 'choisis', 'agis', '-is'],
          ['il / elle / on', 'choisit', 'agit', '-it'],
          ['nous', 'choisissons', 'agissons', '-issons'],
          ['vous', 'choisissez', 'agissez', '-issez'],
          ['ils / elles', 'choisissent', 'agissent', '-issent'],
        ],
      },
      callouts: [
        {
          kind: 'retenir',
          title: 'À retenir',
          content:
            'Au singulier, on entend [i] mais on écrit toujours une lettre muette : -is (je/tu) et -it (il/elle/on). Au pluriel, pense aux deux « s » (-issons, -issez, -issent) !',
        },
        {
          kind: 'astuce',
          title: 'Attention au piège de « choisir » vs « courir »',
          content:
            'Fais le test mental avec « nous » : « nous choisissons » (2e groupe) mais « nous courons » (3e groupe → il court, pas il courit !).',
        },
      ],
    },
    exercises: [
      {
        id: 'conj-18-ex-1',
        type: 'texte_trous',
        title: 'Conjuguer les verbes du 2e groupe au présent',
        instruction: 'Écris chaque verbe entre parenthèses au présent de l’indicatif.',
        difficulty: 1,
        mode: 'input',
        items: [
          { id: 't1', before: 'Je ', after: ' (choisir) de rester calme.', hint: 'je → -is', acceptedAnswers: ['choisis'], explanation: 'Je choisis (-is).' },
          { id: 't2', before: 'Elle ', after: ' (réfléchir) avant de répondre.', hint: 'elle → -it', acceptedAnswers: ['réfléchit'], explanation: 'Elle réfléchit (-it).' },
          { id: 't3', before: 'Nous ', after: ' (unir) nos forces contre les moqueries.', hint: 'nous → -issons', acceptedAnswers: ['unissons'], explanation: 'Nous unissons (-issons).' },
          { id: 't4', before: 'Les élèves ', after: ' (applaudir) le discours des délégués.', hint: 'ils → -issent', acceptedAnswers: ['applaudissent'], explanation: 'Les élèves applaudissent (-issent).' },
        ],
      },
      {
        id: 'conj-18-ex-2',
        type: 'classement',
        title: '2e groupe (-issons) ou 3e groupe ?',
        instruction: 'Trie ces verbes en -ir selon leur groupe.',
        difficulty: 1,
        categories: [
          { id: 'g2', label: '2e groupe (nous -issons)' },
          { id: 'g3', label: '3e groupe (pas -issons)' },
        ],
        items: [
          { id: 'c1', text: 'réussir', categoryId: 'g2', explanation: 'Nous réussissons → 2e groupe.' },
          { id: 'c2', text: 'venir', categoryId: 'g3', explanation: 'Nous venons → 3e groupe.' },
          { id: 'c3', text: 'obéir', categoryId: 'g2', explanation: 'Nous obéissons → 2e groupe.' },
          { id: 'c4', text: 'partir', categoryId: 'g3', explanation: 'Nous partons → 3e groupe.' },
          { id: 'c5', text: 'grandir', categoryId: 'g2', explanation: 'Nous grandissons → 2e groupe.' },
          { id: 'c6', text: 'soutenir', categoryId: 'g3', explanation: 'Nous soutenons → 3e groupe.' },
        ],
      },
      {
        id: 'conj-18-ex-3',
        type: 'qcm',
        title: 'Choisir la bonne forme au présent',
        instruction: 'Attention aux lettres muettes -is / -it et au double s !',
        difficulty: 2,
        questions: [
          { id: 'q1', prompt: '« On … tous ensemble lorsque la classe s’entraide. » (grandir)', options: ['grandis', 'grandit', 'grandissent'], correctIndex: 1, explanation: '« On » se conjugue toujours à la 3e personne du singulier → grandit.' },
          { id: 'q2', prompt: '« Vous … le projet d’affiches avant vendredi. » (finir)', options: ['finisez', 'finissez', 'finissent'], correctIndex: 1, explanation: 'Deux « s » au pluriel du 2e groupe : vous finissez.' },
          { id: 'q3', prompt: '« Tu … à ton ami qui a été blessé ? » (compatir)', options: ['compati', 'compatis', 'compatit'], correctIndex: 1, explanation: 'Avec « tu » → -is : tu compatis.' },
        ],
      },
      {
        id: 'conj-18-ex-4',
        type: 'correction',
        title: 'Corriger les fautes du 2e groupe',
        instruction: 'Corrige la terminaison incorrecte dans chaque phrase.',
        difficulty: 2,
        items: [
          { id: 'cr1', sentenceBefore: 'Les médiateurs ', wrongOrBaseSegment: 'agisent', sentenceAfter: ' avec justesse.', hint: 'Il faut deux s pour faire le son [s].', acceptedAnswers: ['agissent'], explanation: 'Avec deux « s » : agissent.' },
          { id: 'cr2', sentenceBefore: 'Paul ', wrongOrBaseSegment: 'réussis', sentenceAfter: ' à surmonter sa timidité.', hint: 'Sujet = il (3e pers. sing.).', acceptedAnswers: ['réussit'], explanation: '3e personne du singulier → -it : réussit.' },
          { id: 'cr3', sentenceBefore: 'Nous ', wrongOrBaseSegment: 'choisons', sentenceAfter: ' des jeux pour tous.', hint: '2e groupe : -issons.', acceptedAnswers: ['choisissons'], explanation: 'Nous choisissons (-issons).' },
        ],
      },
      {
        id: 'conj-18-ex-5',
        type: 'association',
        title: 'Associer sujet et verbe du 2e groupe',
        instruction: 'Relie chaque sujet au verbe conjugué au présent.',
        difficulty: 3,
        leftHeader: 'Sujet',
        rightHeader: 'Verbe du 2e groupe',
        pairs: [
          { id: 'p1', left: 'Je', right: 'bâtis une amitié sincère.', explanation: 'Je → -is.' },
          { id: 'p2', left: 'La classe', right: 'applaudit ce geste.', explanation: 'La classe (elle) → -it.' },
          { id: 'p3', left: 'Mes amis et moi', right: 'réussissons ensemble.', explanation: 'Nous → -issons.' },
          { id: 'p4', left: 'Les élèves', right: 'obéissent à la charte.', explanation: 'Ils → -issent.' },
        ],
      },
    ],
  },
  {
    id: 'conj-19',
    domainId: 'conjugaison',
    numberLabel: '19',
    sectionTitle: 'Le présent',
    title: 'Le présent des principaux verbes irréguliers du 3e groupe',
    shortDescription:
      'Conjuguer au présent être, avoir, aller, faire, dire, venir, voir, pouvoir, vouloir et prendre.',
    badge: {
      id: 'badge-conj-19',
      title: 'Expert du 3e Groupe',
      subtitle: 'Présent du 3e groupe maîtrisé',
      icon: 'shield',
    },
    lesson: {
      introSituation: {
        contextLabel: 'Verbes incontournables · Au quotidien',
        text: '« Je peux t’aider, tu viens avec nous, elle dit la vérité et nous faisons équipe ! »',
        observation:
          'Les verbes du 3e groupe changent souvent de radical au présent : il faut connaître les 10 verbes les plus fréquents sur le bout des doigts.',
      },
      sections: [
        {
          heading: '1. Les trois familles de terminaisons du 3e groupe',
          explanation: 'Au singulier du présent, les verbes du 3e groupe suivent 3 modèles :',
          bullets: [
            'Modèle général (-s, -s, -t) : venir (je viens, il vient), voir (je vois, il voit), dire (je dis, il dit), faire (je fais, il fait).',
            'Verbes en -dre (-ds, -ds, -d) : prendre (je prends, tu prends, il prend), comprendre, défendre.',
            'Pouvoir, vouloir, valoir (-x, -x, -t) : je peux, tu veux, il peut, ils peuvent, ils veulent.',
          ],
        },
        {
          heading: '2. Les formes très irrégulières à mémoriser',
          explanation:
            'Être (je suis, nous sommes, vous êtes, ils sont), Avoir (j’ai, tu as, il a, ils ont), Aller (je vais, tu vas, il va, ils vont), Faire (vous faites, ils font), Dire (vous dites).',
        },
      ],
      visual: {
        type: 'table',
        title: 'Les verbes irréguliers essentiels au présent',
        headers: ['Verbe', 'Je / Tu / Il', 'Nous / Vous / Ils'],
        rows: [
          ['aller', 'vais, vas, va', 'allons, allez, vont'],
          ['faire', 'fais, fais, fait', 'faisons, faites, font'],
          ['dire', 'dis, dis, dit', 'disons, dites, disent'],
          ['venir', 'viens, viens, vient', 'venons, venez, viennent'],
          ['pouvoir', 'peux, peux, peut', 'pouvons, pouvez, peuvent'],
          ['prendre', 'prends, prends, prend', 'prenons, prenez, prennent'],
        ],
      },
      callouts: [
        {
          kind: 'retenir',
          title: 'À retenir',
          content:
            '« Prendre » garde son « d » au singulier (je prends, il prend) mais le perd au pluriel (nous prenons, ils prennent avec 2 n !).',
        },
        {
          kind: 'attention',
          title: 'Vous faites · Vous dites',
          content:
            'Attention ! On écrit toujours « vous faites » et « vous dites » (jamais faisez ou disez).',
        },
      ],
    },
    exercises: [
      {
        id: 'conj-19-ex-1',
        type: 'texte_trous',
        title: 'Conjuguer les verbes irréguliers au présent',
        instruction: 'Écris la bonne forme au présent.',
        difficulty: 1,
        mode: 'input',
        items: [
          { id: 't1', before: 'Tu ', after: ' (pouvoir) compter sur notre aide.', hint: 'pouvoir → -x', acceptedAnswers: ['peux'], explanation: 'Tu peux (-x).' },
          { id: 't2', before: 'Elle ', after: ' (prendre) la défense de son ami.', hint: 'Verbe en -dre → -d', acceptedAnswers: ['prend'], explanation: 'Elle prend (-d, pas de -t).' },
          { id: 't3', before: 'Ils ', after: ' (aller) voir la directrice.', hint: 'aller avec ils', acceptedAnswers: ['vont'], explanation: 'Ils vont.' },
          { id: 't4', before: 'Vous ', after: ' (faire) un travail formidable.', hint: 'Attention à l’exception !', acceptedAnswers: ['faites'], explanation: 'Vous faites.' },
        ],
      },
      {
        id: 'conj-19-ex-2',
        type: 'qcm',
        title: 'Choisir la bonne terminaison (-s, -t, -d, -x)',
        instruction: 'Choisis la forme correctement orthographiée.',
        difficulty: 2,
        questions: [
          { id: 'q1', prompt: '« Je … aider le nouvel élève. » (vouloir)', options: ['veus', 'veux', 'veut'], correctIndex: 1, explanation: 'Vouloir prend un -x avec je et tu : je veux.' },
          { id: 'q2', prompt: '« Léo … son camarade contre les moqueries. » (défendre)', options: ['défent', 'défends', 'défend'], correctIndex: 2, explanation: 'Verbe en -dre à la 3e pers. sing. : il défend (-d).' },
          { id: 'q3', prompt: '« Les élèves … immédiatement à la médiation. » (venir)', options: ['vienent', 'viennent', 'vient'], correctIndex: 1, explanation: '« venir » double le n avec ils/elles : ils viennent.' },
          { id: 'q4', prompt: '« Vous … toujours la vérité aux adultes. » (dire)', options: ['disez', 'dites', 'disent'], correctIndex: 1, explanation: 'Exception : vous dites.' },
        ],
      },
      {
        id: 'conj-19-ex-3',
        type: 'association',
        title: 'Associer infinitif et forme à la 3e personne du pluriel',
        instruction: 'Relie chaque infinitif à sa conjugaison avec « ils / elles » au présent.',
        difficulty: 2,
        leftHeader: 'Infinitif',
        rightHeader: 'Ils / Elles (présent)',
        pairs: [
          { id: 'p1', left: 'prendre', right: 'ils prennent', explanation: 'Double n : prennent.' },
          { id: 'p2', left: 'pouvoir', right: 'ils peuvent', explanation: 'Radical peuv- + -ent.' },
          { id: 'p3', left: 'faire', right: 'ils font', explanation: 'Forme irrégulière : ils font.' },
          { id: 'p4', left: 'voir', right: 'ils voient', explanation: 'Radical voi- + -ent.' },
        ],
      },
      {
        id: 'conj-19-ex-4',
        type: 'correction',
        title: 'Corriger les verbes du 3e groupe',
        instruction: 'Corrige la forme verbale erronée dans chaque phrase.',
        difficulty: 2,
        items: [
          { id: 'cr1', sentenceBefore: 'Il ', wrongOrBaseSegment: 'comprends', sentenceAfter: ' la peine de son voisin.', hint: '3e personne du singulier : pas de -s.', acceptedAnswers: ['comprend'], explanation: 'Il comprend (-d).' },
          { id: 'cr2', sentenceBefore: 'Tu ', wrongOrBaseSegment: 'veus', sentenceAfter: ' jouer avec notre équipe ?', hint: 'Vouloir prend un -x.', acceptedAnswers: ['veux'], explanation: 'Tu veux.' },
          { id: 'cr3', sentenceBefore: 'Ils ', wrongOrBaseSegment: 'prenent', sentenceAfter: ' soin de leurs camarades.', hint: 'Double n avec ils/elles.', acceptedAnswers: ['prennent'], explanation: 'Ils prennent (deux n).' },
        ],
      },
      {
        id: 'conj-19-ex-5',
        type: 'vrai_faux',
        title: 'Vrai ou faux : les pièges du 3e groupe',
        instruction: 'Vérifie si chaque phrase est bien conjuguée.',
        difficulty: 3,
        items: [
          { id: 'vf1', statement: '« Je vois bien que Paul est triste. » est correctement conjugué.', isTrue: true, explanation: 'Vrai ! Voir → je vois.' },
          { id: 'vf2', statement: '« Elle peut et elle veut aider. » est correctement conjugué.', isTrue: true, explanation: 'Vrai ! 3e personne du singulier → -t (peut, veut).' },
          { id: 'vf3', statement: '« Nous prenions » est le présent du verbe prendre.', isTrue: false, explanation: 'Faux ! C’est l’imparfait ; au présent on dit « nous prenons ».' },
        ],
      },
    ],
  },
  {
    id: 'conj-20',
    domainId: 'conjugaison',
    numberLabel: '20',
    sectionTitle: 'Le futur',
    title: 'Le futur des verbes du 1er et du 2e groupe',
    shortDescription:
      'Construire le futur simple des verbes en -er et -ir en gardant l’infinitif complet + -ai, -as, -a, -ons, -ez, -ont.',
    badge: {
      id: 'badge-conj-20',
      title: 'Voyageur du Futur',
      subtitle: 'Futur 1er et 2e groupes maîtrisé',
      icon: 'compass',
    },
    lesson: {
      introSituation: {
        contextLabel: 'Projets de classe · Demain',
        text: '« Demain, j’écouterai ton idée, nous partagerons nos jeux et vous réussirez ce défi collectif ! »',
        observation:
          'Au futur des 1er et 2e groupes, on entend toujours le « r » juste avant la terminaison : c’est l’infinitif entier auquel on colle les terminaisons du futur !',
      },
      sections: [
        {
          heading: '1. La règle d’or : Infinitif + terminaisons du futur',
          explanation:
            'Les terminaisons du futur simple sont LES MÊMES pour TOUS les verbes : -ai, -as, -a, -ons, -ez, -ont.',
          examples: [
            { sentence: 'aider → j’aiderai, tu aideras, il aidera, nous aiderons, vous aiderez, ils aideront', highlight: 'aider + ai / as / a / ons / ez / ont' },
            { sentence: 'choisir → je choisirai, tu choisiras, il choisira, nous choisirons, vous choisirez, ils choisiront', highlight: 'choisir + ai / as / a / ons / ez / ont' },
          ],
        },
        {
          heading: '2. Ne pas oublier le « e » muet du 1er groupe !',
          explanation:
            'Même quand on n’entend pas le « e » à l’oral (ex. : « je jouerai », « nous crierons », « tu continueras »), il doit TOUJOURS s’écrire parce qu’on garde l’infinitif entier !',
          bullets: [
            'Verbes en -yer : le « y » devient « i » devant le e muet (j’appuierai, tu essaieras).',
            'Verbes en -eler / -eter : j’appellerai, tu jetteras, j’achèterai.',
          ],
        },
      ],
      visual: {
        type: 'table',
        title: 'Modèles du futur (1er et 2e groupes)',
        headers: ['Pronom', 'respecter (1er gr.)', 'réussir (2e gr.)', 'Terminaison'],
        rows: [
          ['je', 'respecterai', 'réussirai', '-ai'],
          ['tu', 'respecteras', 'réussiras', '-as'],
          ['il / elle / on', 'respectera', 'réussira', '-a'],
          ['nous', 'respecterons', 'réussirons', '-ons'],
          ['vous', 'respecterez', 'réussirez', '-ez'],
          ['ils / elles', 'respecteront', 'réussiront', '-ont'],
        ],
      },
      callouts: [
        {
          kind: 'retenir',
          title: 'À retenir',
          content:
            'Les 6 terminaisons du futur (-ai, -as, -a, -ons, -ez, -ont) ressemblent au verbe « avoir » au présent !',
        },
        {
          kind: 'attention',
          title: 'Piège des verbes en -uer, -ouer, -ier',
          content:
            'On écrit « je jouerai » (avec un e !), « nous saluerons » (avec un e !), « ils remercieront » (avec un e !).',
        },
      ],
    },
    exercises: [
      {
        id: 'conj-20-ex-1',
        type: 'texte_trous',
        title: 'Conjuguer au futur simple (1er et 2e groupes)',
        instruction: 'Conjugue chaque verbe entre parenthèses au futur simple.',
        difficulty: 1,
        mode: 'input',
        items: [
          { id: 't1', before: 'Demain, j’', after: ' (inviter) le nouvel élève à notre table.', hint: 'infinitif + ai', acceptedAnswers: ['inviterai'], explanation: 'inviter + ai = inviterai.' },
          { id: 't2', before: 'Nous ', after: ' (choisir) un jeu coopératif.', hint: 'infinitif + ons', acceptedAnswers: ['choisirons'], explanation: 'choisir + ons = choisirons.' },
          { id: 't3', before: 'Les délégués ', after: ' (présenter) la charte.', hint: 'infinitif + ont', acceptedAnswers: ['présenteront'], explanation: 'présenter + ont = présenteront.' },
          { id: 't4', before: 'Tu ', after: ' (agir) vite si un ami est embêté.', hint: 'infinitif + as', acceptedAnswers: ['agiras'], explanation: 'agir + as = agiras.' },
        ],
      },
      {
        id: 'conj-20-ex-2',
        type: 'qcm',
        title: 'Déjouer le piège du « e » muet',
        instruction: 'Choisis la forme correctement écrite au futur.',
        difficulty: 2,
        questions: [
          { id: 'q1', prompt: '« Nous … ensemble dans la cour demain. » (jouer)', options: ['jourons', 'jouerons', 'joueront'], correctIndex: 1, explanation: 'On garde l’infinitif « jouer » + -ons → jouerons.' },
          { id: 'q2', prompt: '« Je … mon camarade pour son aide. » (remercier)', options: ['remercirai', 'remercierai', 'remercierais'], correctIndex: 1, explanation: 'remercier + -ai (sans -s au futur !) → remercierai.' },
          { id: 'q3', prompt: '« Vous … le 3018 si besoin. » (appeler)', options: ['appelerez', 'appellerez', 'appelerai'], correctIndex: 1, explanation: 'Appeler double le l devant e muet → vous appellerez.' },
        ],
      },
      {
        id: 'conj-20-ex-3',
        type: 'correction',
        title: 'Corriger les fautes de futur',
        instruction: 'Corrige la forme verbale incorrecte au futur simple.',
        difficulty: 2,
        items: [
          { id: 'cr1', sentenceBefore: 'Demain, je ', wrongOrBaseSegment: 'parlerais', sentenceAfter: ' calmement à la maîtresse.', hint: 'Au futur simple, « je » prend -ai (sans -s !).', acceptedAnswers: ['parlerai'], explanation: 'Je parlerai (-ai, pas -ais).' },
          { id: 'cr2', sentenceBefore: 'Ils ', wrongOrBaseSegment: 'continuront', sentenceAfter: ' à s’entraider.', hint: 'N’oublie pas le « e » de continuer !', acceptedAnswers: ['continueront'], explanation: 'continuer + -ont = continueront.' },
          { id: 'cr3', sentenceBefore: 'Elle ', wrongOrBaseSegment: 'réussiras', sentenceAfter: ' son exposé.', hint: 'Avec « elle », la terminaison est -a (sans -s).', acceptedAnswers: ['réussira'], explanation: 'Elle réussira (-a).' },
        ],
      },
      {
        id: 'conj-20-ex-4',
        type: 'association',
        title: 'Associer sujet et futur',
        instruction: 'Relie chaque sujet au verbe conjugué au futur simple.',
        difficulty: 1,
        leftHeader: 'Sujet',
        rightHeader: 'Verbe au futur',
        pairs: [
          { id: 'p1', left: 'Je', right: 'partagerai mon matériel.', explanation: 'je → -ai.' },
          { id: 'p2', left: 'Tu', right: 'salueras ton voisin.', explanation: 'tu → -as.' },
          { id: 'p3', left: 'Vous', right: 'applaudirez les gagnants.', explanation: 'vous → -ez.' },
          { id: 'p4', left: 'Elles', right: 'bâtiront un projet commun.', explanation: 'elles → -ont.' },
        ],
      },
      {
        id: 'conj-20-ex-5',
        type: 'vrai_faux',
        title: 'Vrai ou faux sur le futur (1er et 2e groupes)',
        instruction: 'Indique si chaque affirmation est vraie ou fausse.',
        difficulty: 3,
        items: [
          { id: 'vf1', statement: 'Au futur simple, « nous écouterons » et « ils écouteront » ont la même terminaison.', isTrue: false, explanation: 'Faux ! « nous » prend -ons et « ils » prend -ont.' },
          { id: 'vf2', statement: 'Les verbes du 2e groupe gardent tout leur infinitif au futur (ex. : grandir → nous grandirons).', isTrue: true, explanation: 'Vrai ! Infinitif complet + terminaison du futur.' },
          { id: 'vf3', statement: '« J’essaierai d’aider Léo » est correctement écrit.', isTrue: true, explanation: 'Vrai ! Le y de essayer devient i devant e muet.' },
        ],
      },
    ],
  },
  {
    id: 'conj-21',
    domainId: 'conjugaison',
    numberLabel: '21',
    sectionTitle: 'Le futur',
    title: 'Le futur des principaux verbes irréguliers du 3e groupe',
    shortDescription:
      'Connaître les radicaux particuliers du futur des verbes du 3e groupe : être, avoir, aller, faire, venir, voir, pouvoir, vouloir, dire, prendre.',
    badge: {
      id: 'badge-conj-21',
      title: 'Pilote du Futur Irrégulier',
      subtitle: 'Futur du 3e groupe maîtrisé',
      icon: 'star',
    },
    lesson: {
      introSituation: {
        contextLabel: 'Promesses d’entraide · Demain',
        text: '« Tu seras toujours écouté, nous aurons des délégués attentifs, ils viendront t’aider et tu pourras compter sur nous ! »',
        observation:
          'Les terminaisons du futur ne changent JAMAIS (-ai, -as, -a, -ons, -ez, -ont), mais le radical de ces grands verbes du 3e groupe change !',
      },
      sections: [
        {
          heading: '1. Les verbes en -re perdent leur « e » final',
          explanation:
            'Dire → je dirai · Prendre → je prendrai · Comprendre → nous comprendrons · Défendre → tu défendras.',
        },
        {
          heading: '2. Les radicaux irréguliers à retenir par cœur',
          explanation: 'Mémorise les radicaux de ces 8 verbes incontournables :',
          bullets: [
            'être → ser- (je serai, nous serons) · avoir → aur- (j’aurai, ils auront)',
            'aller → ir- (j’irai, vous irez) · faire → fer- (je ferai, nous ferons)',
            'venir → viendr- (je viendrai) · tenir → tiendr- (je tiendrai)',
            'voir → verr- (je verrai, 2 r !) · pouvoir → pourr- (je pourrai, 2 r !) · vouloir → voudr- (je voudrai)',
          ],
        },
      ],
      visual: {
        type: 'table',
        title: 'Les radicaux irréguliers du futur (3e groupe)',
        headers: ['Infinitif', 'Radical du futur', 'Exemple'],
        rows: [
          ['être / avoir', 'ser- / aur-', 'Nous serons solidaires · Ils auront confiance.'],
          ['aller / faire', 'ir- / fer-', 'J’irai l’aider · Vous ferez équipe.'],
          ['venir / vouloir', 'viendr- / voudr-', 'Elle viendra · Tu voudras participer.'],
          ['voir / pouvoir', 'verr- (2 r) / pourr- (2 r)', 'Nous verrons · Tu pourras en parler.'],
        ],
      },
      callouts: [
        {
          kind: 'retenir',
          title: 'À retenir',
          content:
            'Pense aux deux « r » de « pouvoir » (je pourrai), « voir » (je verrai) et « courir » (je courrai) au futur simple !',
        },
        {
          kind: 'astuce',
          title: 'Toujours un « r » avant la terminaison',
          content:
            'Tous les verbes du français, même les plus irréguliers, ont un « r » juste avant -ai, -as, -a, -ons, -ez, -ont au futur !',
        },
      ],
    },
    exercises: [
      {
        id: 'conj-21-ex-1',
        type: 'texte_trous',
        title: 'Conjuguer les verbes irréguliers au futur',
        instruction: 'Écris chaque verbe du 3e groupe au futur simple.',
        difficulty: 1,
        mode: 'input',
        items: [
          { id: 't1', before: 'Demain, nous ', after: ' (être) très attentifs au nouvel élève.', hint: 'Radical ser-', acceptedAnswers: ['serons'], explanation: 'Nous serons.' },
          { id: 't2', before: 'Tu ', after: ' (avoir) toujours un adulte pour t’écouter.', hint: 'Radical aur-', acceptedAnswers: ['auras'], explanation: 'Tu auras.' },
          { id: 't3', before: 'J’', after: ' (aller) m’asseoir à côté de Paul.', hint: 'Radical ir-', acceptedAnswers: ['irai'], explanation: 'J’irai.' },
          { id: 't4', before: 'Vous ', after: ' (faire) une belle affiche ensemble.', hint: 'Radical fer-', acceptedAnswers: ['ferez'], explanation: 'Vous ferez.' },
        ],
      },
      {
        id: 'conj-21-ex-2',
        type: 'association',
        title: 'Relier l’infinitif à son futur avec « ils »',
        instruction: 'Associe chaque infinitif du 3e groupe à sa forme au futur.',
        difficulty: 2,
        leftHeader: 'Infinitif',
        rightHeader: 'Futur (ils / elles)',
        pairs: [
          { id: 'p1', left: 'venir', right: 'ils viendront', explanation: 'Radical viendr- + -ont.' },
          { id: 'p2', left: 'pouvoir', right: 'ils pourront', explanation: 'Radical pourr- (2 r) + -ont.' },
          { id: 'p3', left: 'voir', right: 'ils verront', explanation: 'Radical verr- (2 r) + -ont.' },
          { id: 'p4', left: 'vouloir', right: 'ils voudront', explanation: 'Radical voudr- + -ont.' },
        ],
      },
      {
        id: 'conj-21-ex-3',
        type: 'qcm',
        title: '1 « r » ou 2 « r » au futur ?',
        instruction: 'Choisis la bonne orthographe au futur simple.',
        difficulty: 2,
        questions: [
          { id: 'q1', prompt: '« Tu … parler au médiateur dès demain. » (pouvoir)', options: ['pouras', 'pourras', 'pourrait'], correctIndex: 1, explanation: 'Pouvoir prend 2 r au futur : tu pourras.' },
          { id: 'q2', prompt: '« Nous … bientôt que la classe est plus sereine. » (voir)', options: ['verons', 'verrons', 'voirons'], correctIndex: 1, explanation: 'Voir prend 2 r au futur : nous verrons.' },
          { id: 'q3', prompt: '« Elle … son ami si on se moque de lui. » (défendre)', options: ['défendera', 'défendra', 'défendras'], correctIndex: 1, explanation: 'Les verbes en -re perdent le « e » : elle défendra.' },
        ],
      },
      {
        id: 'conj-21-ex-4',
        type: 'correction',
        title: 'Corriger les radicaux du futur',
        instruction: 'Réécris correctement chaque verbe du 3e groupe au futur.',
        difficulty: 2,
        items: [
          { id: 'cr1', sentenceBefore: 'Demain, je ', wrongOrBaseSegment: 'fairai', sentenceAfter: ' équipe avec Samia.', hint: 'Le radical de « faire » au futur s’écrit avec un « e ».', acceptedAnswers: ['ferai'], explanation: 'On écrit « je ferai » (pas fairai).' },
          { id: 'cr2', sentenceBefore: 'Nous ', wrongOrBaseSegment: 'prendrons', sentenceAfter: ' le temps d’écouter chacun.', hint: 'Si c’est déjà juste, retape le mot tel quel !', acceptedAnswers: ['prendrons'], explanation: 'Exact ! « prendre » perd son e → nous prendrons.' },
          { id: 'cr3', sentenceBefore: 'Ils ', wrongOrBaseSegment: 'alleron', sentenceAfter: ' voir le directeur ensemble.', hint: 'Quel est le radical irrégulier de « aller » ?', acceptedAnswers: ['iront'], explanation: 'Aller → ils iront.' },
        ],
      },
      {
        id: 'conj-21-ex-5',
        type: 'texte_trous',
        title: 'Défi : rédiger des engagements au futur',
        instruction: 'Complète ces engagements de classe au futur simple.',
        difficulty: 3,
        mode: 'input',
        items: [
          { id: 't1', before: 'Je ', after: ' (dire) stop si je vois une injustice.', hint: 'dire → dir-', acceptedAnswers: ['dirai'], explanation: 'Je dirai.' },
          { id: 't2', before: 'Nous ', after: ' (venir) t’aider à la récréation.', hint: 'venir → viendr-', acceptedAnswers: ['viendrons'], explanation: 'Nous viendrons.' },
          { id: 't3', before: 'Ils ', after: ' (savoir) que personne n’est seul ici.', hint: 'savoir → saur-', acceptedAnswers: ['sauront'], explanation: 'Savoir → ils sauront.' },
        ],
      },
    ],
  },
];
