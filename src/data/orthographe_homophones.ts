import type { ChapterDefinition } from '../types/curriculum';

export const ORTHOGRAPHE_HOMOPHONES: ChapterDefinition[] = [
  {
    id: 'orth-46',
    domainId: 'orthographe',
    numberLabel: '46',
    sectionTitle: 'L’homophonie grammaticale',
    title: 'a/à, on/ont, et/est, son/sont',
    shortDescription:
      'Distinguer les homophones grammaticaux de base grâce aux tests de remplacement (avait, avaient, était, étaient, et puis, mon).',
    badge: {
      id: 'badge-orth-46',
      title: 'Maître des Homophones I',
      subtitle: 'a/à, on/ont, et/est, son/sont maîtrisés',
      icon: 'shield',
    },
    lesson: {
      introSituation: {
        contextLabel: 'Même son, nature différente !',
        text: '« Paul a parlé à son ami : ils sont calmes et on voit qu’ils ont retrouvé le sourire ! »',
        observation:
          'Des mots qui se prononcent pareil mais s’écrivent différemment s’appellent des homophones. Chacun a son astuce de remplacement !',
      },
      sections: [
        {
          heading: '1. Les 4 tests infaillibles',
          explanation: 'Teste chaque mot à l’imparfait ou par un synonyme :',
          bullets: [
            'a (verbe avoir → avait) ≠ à (préposition, impossible de dire « avait »).',
            'ont (verbe avoir → avaient) ≠ on (pronom sujet → il / elle).',
            'est (verbe être → était) ≠ et (conjonction → et puis).',
            'sont (verbe être → étaient) ≠ son (déterminant possessif → mon / ton).',
          ],
        },
        {
          heading: '2. Ne pas confondre « on » et « on n’ » à la forme négative',
          explanation:
            'Pense à vérifier si la phrase est négative (pas, jamais, plus) : « On n’exclut personne » (avec n’ !).',
        },
      ],
      visual: {
        type: 'table',
        title: 'Les 4 duels d’homophones',
        headers: ['Verbe (remplaçable à l’imparfait)', 'Autre mot', 'Exemple'],
        rows: [
          ['a → avait', 'à (préposition)', 'Il a (avait) parlé à son voisin.'],
          ['ont → avaient', 'on → il', 'On (il) voit qu’ils ont (avaient) ri.'],
          ['est → était', 'et → et puis', 'Elle est (était) calme et (et puis) juste.'],
          ['sont → étaient', 'son → mon', 'Ils sont (étaient) avec son (mon) frère.'],
        ],
      },
      callouts: [
        { kind: 'retenir', title: 'À retenir', content: 'Si tu peux mettre la phrase à l’imparfait (avait, avaient, était, étaient), c’est TOUJOURS le verbe (a, ont, est, sont) !' },
        { kind: 'astuce', title: 'Deux mots collés possibles', content: 'Une même phrase peut contenir « on » ET « ont » (« On sait qu’ils ont raison ») ou « son » ET « sont » (« Son frère et lui sont amis ») !' },
      ],
    },
    exercises: [
      {
        id: 'orth-46-ex-1',
        type: 'texte_trous',
        title: 'Choisir entre a/à et on/ont',
        instruction: 'Utilise le test de l’imparfait (avait / avaient).',
        difficulty: 1,
        mode: 'choices',
        items: [
          { id: 't1', before: 'Inès ', after: ' tendu la main au nouvel élève.', choices: ['a', 'à'], acceptedAnswers: ['a'], explanation: 'Inès AVAIT tendu → a (verbe avoir).' },
          { id: 't2', before: 'Elle parle ', after: ' la maîtresse après la classe.', choices: ['a', 'à'], acceptedAnswers: ['à'], explanation: 'Impossible de dire « avait » → préposition à.' },
          { id: 't3', before: 'Les délégués ', after: ' préparé un débat.', choices: ['on', 'ont'], acceptedAnswers: ['ont'], explanation: 'Les délégués AVAIENT préparé → ont.' },
          { id: 't4', before: '', after: ' doit toujours défendre un camarade isolé.', choices: ['On', 'Ont'], acceptedAnswers: ['On'], explanation: 'On peut remplacer par « Il » → On.' },
        ],
      },
      {
        id: 'orth-46-ex-2',
        type: 'texte_trous',
        title: 'Choisir entre et/est et son/sont',
        instruction: 'Utilise les tests (était / et puis / étaient / mon).',
        difficulty: 1,
        mode: 'choices',
        items: [
          { id: 't1', before: 'Notre classe ', after: ' soudée et accueillante.', choices: ['et', 'est'], acceptedAnswers: ['est'], explanation: 'Notre classe ÉTAIT soudée → est.' },
          { id: 't2', before: 'Nora ', after: ' Samia aident le plus petit.', choices: ['et', 'est'], acceptedAnswers: ['et'], explanation: 'Nora ET PUIS Samia → et.' },
          { id: 't3', before: 'Paul prête ', after: ' livre à son voisin.', choices: ['son', 'sont'], acceptedAnswers: ['son'], explanation: 'Paul prête MON livre → déterminant possessif son.' },
          { id: 't4', before: 'Les deux amis ', after: ' rassurés maintenant.', choices: ['son', 'sont'], acceptedAnswers: ['sont'], explanation: 'Les deux amis ÉTAIENT rassurés → sont.' },
        ],
      },
      {
        id: 'orth-46-ex-3',
        type: 'correction',
        title: 'Corriger les homophones fautifs',
        instruction: 'Corrige l’homophone mal choisi dans chaque phrase.',
        difficulty: 2,
        items: [
          { id: 'cr1', sentenceBefore: 'Tom ', wrongOrBaseSegment: 'à', sentenceAfter: ' invité son voisin à jouer.', hint: 'Tom AVAIT invité.', acceptedAnswers: ['a'], explanation: 'Verbe avoir → a (sans accent).' },
          { id: 'cr2', sentenceBefore: 'Les élèves ', wrongOrBaseSegment: 'on', sentenceAfter: ' signé la charte.', hint: 'Les élèves AVAIENT signé.', acceptedAnswers: ['ont'], explanation: 'Verbe avoir → ont.' },
          { id: 'cr3', sentenceBefore: 'Elle ', wrongOrBaseSegment: 'et', sentenceAfter: ' fière de son groupe.', hint: 'Elle ÉTAIT fière.', acceptedAnswers: ['est'], explanation: 'Verbe être → est.' },
        ],
      },
      {
        id: 'orth-46-ex-4',
        type: 'qcm',
        title: 'Défi double homophone !',
        instruction: 'Choisis le bon duo d’homophones pour compléter chaque phrase.',
        difficulty: 2,
        questions: [
          { id: 'q1', prompt: '« Léo … parlé … ses parents. »', options: ['à / a', 'a / à', 'a / a'], correctIndex: 1, explanation: 'Léo AVAIT (a) parlé À ses parents.' },
          { id: 'q2', prompt: '« … frère et lui … dans la même équipe. »', options: ['Sont / son', 'Son / sont', 'Son / son'], correctIndex: 1, explanation: 'MON (Son) frère et lui ÉTAIENT (sont).' },
          { id: 'q3', prompt: '« Cette affiche … claire … bienveillante. »', options: ['est / et', 'et / est', 'est / est'], correctIndex: 0, explanation: 'Cette affiche ÉTAIT (est) claire ET PUIS (et) bienveillante.' },
        ],
      },
      {
        id: 'orth-46-ex-5',
        type: 'vrai_faux',
        title: 'Vrai ou faux sur les homophones',
        instruction: 'Vérifie si chaque phrase est sans aucune faute d’homophone.',
        difficulty: 3,
        items: [
          { id: 'vf1', statement: '« On a tous droit au respect et à la bienveillance. »', isTrue: true, explanation: 'Vrai ! Chaque homophone passe les tests.' },
          { id: 'vf2', statement: '« Ses amis son venus lui rendre son cahier. »', isTrue: false, explanation: 'Faux ! « étaient venus » → « sont venus ».' },
          { id: 'vf3', statement: '« Ils ont aidé leur voisin à porter son cartable. »', isTrue: true, explanation: 'Vrai ! « avaient aidé », préposition « à », « mon cartable ».' },
        ],
      },
    ],
  },
  {
    id: 'orth-47',
    domainId: 'orthographe',
    numberLabel: '47',
    sectionTitle: 'L’homophonie grammaticale',
    title: 'ce/se, ces/ses, c’est/s’est',
    shortDescription:
      'Différencier ce (démonstratif) / se (pronom devant verbe), ces (ceux-là) / ses (les siens), et c’est (cela est) / s’est (verbe pronominal).',
    badge: {
      id: 'badge-orth-47',
      title: 'Maître des Homophones II',
      subtitle: 'ce/se, ces/ses, c’est/s’est maîtrisés',
      icon: 'compass',
    },
    lesson: {
      introSituation: {
        contextLabel: 'C ou S ? Regarde le mot qui suit !',
        text: '« Ce garçon se sent mieux : c’est grâce à ses amis qui s’estiment et partagent ces bons moments ! »',
        observation:
          '« ce, ces, c’est » servent à MONTRER (démonstratifs, comme « cela ») ; « se, s’est » accompagnent un VERBE pronominal ; « ses » indique l’APPARTENANCE (les siens).',
      },
      sections: [
        {
          heading: '1. ce vs se · ces vs ses',
          explanation: 'Deux tests ultra rapides :',
          bullets: [
            'ce = déterminant démonstratif devant un NOM (« ce cahier », « ce conseil ») ou devant « qui/que » (« ce qui compte »).',
            'se = pronom réfléchi toujours devant un VERBE (« il se calme », « elle se souvient » → on peut dire « je me… »).',
            'ces = démonstratif pour montrer (« ces élèves-là ») ≠ ses = possessif (« les siens / ses propres amis »).',
          ],
        },
        {
          heading: '2. c’est vs s’est',
          explanation: 'Compare ce qui remplace le début :',
          bullets: [
            'c’est = « cela est » (« C’est une belle initiative »).',
            's’est = auxiliaire d’un verbe pronominal au passé composé, toujours suivi d’un participe passé (« Elle s’est excusée » → je me suis excusé).',
          ],
        },
      ],
      visual: {
        type: 'table',
        title: 'Choisir entre C et S en un éclair',
        headers: ['Avec C (montrer)', 'Avec S (appartenance / pronominal)', 'Astuce'],
        rows: [
          ['ce (devant un nom)', 'se (devant un verbe)', 'se → « je me… »'],
          ['ces (ceux-là)', 'ses (les siens)', 'ces élèves-là ≠ ses amis à lui'],
          ['c’est (cela est)', 's’est (+ participe passé)', 's’est → « je me suis… »'],
        ],
      },
      callouts: [
        { kind: 'retenir', title: 'À retenir', content: 'Si tu peux conjuguer à la 1re personne avec « je me… » ou « je me suis… », écris TOUJOURS avec un S (« se », « s’est ») !' },
        { kind: 'astuce', title: 'Attention aussi à « sait / sais »', content: '« Il sait écouter » (verbe savoir → il savait) ne doit pas être confondu avec « c’est » ou « s’est » !' },
      ],
    },
    exercises: [
      {
        id: 'orth-47-ex-1',
        type: 'texte_trous',
        title: 'Choisir entre ce et se',
        instruction: 'Regarde si le mot suivant est un nom ou un verbe.',
        difficulty: 1,
        mode: 'choices',
        items: [
          { id: 't1', before: '', after: ' camarade aime aider les plus jeunes.', choices: ['Ce', 'Se'], acceptedAnswers: ['Ce'], explanation: 'Devant le nom « camarade » → Ce.' },
          { id: 't2', before: 'Léo ', after: ' sent en confiance dans sa classe.', choices: ['ce', 'se'], acceptedAnswers: ['se'], explanation: 'Devant le verbe « sent » (je me sens) → se.' },
          { id: 't3', before: 'Voici ', after: ' que nous avons décidé ensemble.', choices: ['ce', 'se'], acceptedAnswers: ['ce'], explanation: '« ce que » (cela que) → ce.' },
          { id: 't4', before: 'Il ne faut jamais ', after: ' moquer d’un élève.', choices: ['ce', 'se'], acceptedAnswers: ['se'], explanation: 'Verbe pronominal « se moquer » → se.' },
        ],
      },
      {
        id: 'orth-47-ex-2',
        type: 'texte_trous',
        title: 'Choisir entre ces et ses',
        instruction: 'Demande-toi : « ceux-là » (ces) ou « les siens » (ses) ?',
        difficulty: 1,
        mode: 'choices',
        items: [
          { id: 't1', before: 'Regarde ', after: ' belles affiches dans le couloir !', choices: ['ces', 'ses'], acceptedAnswers: ['ces'], explanation: 'On montre ces affiches-là → ces.' },
          { id: 't2', before: 'Paul prête ', after: ' crayons de couleur à sa voisine.', choices: ['ces', 'ses'], acceptedAnswers: ['ses'], explanation: 'Ce sont les siens (à Paul) → ses.' },
          { id: 't3', before: 'Nora raconte la journée à ', after: ' parents.', choices: ['ces', 'ses'], acceptedAnswers: ['ses'], explanation: 'Les siens (ses propres parents) → ses.' },
          { id: 't4', before: 'Nous n’oublierons pas ', after: ' paroles rassurantes.', choices: ['ces', 'ses'], acceptedAnswers: ['ces'], explanation: 'Ces paroles-là → ces.' },
        ],
      },
      {
        id: 'orth-47-ex-3',
        type: 'texte_trous',
        title: 'Choisir entre c’est et s’est',
        instruction: 'Fais le test : « cela est » (c’est) ou « je me suis » (s’est) ?',
        difficulty: 2,
        mode: 'choices',
        items: [
          { id: 't1', before: 'Maya ', after: ' approchée pour consoler Tom.', choices: ['c’est', 's’est'], acceptedAnswers: ['s’est', "s'est"], explanation: 'Je me suis approchée → s’est.' },
          { id: 't2', before: '', after: ' formidable de s’entraider ainsi !', choices: ['C’est', 'S’est'], acceptedAnswers: ['C’est', "C'est"], explanation: 'Cela est formidable → C’est.' },
          { id: 't3', before: 'La dispute ', after: ' terminée par une poignée de main.', choices: ['c’est', 's’est'], acceptedAnswers: ['s’est', "s'est"], explanation: 'Verbe pronominal « se terminer » → s’est.' },
          { id: 't4', before: '', after: ' notre classe qui anime le conseil.', choices: ['C’est', 'S’est'], acceptedAnswers: ['C’est', "C'est"], explanation: 'Cela est notre classe → C’est.' },
        ],
      },
      {
        id: 'orth-47-ex-4',
        type: 'correction',
        title: 'Corriger les confusions C / S',
        instruction: 'Corrige l’homophone mal écrit dans chaque phrase.',
        difficulty: 2,
        items: [
          { id: 'cr1', sentenceBefore: 'Il ', wrongOrBaseSegment: 'c’est', sentenceAfter: ' excusé sincèrement.', hint: 'Je me suis excusé → S !', acceptedAnswers: ["s'est", 's’est'], explanation: 'Il s’est excusé.' },
          { id: 'cr2', sentenceBefore: 'Elle ', wrongOrBaseSegment: 'ce', sentenceAfter: ' souvient de ton geste.', hint: 'Devant un verbe (je me souviens).', acceptedAnswers: ['se'], explanation: 'Elle se souvient.' },
          { id: 'cr3', sentenceBefore: '', wrongOrBaseSegment: 'S’est', sentenceAfter: ' un ami sur qui l’on peut compter.', hint: 'Cela est un ami.', acceptedAnswers: ["C'est", 'C’est'], explanation: 'C’est un ami.' },
        ],
      },
      {
        id: 'orth-47-ex-5',
        type: 'qcm',
        title: 'Défi complet : ce/se, ces/ses, c’est/s’est',
        instruction: 'Choisis la phrase sans aucune faute.',
        difficulty: 3,
        questions: [
          { id: 'q1', prompt: 'Quelle phrase est 100 % juste ?', options: ['Ce matin, Paul s’est assis près de ses amis.', 'Se matin, Paul c’est assis près de ces amis.', 'Ce matin, Paul c’est assis près de ses amis.'], correctIndex: 0, explanation: 'Ce (devant nom) · s’est assis (je me suis assis) · ses amis (les siens).' },
          { id: 'q2', prompt: 'Quelle phrase est 100 % juste ?', options: ['S’est important de ce respecter.', 'C’est important de se respecter.', 'C’est important de ce respecter.'], correctIndex: 1, explanation: 'Cela est (C’est) important de (je me respecte → se) respecter.' },
          { id: 'q3', prompt: 'Quelle phrase est 100 % juste ?', options: ['Inès c’est portée volontaire pour ces ateliers.', 'Inès s’est portée volontaire pour ces ateliers.', 'Inès s’est portée volontaire pour ses ateliers-là.'], correctIndex: 1, explanation: 'Je me suis portée → s’est ; ces ateliers-là → ces.' },
        ],
      },
    ],
  },
  {
    id: 'orth-48',
    domainId: 'orthographe',
    numberLabel: '48',
    sectionTitle: 'L’homophonie grammaticale',
    title: 'la/là/l’a/l’as',
    shortDescription:
      'Savoir distinguer la (article ou pronom), là (adverbe de lieu), l’a (pronom + avoir il/elle) et l’as (pronom + avoir tu).',
    badge: {
      id: 'badge-orth-48',
      title: 'Champion de la/là/l’a/l’as',
      subtitle: 'Homophones la/là/l’a/l’as maîtrisés',
      icon: 'star',
    },
    lesson: {
      introSituation: {
        contextLabel: '4 écritures pour un seul son [la] !',
        text: '« La maîtresse est là : elle l’a rassuré et tu l’as vu sourire aussitôt ! »',
        observation:
          'Même son [la], 4 natures complètement différentes : « La » (article), « là » (lieu = ici), « l’a » (l’avait), « l’as » (l’avais avec tu) !',
      },
      sections: [
        {
          heading: '1. la et là',
          explanation: 'Compare leurs rôles :',
          bullets: [
            'la (sans accent) = article devant un nom féminin (« la cour », « la paix ») OU pronom COD devant un verbe (« Il la défend » → on peut dire « le »).',
            'là (avec accent grave) = adverbe de lieu (on peut le remplacer par « ici » : « Viens là ! », « Ce jour-là »).',
          ],
        },
        {
          heading: '2. l’a et l’as (verbe avoir !)',
          explanation: 'Ils s’emploient devant un participe passé et se testent à l’imparfait :',
          bullets: [
            'l’a = pronom l’ + verbe avoir (3e pers. sing.) → remplaçable par « l’avait » (« Elle l’a aidé »).',
            'l’as = pronom l’ + verbe avoir (2e pers. sing. avec TU) → remplaçable par « l’avais » (« Tu l’as aidé »).',
          ],
        },
      ],
      visual: {
        type: 'table',
        title: 'Les 4 écritures du son [la]',
        headers: ['Graphie', 'Nature', 'Test de remplacement', 'Exemple'],
        rows: [
          ['la', 'Article ou pronom COD', 'une / le', 'La classe la soutient.'],
          ['là', 'Adverbe de lieu', 'ici', 'Reste là, près de nous.'],
          ['l’a', 'l’ + verbe avoir (il/elle/on)', 'l’avait', 'Maya l’a (l’avait) écouté.'],
          ['l’as', 'l’ + verbe avoir (tu)', 'l’avais', 'Tu l’as (l’avais) rassuré.'],
        ],
      },
      callouts: [
        { kind: 'retenir', title: 'À retenir', content: 'Avec le sujet « tu », n’oublie jamais le -s : « Tu l’as invité » (tu l’avais) !' },
        { kind: 'astuce', title: 'Repérer « -là » après un nom', content: 'Dans « ce garçon-là », « cette journée-là », on met toujours un trait d’union et un accent grave sur « là » !' },
      ],
    },
    exercises: [
      {
        id: 'orth-48-ex-1',
        type: 'texte_trous',
        title: 'Choisir entre la, là, l’a et l’as',
        instruction: 'Applique les tests (une/le, ici, l’avait, l’avais).',
        difficulty: 1,
        mode: 'choices',
        items: [
          { id: 't1', before: '', after: ' bienveillance change l’ambiance de l’école.', choices: ['La', 'Là', 'L’a'], acceptedAnswers: ['La'], explanation: 'Article devant le nom féminin « bienveillance » → La.' },
          { id: 't2', before: 'Viens t’asseoir ', after: ', il reste une place !', choices: ['la', 'là', 'l’a'], acceptedAnswers: ['là'], explanation: 'On peut remplacer par « ici » → là.' },
          { id: 't3', before: 'Nora a vu Paul triste et elle ', after: ' consolé.', choices: ['la', 'là', 'l’a'], acceptedAnswers: ['l’a', "l'a"], explanation: 'Elle L’AVAIT consolé → l’a.' },
          { id: 't4', before: 'Tu ', after: ' défendu avec beaucoup de courage !', choices: ['la', 'l’a', 'l’as'], acceptedAnswers: ['l’as', "l'as"], explanation: 'Avec « Tu » : Tu L’AVAIS défendu → l’as.' },
        ],
      },
      {
        id: 'orth-48-ex-2',
        type: 'classement',
        title: 'Identifier la nature de [la]',
        instruction: 'Classe chaque phrase selon le rôle du mot en MAJUSCULES.',
        difficulty: 1,
        categories: [
          { id: 'la', label: 'Article ou pronom (la)' },
          { id: 'lieu', label: 'Lieu (là)' },
          { id: 'avoir', label: 'Pronom + avoir (l’a / l’as)' },
        ],
        items: [
          { id: 'c1', text: 'Il LA félicite.', categoryId: 'la', explanation: 'Pronom COD (Il le félicite).' },
          { id: 'c2', text: 'Le banc est LÀ.', categoryId: 'lieu', explanation: 'Adverbe de lieu (ici).' },
          { id: 'c3', text: 'Elle L’A invité.', categoryId: 'avoir', explanation: 'Elle l’avait invité.' },
          { id: 'c4', text: 'Tu L’AS compris.', categoryId: 'avoir', explanation: 'Tu l’avais compris.' },
          { id: 'c5', text: 'LA charte est prête.', categoryId: 'la', explanation: 'Article défini.' },
          { id: 'c6', text: 'Ce jour-LÀ, tout a changé.', categoryId: 'lieu', explanation: 'Adverbe de démonstration/lieu.' },
        ],
      },
      {
        id: 'orth-48-ex-3',
        type: 'correction',
        title: 'Corriger les confusions la / là / l’a / l’as',
        instruction: 'Corrige le segment fautif dans chaque phrase.',
        difficulty: 2,
        items: [
          { id: 'cr1', sentenceBefore: 'Tu ', wrongOrBaseSegment: 'l’a', sentenceAfter: ' invité dans ton équipe.', hint: 'Sujet = Tu !', acceptedAnswers: ["l'as", 'l’as'], explanation: 'Avec « Tu », il faut un -s : Tu l’as.' },
          { id: 'cr2', sentenceBefore: 'L’enseignante est ', wrongOrBaseSegment: 'la', sentenceAfter: ' pour t’écouter.', hint: 'Remplaçable par « ici ».', acceptedAnswers: ['là'], explanation: 'Adverbe de lieu → là (avec accent).' },
          { id: 'cr3', sentenceBefore: 'Samia ', wrongOrBaseSegment: 'la', sentenceAfter: ' remercié pour son aide.', hint: 'Samia L’AVAIT remercié.', acceptedAnswers: ["l'a", 'l’a'], explanation: 'Verbe avoir au passé composé → l’a.' },
        ],
      },
      {
        id: 'orth-48-ex-4',
        type: 'qcm',
        title: 'Phrase à plusieurs [la] !',
        instruction: 'Choisis la suite d’homophones qui rend la phrase 100 % correcte.',
        difficulty: 2,
        questions: [
          { id: 'q1', prompt: '« … directrice est … : elle … écouté. »', options: ['La / là / l’a', 'Là / la / l’a', 'La / la / l’as'], correctIndex: 0, explanation: 'La (article) · là (ici) · l’a (l’avait).' },
          { id: 'q2', prompt: '« Tu … vue …-bas, près de … porte. »', options: ['l’a / la / la', 'l’as / là / la', 'la / là / la'], correctIndex: 1, explanation: 'Tu l’as (l’avais) · là-bas (lieu) · la porte (article).' },
          { id: 'q3', prompt: '« Ce matin-…, on … accueilli avec … même gentillesse. »', options: ['la / l’a / la', 'là / l’a / la', 'là / la / là'], correctIndex: 1, explanation: 'Ce matin-là · on l’a (l’avait) · la même gentillesse.' },
        ],
      },
      {
        id: 'orth-48-ex-5',
        type: 'vrai_faux',
        title: 'Vrai ou faux : la / là / l’a / l’as',
        instruction: 'Indique si chaque phrase est sans faute.',
        difficulty: 3,
        items: [
          { id: 'vf1', statement: '« Paul l’a défendue et la classe l’a applaudi. »', isTrue: true, explanation: 'Vrai ! « l’avait défendue », « la classe », « l’avait applaudi ».' },
          { id: 'vf2', statement: '« Tu l’a bien aidé aujourd’hui ! »', isTrue: false, explanation: 'Faux ! Avec « tu », il faut « l’as ».' },
          { id: 'vf3', statement: '« Reste là, je la cherche pour jouer avec nous. »', isTrue: true, explanation: 'Vrai ! « là » (ici) et « la » (pronom COD).' },
        ],
      },
    ],
  },
];
