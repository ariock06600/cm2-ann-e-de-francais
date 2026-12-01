import type { ChapterDefinition } from '../types/curriculum';

export const ORTHOGRAPHE_LEXICALE: ChapterDefinition[] = [
  {
    id: 'orth-rev-1',
    domainId: 'orthographe',
    numberLabel: 'Rév.',
    sectionTitle: 'Révisions',
    title: 'Écrire les sons [s] et [k]',
    shortDescription:
      'Maîtriser toutes les graphies du son [s] (s, ss, c, ç, t) et du son [k] (c, qu, k, ch) sans tomber dans les pièges.',
    badge: {
      id: 'badge-orth-rev-1',
      title: 'As des Sons [s] et [k]',
      subtitle: 'Graphies [s] et [k] maîtrisées',
      icon: 'spark',
    },
    lesson: {
      introSituation: {
        contextLabel: 'Révision · Oreille fine !',
        text: '« La classe discute avec patience pour accueillir chaque camarade sans moquerie. »',
        observation:
          'On entend [s] dans « classe » (ss), « patience » (t et c), « sans » (s) ; et [k] dans « accueillir » (cc), « chaque » (qu), « camarade » (c).',
      },
      sections: [
        {
          heading: '1. Les règles pour écrire le son [s]',
          explanation: 'Choisis la bonne lettre selon les voyelles voisines :',
          bullets: [
            's en début de mot ou à côté d’une consonne (solidaire, conseil) ; ss entre DEUX voyelles pour éviter le son [z] (rassurer, classe).',
            'c devant e, i, y (merci, silence, difficile) ; ç devant a, o, u (leçon, garçon, français).',
            't dans les mots en -tion / -tience (attention, patience, médiation).',
          ],
        },
        {
          heading: '2. Les règles pour écrire le son [k]',
          explanation: 'Le son [k] s’écrit le plus souvent :',
          bullets: [
            'c devant a, o, u ou une consonne (calme, confiance, écouter, classe).',
            'qu devant e, i (équipe, moquerie, calme, qui) et en fin de mot rarement (-c : public, avec).',
            'ch dans quelques mots d’origine grecque (chorale, orchestre) et k dans quelques mots (kilomètre, judo/karaté).',
          ],
        },
      ],
      visual: {
        type: 'comparison',
        title: 'Choisir la bonne lettre pour [s] et [k]',
        columns: [
          { heading: 'Son [s]', subtitle: 's, ss, c, ç, t', examples: ['rassurer (entre 2 voyelles → ss)', 'leçon, garçon (ç devant o)', 'patience, attention (-tion)'], accent: 'amber' },
          { heading: 'Son [k]', subtitle: 'c, qu, k, ch', examples: ['camarade, écouter (c devant a/o)', 'équipe, moquerie (qu devant i/e)', 'chorale (ch)'], accent: 'teal' },
        ],
      },
      callouts: [
        { kind: 'retenir', title: 'À retenir', content: 'Jamais de cédille devant e ou i ! On écrit « merci » et « silence » (sans ç), mais « leçon » et « garçon » (avec ç).' },
        { kind: 'astuce', title: 'Entre deux voyelles', content: 'Un seul « s » entre deux voyelles fait [z] (poison) ; deux « s » font [s] (poisson, rassurer, classe).' },
      ],
    },
    exercises: [
      {
        id: 'orth-rev-1-ex-1',
        type: 'texte_trous',
        title: 'Choisir s, ss, c ou ç pour le son [s]',
        instruction: 'Complète chaque mot avec la bonne orthographe.',
        difficulty: 1,
        mode: 'choices',
        items: [
          { id: 't1', before: 'Inès ra', after: 'ure son camarade.', choices: ['s', 'ss', 'c'], acceptedAnswers: ['ss'], explanation: 'Entre deux voyelles (a et u), il faut « ss » : rassurer.' },
          { id: 't2', before: 'Nous apprenons une belle le', after: 'on de vie.', choices: ['c', 'ç', 'ss'], acceptedAnswers: ['ç'], explanation: 'Devant « o », le c prend une cédille : leçon.' },
          { id: 't3', before: 'La cla', after: 'e écoute en silence.', choices: ['s', 'ss', 'ç'], acceptedAnswers: ['ss'], explanation: 'Entre a et e → « ss » : classe.' },
          { id: 't4', before: 'Il faut faire preuve de patien', after: 'e.', choices: ['c', 'ç', 'ss'], acceptedAnswers: ['c'], explanation: 'Devant « e », jamais de cédille : patience.' },
        ],
      },
      {
        id: 'orth-rev-1-ex-2',
        type: 'texte_trous',
        title: 'Écrire le son [k] (c, qu, ch)',
        instruction: 'Complète chaque mot avec la bonne graphie du son [k].',
        difficulty: 1,
        mode: 'choices',
        items: [
          { id: 't1', before: 'Toute l’é', after: 'ipe accueille le nouveau.', choices: ['c', 'qu', 'k'], acceptedAnswers: ['qu'], explanation: 'Devant « i », on écrit « qu » : équipe.' },
          { id: 't2', before: 'Nous refusons les mo', after: 'eries.', choices: ['c', 'qu', 'k'], acceptedAnswers: ['qu'], explanation: 'Devant « e », on écrit « qu » : moqueries.' },
          { id: 't3', before: 'Ils chantent ensemble à la ', after: 'orale.', choices: ['c', 'qu', 'ch'], acceptedAnswers: ['ch'], explanation: 'Mot d’origine grecque : chorale.' },
          { id: 't4', before: 'Un ', after: 'amarade attentif.', choices: ['c', 'qu', 'k'], acceptedAnswers: ['c'], explanation: 'Devant « a », on écrit « c » : camarade.' },
        ],
      },
      {
        id: 'orth-rev-1-ex-3',
        type: 'classement',
        title: 'Classer les mots selon la lettre qui fait [s]',
        instruction: 'Range chaque mot dans la colonne correspondant à sa graphie du son [s].',
        difficulty: 2,
        categories: [
          { id: 'ss', label: 's / ss' },
          { id: 'c', label: 'c / ç' },
          { id: 't', label: 't (-tion / -tience)' },
        ],
        items: [
          { id: 'c1', text: 'attention', categoryId: 't', explanation: 'Le « t » devant -ion se prononce [s].' },
          { id: 'c2', text: 'garçon', categoryId: 'c', explanation: 'Cédille « ç » devant o.' },
          { id: 'c3', text: 'solidaire', categoryId: 'ss', explanation: '« s » en début de mot.' },
          { id: 'c4', text: 'médiation', categoryId: 't', explanation: 'Terminaison en -tion.' },
          { id: 'c5', text: 'merci', categoryId: 'c', explanation: '« c » devant i.' },
          { id: 'c6', text: 'rassurer', categoryId: 'ss', explanation: '« ss » entre deux voyelles.' },
        ],
      },
      {
        id: 'orth-rev-1-ex-4',
        type: 'correction',
        title: 'Corriger les fautes sur [s] et [k]',
        instruction: 'Réécris correctement le mot souligné.',
        difficulty: 2,
        items: [
          { id: 'cr1', sentenceBefore: 'Ce ', wrongOrBaseSegment: 'garcon', sentenceAfter: ' aide toujours ses voisins.', hint: 'Ajoute la cédille devant o.', acceptedAnswers: ['garçon'], explanation: 'On écrit « garçon ».' },
          { id: 'cr2', sentenceBefore: 'Nous disons stop aux ', wrongOrBaseSegment: 'moceries', sentenceAfter: ' dans la cour.', hint: 'Son [k] devant e → qu.', acceptedAnswers: ['moqueries'], explanation: 'On écrit « moqueries ».' },
          { id: 'cr3', sentenceBefore: 'Elle ', wrongOrBaseSegment: 'rasure', sentenceAfter: ' son amie inquiète.', hint: 'Entre deux voyelles, il faut deux s.', acceptedAnswers: ['rassure'], explanation: 'On écrit « rassure ».' },
        ],
      },
      {
        id: 'orth-rev-1-ex-5',
        type: 'vrai_faux',
        title: 'Vrai ou faux sur les sons [s] et [k]',
        instruction: 'Indique si chaque orthographe est juste.',
        difficulty: 3,
        items: [
          { id: 'vf1', statement: 'On écrit « merçi » avec une cédille.', isTrue: false, explanation: 'Faux ! Jamais de cédille devant i : « merci ».' },
          { id: 'vf2', statement: 'Dans « accueillir », les deux « c » se prononcent [k].', isTrue: true, explanation: 'Vrai ! Et on écrit u-e-i (cueil) après c.' },
          { id: 'vf3', statement: 'Dans « discussion », on écrit « ss » et pas « t ».', isTrue: true, explanation: 'Vrai ! Discussion s’écrit avec « ss ».' },
        ],
      },
    ],
  },
  {
    id: 'orth-rev-2',
    domainId: 'orthographe',
    numberLabel: 'Rév.',
    sectionTitle: 'Révisions',
    title: 'Écrire le son [j] et les noms féminins terminés par [e]',
    shortDescription:
      'Orthographier le son [j] (y, il, ill, i) et savoir quand un nom féminin terminé par le son [e] prend un « -e » final (-ée vs -té/-tié).',
    badge: {
      id: 'badge-orth-rev-2',
      title: 'Fin Spécialiste [j] & [e]',
      subtitle: 'Son [j] et noms féminins en [e] maîtrisés',
      icon: 'feather',
    },
    lesson: {
      introSituation: {
        contextLabel: 'Révision · Amitié, solidarité, journée !',
        text: '« Dans la cour ensoleillée, l’amitié, la bonté et la solidarité rendent la journée joyeuse. »',
        observation:
          'Tous les noms féminins en [e] s’écrivent -ée (une journée, une idée)… SAUF presque tous les noms en -té et -tié (l’amitié, la bonté, la solidarité) !',
      },
      sections: [
        {
          heading: '1. Écrire le son [j] (ill / il / y / i)',
          explanation: 'Observe le genre du nom et les lettres voisines :',
          bullets: [
            'Noms masculins terminés par le son [j] : -ail, -eil, -euil, -ouil (un conseil, le soleil, l’accueil).',
            'Noms féminins terminés par le son [j] : -aille, -eille, -euille, -ouille (une feuille, une oreille, une médaille).',
            'Après un « c » ou un « g », on inverse « eu » en « ue » pour garder le son [k]/[g] : un accueil, un recueil, l’orgueil !',
          ],
        },
        {
          heading: '2. Les noms féminins terminés par le son [e]',
          explanation: 'Une règle très simple en CM2 :',
          bullets: [
            'Règle générale : les noms féminins en [e] prennent -ée (une journée, une année, une idée, une rentrée).',
            'Exception principale : les noms féminins en -té et -tié NE prennent PAS de -e final (l’amitié, la solidarité, la bonté, la vérité, la liberté, la sécurité) — sauf 5 mots de contenu (une dictée, une montée, une portée, une jetée, une pâtée).',
          ],
        },
      ],
      visual: {
        type: 'comparison',
        title: 'Noms féminins en [e] : -ée ou -té / -tié ?',
        columns: [
          { heading: 'En -ée (règle générale)', subtitle: 'Avec un -e final', examples: ['une journée', 'une idée', 'la rentrée', 'une dictée (exception en -tée)'], accent: 'amber' },
          { heading: 'En -té / -tié (sans -e)', subtitle: 'Qualités & valeurs', examples: ['l’amitié', 'la solidarité', 'la bonté', 'la liberté', 'la sécurité'], accent: 'green' },
        ],
      },
      callouts: [
        { kind: 'retenir', title: 'À retenir', content: 'Toutes les grandes valeurs du vivre-ensemble en -té/-tié s’écrivent SANS « e » : amitié, solidarité, fraternité, égalité, liberté, dignité, bonté !' },
        { kind: 'astuce', title: 'Masculin -il / Féminin -ille', content: '« un conseil » (masc., 1 l) / « une oreille » (fém., 2 l + e) !' },
      ],
    },
    exercises: [
      {
        id: 'orth-rev-2-ex-1',
        type: 'classement',
        title: 'Noms féminins en -ée ou en -té / -tié ?',
        instruction: 'Classe chaque nom féminin selon sa terminaison.',
        difficulty: 1,
        categories: [
          { id: 'ee', label: 'Terminé par -ée' },
          { id: 'te', label: 'Terminé par -té ou -tié (sans -e)' },
        ],
        items: [
          { id: 'c1', text: 'la solidarité', categoryId: 'te', explanation: 'Nom de valeur en -té → sans -e.' },
          { id: 'c2', text: 'une journée', categoryId: 'ee', explanation: 'Règle générale → -ée.' },
          { id: 'c3', text: 'l’amitié', categoryId: 'te', explanation: 'Nom en -tié → sans -e.' },
          { id: 'c4', text: 'une idée', categoryId: 'ee', explanation: 'Règle générale → -ée.' },
          { id: 'c5', text: 'la sécurité', categoryId: 'te', explanation: 'Nom en -té → sans -e.' },
          { id: 'c6', text: 'une dictée', categoryId: 'ee', explanation: 'Exception célèbre des noms en -tée → avec -e !' },
        ],
      },
      {
        id: 'orth-rev-2-ex-2',
        type: 'texte_trous',
        title: 'Compléter avec -il ou -ille (son [j])',
        instruction: 'Choisis la bonne terminaison selon le genre du nom.',
        difficulty: 1,
        mode: 'choices',
        items: [
          { id: 't1', before: 'La maîtresse donne un bon conse', after: ' à Paul.', choices: ['il', 'ille'], acceptedAnswers: ['il'], explanation: '« un conseil » est masculin → -il.' },
          { id: 't2', before: 'Maya prête une ore', after: ' attentive à son amie.', choices: ['il', 'ille'], acceptedAnswers: ['ille'], explanation: '« une oreille » est féminin → -ille.' },
          { id: 't3', before: 'Nous réservons un bel accue', after: ' au nouvel élève.', choices: ['il', 'ille'], acceptedAnswers: ['il'], explanation: '« un accueil » est masculin → -il (et ue après c).' },
          { id: 't4', before: 'Chaque enfant reçoit une méda', after: ' du respect.', choices: ['il', 'ille'], acceptedAnswers: ['ille'], explanation: '« une médaille » est féminin → -ille.' },
        ],
      },
      {
        id: 'orth-rev-2-ex-3',
        type: 'correction',
        title: 'Corriger les fautes sur -té / -ée et [j]',
        instruction: 'Réécris correctement le mot fautif.',
        difficulty: 2,
        items: [
          { id: 'cr1', sentenceBefore: 'Notre classe cultive la ', wrongOrBaseSegment: 'solidaritée', sentenceAfter: ' chaque jour.', hint: 'Les noms féminins en -té ne prennent pas de -e.', acceptedAnswers: ['solidarité'], explanation: 'On écrit « solidarité » sans -e.' },
          { id: 'cr2', sentenceBefore: 'L’', wrongOrBaseSegment: 'amitiée', sentenceAfter: ' rend l’école plus belle.', hint: 'Nom féminin en -tié.', acceptedAnswers: ['amitié'], explanation: 'On écrit « amitié » sans -e.' },
          { id: 'cr3', sentenceBefore: 'Merci pour cet ', wrongOrBaseSegment: 'acceuil', sentenceAfter: ' chaleureux !', hint: 'Après « c », on écrit « ueil ».', acceptedAnswers: ['accueil'], explanation: 'On écrit « accueil » (u puis e).' },
        ],
      },
      {
        id: 'orth-rev-2-ex-4',
        type: 'qcm',
        title: 'Bien orthographier les noms en [e] et [j]',
        instruction: 'Choisis la seule orthographe correcte.',
        difficulty: 2,
        questions: [
          { id: 'q1', prompt: 'Comment écrit-on le synonyme de « franchise » ?', options: ['la véritée', 'la vérité', 'la vériter'], correctIndex: 1, explanation: 'Nom en -té sans -e : la vérité.' },
          { id: 'q2', prompt: 'Comment écrit-on l’exercice d’orthographe en classe ?', options: ['une dicté', 'une dictée', 'une dictéee'], correctIndex: 1, explanation: '« dictée » est une des rares exceptions en -tée avec un -e.' },
          { id: 'q3', prompt: 'Comment écrit-on le moment où l’on se sent rassuré, en paix ?', options: ['la tranquilitée', 'la tranquillité', 'la tranquillitée'], correctIndex: 1, explanation: '2 l et -té sans -e : la tranquillité.' },
        ],
      },
      {
        id: 'orth-rev-2-ex-5',
        type: 'vrai_faux',
        title: 'Vrai ou faux : [j] et noms féminins en [e]',
        instruction: 'Indique si chaque règle est vraie ou fausse.',
        difficulty: 3,
        items: [
          { id: 'vf1', statement: 'Le mot « liberté » prend un -e final parce qu’il est féminin.', isTrue: false, explanation: 'Faux ! Les noms en -té comme liberté, égalité, fraternité ne prennent pas de -e.' },
          { id: 'vf2', statement: 'On écrit « une abeille » (féminin) et « un réveil » (masculin).', isTrue: true, explanation: 'Vrai ! Féminin en -eille, masculin en -eil.' },
          { id: 'vf3', statement: '« Une pensée » et « une année » prennent un -e final.', isTrue: true, explanation: 'Vrai ! Règle générale des noms féminins en [e].' },
        ],
      },
    ],
  },
  {
    id: 'orth-32',
    domainId: 'orthographe',
    numberLabel: '32',
    sectionTitle: 'L’orthographe lexicale',
    title: 'Les mots commençant par ac-, ap-, af-, ef- et of-',
    shortDescription:
      'Savoir doubler la consonne dans les mots commençant par ac-, ap-, af-, ef- et of- et connaître les principales exceptions.',
    badge: {
      id: 'badge-orth-32',
      title: 'Maître des Doubles Consonnes',
      subtitle: 'Débuts en ac-, ap-, af-, ef-, of- maîtrisés',
      icon: 'shield',
    },
    lesson: {
      introSituation: {
        contextLabel: 'Dans la classe · Observer le début des mots',
        text: '« Nous accueillons Paul, nous applaudissons ses efforts, nous affichons la charte et nous lui offrons notre aide ! »',
        observation:
          'Accueillir, applaudir, effort, afficher, offrir… Presque tous les mots commençant par ac-, ap-, af-, ef- et of- doublent leur consonne !',
      },
      sections: [
        {
          heading: '1. La règle générale : consonne doublée !',
          explanation: 'En début de mot, les sons [ak], [ap], [af], [ef], [ɔf] s’écrivent presque toujours avec DEUX consonnes :',
          bullets: [
            'acc- : accueillir, accepter, accompagner, accord.',
            'app- : appeler, apprendre, applaudir, approcher, appartenir.',
            'aff- / eff- / off- : affiche, affirmer, effort, effacer, offrir, officiel.',
          ],
        },
        {
          heading: '2. Les exceptions courantes à connaître en CM2',
          explanation: 'Retiens ces quelques mots fréquents qui n’ont qu’UNE seule consonne :',
          bullets: [
            'En ac- (1 c) : académie, acrobatie, acacia, acompte.',
            'En ap- (1 p) : apaiser, apercevoir, aplatir, après, apéro, apitoyer.',
            'En af- (1 f) : afin (de), Afrique.',
          ],
        },
      ],
      visual: {
        type: 'table',
        title: 'Doubles consonnes et exceptions en début de mot',
        headers: ['Début', 'Règle générale (double consonne)', 'Exceptions fréquentes (1 consonne)'],
        rows: [
          ['ac- → acc-', 'accueillir, accepter, accompagner', 'acrobate, académie'],
          ['ap- → app-', 'appeler, applaudir, apprendre, approcher', 'apaiser, apercevoir, après'],
          ['af- → aff-', 'affiche, affirmer, affronter', 'afin de, Afrique'],
          ['ef- / of-', 'effort, effacer, offrir, offenser', '(presque aucune exception courante !)'],
        ],
      },
      callouts: [
        { kind: 'retenir', title: 'À retenir', content: '« Apaiser » (calmer un conflit) et « apercevoir » sont deux exceptions très utiles : ils ne prennent qu’UN seul « p » !' },
        { kind: 'astuce', title: 'Familles de mots', content: 'Si le mot de base double la consonne, toute sa famille aussi : accueillir → accueil ; effort → s’efforcer ; affiche → afficher !' },
      ],
    },
    exercises: [
      {
        id: 'orth-32-ex-1',
        type: 'texte_trous',
        title: 'Une ou deux consonnes ?',
        instruction: 'Complète chaque mot avec la bonne orthographe.',
        difficulty: 1,
        mode: 'choices',
        items: [
          { id: 't1', before: 'Les élèves a', after: 'ueillent le nouveau camarade.', choices: ['c', 'cc'], acceptedAnswers: ['cc'], explanation: 'Accueillir prend deux c.' },
          { id: 't2', before: 'La médiatrice a', after: 'aise la dispute calmement.', choices: ['p', 'pp'], acceptedAnswers: ['p'], explanation: 'Exception célèbre : apaiser (un seul p !).' },
          { id: 't3', before: 'Nous faisons des e', after: 'orts pour nous écouter.', choices: ['f', 'ff'], acceptedAnswers: ['ff'], explanation: 'Effort prend deux f.' },
          { id: 't4', before: 'Inès o', after: 're son aide à son voisin.', choices: ['f', 'ff'], acceptedAnswers: ['ff'], explanation: 'Offrir prend deux f.' },
        ],
      },
      {
        id: 'orth-32-ex-2',
        type: 'classement',
        title: 'Double consonne ou exception (1 consonne) ?',
        instruction: 'Trie ces mots du quotidien scolaire.',
        difficulty: 2,
        categories: [
          { id: 'double', label: 'Double consonne (cc, pp, ff)' },
          { id: 'simple', label: 'Exception (1 seule consonne)' },
        ],
        items: [
          { id: 'c1', text: 'applaudir', categoryId: 'double', explanation: 'Règle générale : 2 p.' },
          { id: 'c2', text: 'apercevoir', categoryId: 'simple', explanation: 'Exception : 1 seul p.' },
          { id: 'c3', text: 'accompagner', categoryId: 'double', explanation: 'Règle générale : 2 c.' },
          { id: 'c4', text: 'afin de', categoryId: 'simple', explanation: 'Exception : 1 seul f.' },
          { id: 'c5', text: 'afficher', categoryId: 'double', explanation: 'Règle générale : 2 f.' },
          { id: 'c6', text: 'après', categoryId: 'simple', explanation: 'Exception : 1 seul p.' },
        ],
      },
      {
        id: 'orth-32-ex-3',
        type: 'correction',
        title: 'Corriger les consonnes en début de mot',
        instruction: 'Réécris correctement le mot souligné.',
        difficulty: 2,
        items: [
          { id: 'cr1', sentenceBefore: 'Nous ', wrongOrBaseSegment: 'aprenons', sentenceAfter: ' à vivre ensemble.', hint: 'Règle des mots en ap-.', acceptedAnswers: ['apprenons'], explanation: 'Apprendre prend 2 p : apprenons.' },
          { id: 'cr2', sentenceBefore: 'Nora ', wrongOrBaseSegment: 'apperçoit', sentenceAfter: ' Paul tout seul près du banc.', hint: 'Exception célèbre en ap- !', acceptedAnswers: ['aperçoit'], explanation: 'Apercevoir ne prend qu’un seul p.' },
          { id: 'cr3', sentenceBefore: 'Ils ont collé une ', wrongOrBaseSegment: 'afiche', sentenceAfter: ' contre le harcèlement.', hint: 'Règle des mots en af-.', acceptedAnswers: ['affiche'], explanation: 'Affiche prend 2 f.' },
        ],
      },
      {
        id: 'orth-32-ex-4',
        type: 'qcm',
        title: 'Choisir le mot bien orthographié',
        instruction: 'Sélectionne la bonne écriture parmi les trois propositions.',
        difficulty: 2,
        questions: [
          { id: 'q1', prompt: 'Quel mot est bien orthographié ?', options: ['accepter', 'acepter', 'acceptter'], correctIndex: 0, explanation: 'Accepter prend deux c.' },
          { id: 'q2', prompt: 'Quel mot signifie « calmer » ?', options: ['appaiser', 'apaiser', 'appaizer'], correctIndex: 1, explanation: 'Exception : apaiser (1 seul p).' },
          { id: 'q3', prompt: 'Comment écrit-on « s’approcher » ?', options: ['s’aprocher', 's’approcher', 's’approcherre'], correctIndex: 1, explanation: 'Approcher prend 2 p.' },
        ],
      },
      {
        id: 'orth-32-ex-5',
        type: 'vrai_faux',
        title: 'Vrai ou faux sur les consonnes doubles',
        instruction: 'Vérifie tes connaissances.',
        difficulty: 3,
        items: [
          { id: 'vf1', statement: 'Tous les mots commençant par ef- et of- doublent presque toujours le f (effort, effacer, offrir).', isTrue: true, explanation: 'Vrai !' },
          { id: 'vf2', statement: 'On écrit « appeler » avec 2 p et « apercevoir » avec 2 p.', isTrue: false, explanation: 'Faux ! « appeler » prend 2 p, mais « apercevoir » n’en prend qu’1 seul.' },
          { id: 'vf3', statement: '« Afin d’aider son camarade » s’écrit avec un seul f.', isTrue: true, explanation: 'Vrai ! « afin » est une exception en af-.' },
        ],
      },
    ],
  },
  {
    id: 'orth-33',
    domainId: 'orthographe',
    numberLabel: '33',
    sectionTitle: 'L’orthographe lexicale',
    title: 'Les lettres finales muettes',
    shortDescription:
      'Trouver la lettre finale muette d’un nom ou d’un adjectif grâce au féminin ou à un mot de la même famille.',
    badge: {
      id: 'badge-orth-33',
      title: 'Détective des Lettres Muettes',
      subtitle: 'Lettres finales muettes maîtrisées',
      icon: 'compass',
    },
    lesson: {
      introSituation: {
        contextLabel: 'Enquête · Entendre la lettre cachée',
        text: '« Un grand respect, un regard doux, un profond réconfort : ces lettres finales ne s’entendent pas, mais leurs familles les révèlent ! »',
        observation:
          'grand → granDe (-d) ; regard → regarDer (-d) ; respect → respecTer (-t) ; doux → douCe (-x).',
      },
      sections: [
        {
          heading: '1. Astuce 1 : mettre l’adjectif ou le nom au féminin',
          explanation:
            'Au féminin, on entend souvent la consonne muette du masculin :',
          examples: [
            { sentence: 'fort → forTe · discret → discrèTe · gentil → gentiLLe · heureux → heureuSe (-x)', highlight: 'T / L / X' },
          ],
        },
        {
          heading: '2. Astuce 2 : chercher un mot de la même famille (verbe ou dérivé)',
          explanation:
            'Si le mot n’a pas de féminin, pense à un verbe ou un nom dérivé de sa famille :',
          examples: [
            { sentence: 'un accord → accorDer (-d) · le respect → respecTer (-t) · un rang → ranGer (-g) · le temps → temPorel (-p + s)', highlight: 'accorder · respecter · ranger' },
          ],
        },
      ],
      visual: {
        type: 'table',
        title: 'Comment démasquer une lettre finale muette',
        headers: ['Mot avec lettre muette', 'Indice (féminin ou famille)', 'Lettre finale'],
        rows: [
          ['le respect', 'respecter, respectueux', '-t'],
          ['le réconfort', 'réconforter', '-t'],
          ['le regard', 'regarder', '-d'],
          ['le sang / le rang', 'sanguin / ranger', '-g'],
          ['le refus', 'refuser', '-s'],
          ['un récit', 'réciter', '-t'],
        ],
      },
      callouts: [
        { kind: 'retenir', title: 'À retenir', content: 'Avant de deviner au hasard une lettre finale muette, cherche TOUJOURS le féminin ou un verbe de la même famille !' },
        { kind: 'attention', title: 'Quelques exceptions célèbres', content: '« un abri » (pourtant abriter), « un favori » (pourtant favorite), « un cauchemar » (sans d !) n’ont pas de consonne muette finale.' },
      ],
    },
    exercises: [
      {
        id: 'orth-33-ex-1',
        type: 'association',
        title: 'Trouver la lettre muette grâce à la famille de mots',
        instruction: 'Associe chaque mot au verbe ou dérivé qui révèle sa lettre finale muette.',
        difficulty: 1,
        leftHeader: 'Mot',
        rightHeader: 'Mot de la famille (indice)',
        pairs: [
          { id: 'p1', left: 'un regarD', right: 'regarder', explanation: 'On entend le « d » dans regarder.' },
          { id: 'p2', left: 'le respecT', right: 'respecter', explanation: 'On entend le « t » dans respecter.' },
          { id: 'p3', left: 'un refuS', right: 'refuser', explanation: 'On entend le « s » dans refuser.' },
          { id: 'p4', left: 'un ranG', right: 'ranger', explanation: 'On entend le « g » dans ranger.' },
        ],
      },
      {
        id: 'orth-33-ex-2',
        type: 'texte_trous',
        title: 'Ajouter la bonne lettre finale muette',
        instruction: 'Écris le mot entier avec sa lettre finale muette grâce à l’indice.',
        difficulty: 1,
        mode: 'input',
        items: [
          { id: 't1', before: 'Un mot de ', after: ' (famille : réconforter) aide beaucoup.', hint: 'réconfor_', acceptedAnswers: ['réconfort'], explanation: 'réconforter → réconfort (-t).' },
          { id: 't2', before: 'Nous trouvons un ', after: ' (famille : accorder) juste pour tous.', hint: 'accor_', acceptedAnswers: ['accord'], explanation: 'accorder → accord (-d).' },
          { id: 't3', before: 'Cet élève est très ', after: ' (féminin : discrète).', hint: 'discre_', acceptedAnswers: ['discret'], explanation: 'discrète → discret (-t).' },
          { id: 't4', before: 'C’est un ', after: ' (famille : raconter/réciter) passionnant.', hint: 'réci_', acceptedAnswers: ['récit'], explanation: 'réciter → récit (-t).' },
        ],
      },
      {
        id: 'orth-33-ex-3',
        type: 'qcm',
        title: 'Quelle est la bonne lettre finale ?',
        instruction: 'Choisis l’orthographe correcte en pensant au féminin ou à la famille.',
        difficulty: 2,
        questions: [
          { id: 'q1', prompt: '« Un grand … s’installe dans la cour. » (famille : bruiter)', options: ['brui', 'bruit', 'bruis'], correctIndex: 1, explanation: 'bruiter → bruit (-t).' },
          { id: 'q2', prompt: '« Nous sommes dans le même … ! » (famille : camper)', options: ['cant', 'camp', 'cand'], correctIndex: 1, explanation: 'camper → camp (-p).' },
          { id: 'q3', prompt: '« Il se met à l’… sous le préau. » (attention à l’exception !)', options: ['abrit', 'abri', 'abris'], correctIndex: 1, explanation: 'Exception célèbre : un abri (sans -t au singulier).' },
        ],
      },
      {
        id: 'orth-33-ex-4',
        type: 'correction',
        title: 'Corriger les lettres muettes oubliées',
        instruction: 'Réécris correctement le mot fautif.',
        difficulty: 2,
        items: [
          { id: 'cr1', sentenceBefore: 'Le ', wrongOrBaseSegment: 'respec', sentenceAfter: ' est la base de la vie de classe.', hint: 'Famille : respecter.', acceptedAnswers: ['respect'], explanation: 'Le respect (-t).' },
          { id: 'cr2', sentenceBefore: 'Elle a un ', wrongOrBaseSegment: 'regart', sentenceAfter: ' plein de bienveillance.', hint: 'Famille : regarder.', acceptedAnswers: ['regard'], explanation: 'Un regard (-d).' },
          { id: 'cr3', sentenceBefore: 'Il est ', wrongOrBaseSegment: 'heureu', sentenceAfter: ' de jouer avec ses amis.', hint: 'Féminin : heureuse → masculin en -x.', acceptedAnswers: ['heureux'], explanation: 'Heureux (-x).' },
        ],
      },
      {
        id: 'orth-33-ex-5',
        type: 'classement',
        title: 'Classer les mots selon leur lettre finale muette',
        instruction: 'Range chaque mot selon la consonne muette qui le termine.',
        difficulty: 3,
        categories: [
          { id: 't', label: 'Finit par -t' },
          { id: 'd', label: 'Finit par -d' },
          { id: 's', label: 'Finit par -s' },
        ],
        items: [
          { id: 'c1', text: 'le confort', categoryId: 't', explanation: 'confortable → -t.' },
          { id: 'c2', text: 'le retard', categoryId: 'd', explanation: 'retarder → -d.' },
          { id: 'c3', text: 'un propos', categoryId: 's', explanation: 'proposer → -s.' },
          { id: 'c4', text: 'le début', categoryId: 't', explanation: 'débuter → -t.' },
          { id: 'c5', text: 'bavard', categoryId: 'd', explanation: 'bavarde / bavarder → -d.' },
          { id: 'c6', text: 'le progrès', categoryId: 's', explanation: 'progresser → -s.' },
        ],
      },
    ],
  },
  {
    id: 'orth-34',
    domainId: 'orthographe',
    numberLabel: '34',
    sectionTitle: 'L’orthographe lexicale',
    title: 'Les mots invariables les plus fréquents',
    shortDescription:
      'Orthographier sans erreur les mots invariables incontournables de CM2 (toujours, jamais, beaucoup, pendant, malgré, parfois, aussitôt, bientôt…).',
    badge: {
      id: 'badge-orth-34',
      title: 'Gardien des Invariables',
      subtitle: 'Mots invariables maîtrisés',
      icon: 'star',
    },
    lesson: {
      introSituation: {
        contextLabel: 'Des mots fidèles qui ne changent jamais !',
        text: '« Malgré les différences, nous sommes toujours solidaires, parfois surpris mais jamais indifférents. »',
        observation:
          'Un mot invariable s’écrit TOUJOURS de la même façon, quel que soit le genre ou le nombre des mots autour de lui.',
      },
      sections: [
        {
          heading: '1. Les familles de mots invariables à connaître par cœur',
          explanation: 'Regroupe-les par sens pour mieux les mémoriser :',
          bullets: [
            'Temps : toujours, jamais, parfois, souvent, longtemps, aussitôt, bientôt, pendant, maintenant, autrefois, aujourd’hui.',
            'Lieu : ailleurs, dedans, dehors, dessous, dessus, devant, derrière, partout, près, loin.',
            'Quantité / liaison : beaucoup, assez, trop, plusieurs, malgré, cependant, pourtant, parce que, puisque.',
          ],
        },
        {
          heading: '2. Les pièges classiques à éviter',
          explanation: 'Garde un œil sur ces lettres finales ou accents :',
          examples: [
            { sentence: 'toujours (avec s) · parfois (avec s) · longtemps (p + s) · malgré (sans s !)', highlight: 'toujours · parfois · malgré' },
            { sentence: 'aussitôt · bientôt · plutôt (accent circonflexe sur le ô !)', highlight: '-tôt' },
          ],
        },
      ],
      visual: {
        type: 'table',
        title: 'Les 12 mots invariables champions en CM2',
        headers: ['Temps', 'Lieu', 'Quantité / Lien'],
        rows: [
          ['toujours / jamais', 'ailleurs / partout', 'beaucoup / assez'],
          ['longtemps / parfois', 'devant / derrière', 'malgré / pourtant'],
          ['aussitôt / bientôt', 'dedans / dehors', 'plusieurs / cependant'],
          ['aujourd’hui / pendant', 'près de / loin de', 'parce que / ensemble'],
        ],
      },
      callouts: [
        { kind: 'attention', title: 'Pièges à retenir !', content: '« malgré » ne prend JAMAIS de -s ; « toujours », « parfois », « jamais », « plusieurs » prennent TOUJOURS un -s !' },
        { kind: 'astuce', title: 'Longtemps = long + temps', content: 'Pense aux deux mots collés : « long » + « temps » → « longtemps » (avec g, p et s) !' },
      ],
    },
    exercises: [
      {
        id: 'orth-34-ex-1',
        type: 'texte_trous',
        title: 'Choisir le bon mot invariable',
        instruction: 'Complète chaque phrase avec la bonne orthographe.',
        difficulty: 1,
        mode: 'choices',
        items: [
          { id: 't1', before: '', after: ' sa timidité, Léo a osé demander de l’aide.', choices: ['Malgrès', 'Malgré', 'Malgrés'], acceptedAnswers: ['Malgré'], explanation: '« malgré » s’écrit sans -s.' },
          { id: 't2', before: 'Nous nous souviendrons ', after: ' de cette belle entraide.', choices: ['longtemp', 'lontemps', 'longtemps'], acceptedAnswers: ['longtemps'], explanation: 'long + temps = longtemps.' },
          { id: 't3', before: 'Il a prévenu un adulte ', after: ' après la récréation.', choices: ['aussitot', 'aussitôt', 'ausitôt'], acceptedAnswers: ['aussitôt'], explanation: 'Deux s et un accent circonflexe sur le ô : aussitôt.' },
          { id: 't4', before: '', after: ' élèves ont rejoint le banc de l’amitié.', choices: ['Plusieur', 'Plusieurs', 'Plussieurs'], acceptedAnswers: ['Plusieurs'], explanation: '« plusieurs » prend toujours un -s.' },
        ],
      },
      {
        id: 'orth-34-ex-2',
        type: 'correction',
        title: 'Corriger les mots invariables mal écrits',
        instruction: 'Réécris correctement le mot invariable souligné.',
        difficulty: 2,
        items: [
          { id: 'cr1', sentenceBefore: 'On doit ', wrongOrBaseSegment: 'toujour', sentenceAfter: ' respecter les autres.', hint: 'Il manque la lettre finale.', acceptedAnswers: ['toujours'], explanation: 'Toujours prend toujours un -s.' },
          { id: 'cr2', sentenceBefore: 'Cela aide ', wrongOrBaseSegment: 'beaucoups', sentenceAfter: ' quand on s’écoute.', hint: 'Beaucoup est invariable, pas de -s !', acceptedAnswers: ['beaucoup'], explanation: 'Beaucoup ne prend jamais de -s.' },
          { id: 'cr3', sentenceBefore: 'Ils travaillent ', wrongOrBaseSegment: 'ensembles', sentenceAfter: ' sur la charte.', hint: 'Adverbe invariable.', acceptedAnswers: ['ensemble'], explanation: 'Ensemble ne prend pas de -s.' },
        ],
      },
      {
        id: 'orth-34-ex-3',
        type: 'texte_trous',
        title: 'Dictée de mots invariables',
        instruction: 'Écris sans faute le mot invariable demandé.',
        difficulty: 2,
        mode: 'input',
        items: [
          { id: 't1', before: 'On ne se moque ', after: ' d’un camarade (contraire de toujours).', hint: 'j_ _ _ _s', acceptedAnswers: ['jamais'], explanation: 'Jamais (-s).' },
          { id: 't2', before: '', after: ', un élève n’ose pas dire qu’il a mal (synonyme de quelquefois).', hint: 'P_ _ _ _is', acceptedAnswers: ['Parfois'], explanation: 'Parfois (-s).' },
          { id: 't3', before: '', after: ', notre classe participe à la journée du respect (ce jour-ci).', hint: 'Auj_ _ _’_ui', acceptedAnswers: ["Aujourd'hui", 'Aujourd’hui'], explanation: 'Aujourd’hui (avec apostrophe et h).' },
        ],
      },
      {
        id: 'orth-34-ex-4',
        type: 'association',
        title: 'Relier chaque mot invariable à son sens',
        instruction: 'Associe chaque mot invariable à sa définition ou son synonyme.',
        difficulty: 1,
        leftHeader: 'Mot invariable',
        rightHeader: 'Sens / Synonyme',
        pairs: [
          { id: 'p1', left: 'aussitôt', right: 'immédiatement', explanation: 'Tout de suite.' },
          { id: 'p2', left: 'cependant', right: 'pourtant, mais', explanation: 'Exprime l’opposition.' },
          { id: 'p3', left: 'autrefois', right: 'jadis, dans le passé', explanation: 'Situe dans le passé.' },
          { id: 'p4', left: 'dorénavant', right: 'à partir de maintenant', explanation: 'Situe dans l’avenir proche.' },
        ],
      },
      {
        id: 'orth-34-ex-5',
        type: 'vrai_faux',
        title: 'Vrai ou faux sur les mots invariables',
        instruction: 'Indique si chaque orthographe est juste.',
        difficulty: 3,
        items: [
          { id: 'vf1', statement: 'On écrit « partout » avec un -t final (et pas de -s).', isTrue: true, explanation: 'Vrai ! par + tout = partout.' },
          { id: 'vf2', statement: 'On écrit « bientot » sans accent circonflexe.', isTrue: false, explanation: 'Faux ! Il faut un accent circonflexe : « bientôt ».' },
          { id: 'vf3', statement: '« Parmi les élèves » s’écrit sans -s à la fin de « parmi ».', isTrue: true, explanation: 'Vrai ! « parmi » ne prend jamais de -s.' },
        ],
      },
    ],
  },
];
