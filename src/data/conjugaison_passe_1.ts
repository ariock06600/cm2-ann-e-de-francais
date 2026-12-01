import type { ChapterDefinition } from '../types/curriculum';

export const CONJUGAISON_PASSE_1: ChapterDefinition[] = [
  {
    id: 'conj-22',
    domainId: 'conjugaison',
    numberLabel: '22',
    sectionTitle: 'L’imparfait',
    title: 'L’imparfait des verbes du 1er et du 2e groupe',
    shortDescription:
      'Conjuguer à l’imparfait les verbes en -er et -ir (-ais, -ais, -ait, -ions, -iez, -aient) et maîtriser -iss-, -ge-, -ç- et -iions.',
    badge: {
      id: 'badge-conj-22',
      title: 'Conteur à l’Imparfait',
      subtitle: 'Imparfait 1er et 2e groupes maîtrisé',
      icon: 'book',
    },
    lesson: {
      introSituation: {
        contextLabel: 'Souvenir d’école · Autrefois',
        text: '« L’an dernier, nous partagions nos jeux, nous choisissions les équipes ensemble et personne ne restait à l’écart. »',
        observation:
          'À l’imparfait, TOUS les verbes prennent les mêmes 6 terminaisons : -ais, -ais, -ait, -ions, -iez, -aient.',
      },
      sections: [
        {
          heading: '1. Comment former l’imparfait sans jamais se tromper ?',
          explanation:
            'Prends le verbe avec « nous » au présent, retire -ons, et ajoute les terminaisons de l’imparfait :',
          bullets: [
            '1er groupe : nous écout-ons → j’écoutais, nous écoutions, ils écoutaient.',
            '2e groupe : nous choisiss-ons → je choisissais, nous choisissions, ils choisissaient (toujours -iss- à toutes les personnes !).',
          ],
        },
        {
          heading: '2. Les 3 petites attentions orthographiques',
          explanation: 'Observe bien ces trois cas :',
          bullets: [
            'Verbes en -ger : on garde le « e » devant a → je partageais, ils encourageaient (mais pas devant i : nous partagions).',
            'Verbes en -cer : on met un « ç » devant a → il commençait, ils avançaient (mais nous commencions).',
            'Verbes en -ier / -yer : garde le « i » de la terminaison avec nous/vous → nous criions, vous essayiez !',
          ],
        },
      ],
      visual: {
        type: 'table',
        title: 'Modèles de l’imparfait (1er et 2e groupes)',
        headers: ['Pronom', 'aider (1er gr.)', 'finir (2e gr.)', 'Terminaison'],
        rows: [
          ['je / j’', 'aidais', 'finissais', '-ais'],
          ['tu', 'aidais', 'finissais', '-ais'],
          ['il / elle / on', 'aidait', 'finissait', '-ait'],
          ['nous', 'aidions', 'finissions', '-ions'],
          ['vous', 'aidiez', 'finissiez', '-iez'],
          ['ils / elles', 'aidaient', 'finissaient', '-aient'],
        ],
      },
      callouts: [
        {
          kind: 'retenir',
          title: 'À retenir',
          content:
            'Pour les verbes du 2e groupe, le « -iss- » est présent à TOUTES les personnes de l’imparfait : je réussissais, tu choisissais, il agissait !',
        },
        {
          kind: 'attention',
          title: 'Piège du double « i » (nous criions, nous oubliions)',
          content:
            'Dans « oublier » → radical oubli- + terminaison -ions = nous oubliions (deux i !).',
        },
      ],
    },
    exercises: [
      {
        id: 'conj-22-ex-1',
        type: 'texte_trous',
        title: 'Conjuguer à l’imparfait (1er et 2e groupes)',
        instruction: 'Écris chaque verbe entre parenthèses à l’imparfait.',
        difficulty: 1,
        mode: 'input',
        items: [
          { id: 't1', before: 'Autrefois, Paul ', after: ' (rester) timide dans son coin.', hint: 'il → -ait', acceptedAnswers: ['restait'], explanation: 'Paul restait (-ait).' },
          { id: 't2', before: 'Nous ', after: ' (réussir) toujours mieux en coopérant.', hint: '2e groupe → -issions', acceptedAnswers: ['réussissions'], explanation: 'Nous réussissions (-issions).' },
          { id: 't3', before: 'Les camarades ', after: ' (écouter) les idées de chacun.', hint: 'ils → -aient', acceptedAnswers: ['écoutaient'], explanation: 'Les camarades écoutaient (-aient).' },
          { id: 't4', before: 'Tu ', after: ' (choisir) des jeux qui incluaient tout le monde.', hint: '2e groupe → -issais', acceptedAnswers: ['choisissais'], explanation: 'Tu choisissais (-issais).' },
        ],
      },
      {
        id: 'conj-22-ex-2',
        type: 'qcm',
        title: 'Verbes en -ger, -cer et -ier à l’imparfait',
        instruction: 'Choisis l’orthographe exacte à l’imparfait.',
        difficulty: 2,
        questions: [
          { id: 'q1', prompt: '« Elle … toujours son goûter avec sa voisine. » (partager)', options: ['partagait', 'partageait', 'partageaient'], correctIndex: 1, explanation: 'Il faut un « e » devant « a » : elle partageait.' },
          { id: 'q2', prompt: '« Ils … chaque matin par un bonjour souriant. » (commencer)', options: ['commencaient', 'commençaient', 'commençait'], correctIndex: 1, explanation: 'Il faut un « ç » devant « a » : ils commençaient.' },
          { id: 'q3', prompt: '« Nous … jamais d’inviter le nouvel élève. » (oublier)', options: ['n’oublions', 'n’oubliions', 'n’oubliaient'], correctIndex: 1, explanation: 'Radical oubli- + -ions → nous n’oubliions (deux i !).' },
        ],
      },
      {
        id: 'conj-22-ex-3',
        type: 'correction',
        title: 'Corriger les fautes d’imparfait',
        instruction: 'Corrige la forme verbale fautive à l’imparfait.',
        difficulty: 2,
        items: [
          { id: 'cr1', sentenceBefore: 'Je ', wrongOrBaseSegment: 'réfléchissait', sentenceAfter: ' avant de parler.', hint: 'Avec « je », la terminaison est -ais.', acceptedAnswers: ['réfléchissais'], explanation: 'Je réfléchissais (-ais).' },
          { id: 'cr2', sentenceBefore: 'Nous ', wrongOrBaseSegment: 'partageions', sentenceAfter: ' le ballon.', hint: 'Devant « i », pas besoin de « e » après g !', acceptedAnswers: ['partagions'], explanation: 'Devant « i », g fait déjà le son [ʒ] → nous partagions.' },
          { id: 'cr3', sentenceBefore: 'Il ', wrongOrBaseSegment: 'encouragait', sentenceAfter: ' son ami.', hint: 'Devant « a », ajoute un « e » après g.', acceptedAnswers: ['encourageait'], explanation: 'Il encourageait.' },
        ],
      },
      {
        id: 'conj-22-ex-4',
        type: 'association',
        title: 'Relier présent (nous) et imparfait (je)',
        instruction: 'Utilise le radical de « nous » au présent pour trouver l’imparfait.',
        difficulty: 1,
        leftHeader: 'Présent (nous)',
        rightHeader: 'Imparfait (je)',
        pairs: [
          { id: 'p1', left: 'nous agissons', right: 'j’agissais', explanation: 'Radical agiss- + -ais.' },
          { id: 'p2', left: 'nous protégeons', right: 'je protégeais', explanation: 'Radical protége- + -ais.' },
          { id: 'p3', left: 'nous applaudissons', right: 'j’applaudissais', explanation: 'Radical applaudiss- + -ais.' },
          { id: 'p4', left: 'nous avançons', right: 'j’avançais', explanation: 'Radical avanç- + -ais.' },
        ],
      },
      {
        id: 'conj-22-ex-5',
        type: 'vrai_faux',
        title: 'Vrai ou faux sur l’imparfait',
        instruction: 'Indique si chaque affirmation est vraie ou fausse.',
        difficulty: 3,
        items: [
          { id: 'vf1', statement: '« Vous gagniez » et « vous essayiez » sont bien à l’imparfait.', isTrue: true, explanation: 'Vrai ! Terminaison -iez après le radical.' },
          { id: 'vf2', statement: 'Dans « nous avancions », il faut mettre une cédille au c.', isTrue: false, explanation: 'Faux ! Devant « i », « c » se prononce déjà [s] : nous avancions.' },
          { id: 'vf3', statement: 'L’imparfait s’utilise souvent pour décrire une habitude ou un décor dans le passé.', isTrue: true, explanation: 'Vrai ! Ex. : « Chaque matin, la cour résonnait de rires. »' },
        ],
      },
    ],
  },
  {
    id: 'conj-23',
    domainId: 'conjugaison',
    numberLabel: '23',
    sectionTitle: 'L’imparfait',
    title: 'L’imparfait des principaux verbes irréguliers du 3e groupe',
    shortDescription:
      'Conjuguer être, avoir, aller, faire, dire, venir, voir, pouvoir, vouloir et prendre à l’imparfait.',
    badge: {
      id: 'badge-conj-23',
      title: 'Maître de l’Imparfait (3e gr.)',
      subtitle: 'Imparfait du 3e groupe maîtrisé',
      icon: 'clock',
    },
    lesson: {
      introSituation: {
        contextLabel: 'Bonne nouvelle ! · L’imparfait est presque 100 % régulier',
        text: '« Il était seul, mais nous pouvions l’aider, nous faisions de la place et nous prenions soin de lui. »',
        observation:
          'Même pour les verbes du 3e groupe, l’imparfait est le temps le PLUS régulier : un seul verbe ne suit pas la règle de « nous » au présent : ÊTRE (j’étais) !',
      },
      sections: [
        {
          heading: '1. La méthode infaillible du « nous » au présent',
          explanation: 'Prends « nous » au présent, enlève -ons, et colle -ais, -ais, -ait, -ions, -iez, -aient :',
          bullets: [
            'faire → nous fais-ons → je faisais, nous faisions, ils faisaient.',
            'prendre → nous pren-ons → je prenais, nous prenions, ils prenaient (un seul n !).',
            'dire → nous dis-ons → je disais · venir → nous ven-ons → je venais.',
            'voir → nous voy-ons → je voyais, nous voyions (y + i !).',
          ],
        },
        {
          heading: '2. La seule exception : le verbe ÊTRE',
          explanation:
            '« Nous sommes » ne donne pas le radical : pour « être », le radical de l’imparfait est « ét- » → j’étais, tu étais, il était, nous étions, vous étiez, ils étaient.',
        },
      ],
      visual: {
        type: 'table',
        title: 'Les grands verbes du 3e groupe à l’imparfait',
        headers: ['Infinitif', 'Je / Il', 'Nous / Ils'],
        rows: [
          ['être (exception)', 'j’étais, il était', 'nous étions, ils étaient'],
          ['avoir', 'j’avais, il avait', 'nous avions, ils avaient'],
          ['faire', 'je faisais, il faisait', 'nous faisions, ils faisaient'],
          ['prendre', 'je prenais, il prenait', 'nous prenions, ils prenaient'],
          ['pouvoir / vouloir', 'je pouvais, je voulais', 'nous pouvions, ils voulaient'],
          ['voir / venir', 'je voyais, je venais', 'nous voyions, ils venaient'],
        ],
      },
      callouts: [
        {
          kind: 'retenir',
          title: 'À retenir',
          content:
            'À l’imparfait, « ils prenaient » et « ils venaient » ne prennent qu’UN SEUL « n » (contrairement au présent : ils prennent, ils viennent).',
        },
        {
          kind: 'astuce',
          title: 'Attention à « nous faisions » et « je faisais »',
          content:
            'On entend [fəzɛ] mais on écrit toujours « ai » comme dans « faire » : je faisais, tu faisais, il faisait !',
        },
      ],
    },
    exercises: [
      {
        id: 'conj-23-ex-1',
        type: 'texte_trous',
        title: 'Conjuguer les verbes du 3e groupe à l’imparfait',
        instruction: 'Écris chaque verbe entre parenthèses à l’imparfait.',
        difficulty: 1,
        mode: 'input',
        items: [
          { id: 't1', before: 'Autrefois, cet élève ', after: ' (être) très discret.', hint: 'être → ét-', acceptedAnswers: ['était'], explanation: 'Il était.' },
          { id: 't2', before: 'Nous ', after: ' (faire) tout pour le rassurer.', hint: 'faire → fais-', acceptedAnswers: ['faisions'], explanation: 'Nous faisions.' },
          { id: 't3', before: 'Tu ', after: ' (pouvoir) compter sur la maîtresse.', hint: 'pouvoir → pouv-', acceptedAnswers: ['pouvais'], explanation: 'Tu pouvais.' },
          { id: 't4', before: 'Ils ', after: ' (prendre) le temps de s’écouter.', hint: 'Un seul n à l’imparfait !', acceptedAnswers: ['prenaient'], explanation: 'Ils prenaient.' },
        ],
      },
      {
        id: 'conj-23-ex-2',
        type: 'qcm',
        title: 'Déjouer les pièges d’orthographe',
        instruction: 'Choisis la forme juste à l’imparfait.',
        difficulty: 2,
        questions: [
          { id: 'q1', prompt: '« Nous … bien que Paul avait besoin d’aide. » (voir)', options: ['voyons', 'voyions', 'voiyons'], correctIndex: 1, explanation: 'Radical voy- + -ions = nous voyions (y puis i).' },
          { id: 'q2', prompt: '« Elle … toujours la vérité avec courage. » (dire)', options: ['disait', 'ditait', 'disaient'], correctIndex: 0, explanation: 'Nous dis-ons → elle disait.' },
          { id: 'q3', prompt: '« Mes camarades … jouer avec moi chaque midi. » (venir)', options: ['vennaient', 'venaient', 'viennent'], correctIndex: 1, explanation: 'Un seul n à l’imparfait : ils venaient.' },
        ],
      },
      {
        id: 'conj-23-ex-3',
        type: 'correction',
        title: 'Corriger les formes à l’imparfait',
        instruction: 'Corrige la faute dans chaque verbe conjugué à l’imparfait.',
        difficulty: 2,
        items: [
          { id: 'cr1', sentenceBefore: 'Je ', wrongOrBaseSegment: 'fesais', sentenceAfter: ' un dessin pour mon ami.', hint: 'Le radical de « faire » s’écrit avec « ai ».', acceptedAnswers: ['faisais'], explanation: 'On écrit « je faisais ».' },
          { id: 'cr2', sentenceBefore: 'Ils ', wrongOrBaseSegment: 'prennaient', sentenceAfter: ' la défense du plus petit.', hint: 'Un seul n à l’imparfait.', acceptedAnswers: ['prenaient'], explanation: 'Ils prenaient (un seul n).' },
          { id: 'cr3', sentenceBefore: 'Vous ', wrongOrBaseSegment: 'avai', sentenceAfter: ' raison de prévenir un adulte.', hint: 'Terminaison de « vous » à l’imparfait.', acceptedAnswers: ['aviez'], explanation: 'Vous aviez (-iez).' },
        ],
      },
      {
        id: 'conj-23-ex-4',
        type: 'association',
        title: 'Associer infinitif et imparfait',
        instruction: 'Relie chaque verbe à sa conjugaison correcte à l’imparfait.',
        difficulty: 1,
        leftHeader: 'Infinitif',
        rightHeader: 'Imparfait',
        pairs: [
          { id: 'p1', left: 'aller (ils)', right: 'ils allaient', explanation: 'Nous all-ons → ils allaient.' },
          { id: 'p2', left: 'vouloir (tu)', right: 'tu voulais', explanation: 'Nous voul-ons → tu voulais.' },
          { id: 'p3', left: 'savoir (nous)', right: 'nous savions', explanation: 'Nous sav-ons → nous savions.' },
          { id: 'p4', left: 'être (vous)', right: 'vous étiez', explanation: 'Radical ét- → vous étiez.' },
        ],
      },
      {
        id: 'conj-23-ex-5',
        type: 'vrai_faux',
        title: 'Vrai ou faux sur l’imparfait du 3e groupe',
        instruction: 'Indique si chaque phrase est bien conjuguée à l’imparfait.',
        difficulty: 3,
        items: [
          { id: 'vf1', statement: '« Vous faisiez de votre mieux pour l’accueillir. » est à l’imparfait.', isTrue: true, explanation: 'Vrai ! Radical fais- + -iez.' },
          { id: 'vf2', statement: '« Nous sommes allés » est conjugué à l’imparfait.', isTrue: false, explanation: 'Faux ! C’est du passé composé.' },
          { id: 'vf3', statement: '« Vous voyiez » s’écrit avec un y suivi d’un i.', isTrue: true, explanation: 'Vrai ! Radical voy- + -iez = voyiez.' },
        ],
      },
    ],
  },
  {
    id: 'conj-24',
    domainId: 'conjugaison',
    numberLabel: '24',
    sectionTitle: 'Le passé composé',
    title: 'Le passé composé formé avec l’auxiliaire avoir',
    shortDescription:
      'Former le passé composé avec avoir au présent + participe passé (-é, -i, -u, -is, -it) pour raconter une action passée.',
    badge: {
      id: 'badge-conj-24',
      title: 'Expert du Passé Composé (avoir)',
      subtitle: 'Passé composé avec avoir maîtrisé',
      icon: 'shield',
    },
    lesson: {
      introSituation: {
        contextLabel: 'Raconter un fait passé · Hier à l’école',
        text: '« Hier, Maya a écouté Paul, elle a compris sa peine et les élèves ont choisi de réagir ensemble. »',
        observation:
          'Le passé composé est un temps composé en deux mots : l’auxiliaire « avoir » au présent + le participe passé du verbe.',
      },
      sections: [
        {
          heading: '1. Auxiliaire avoir au présent + participe passé',
          explanation:
            'j’ai, tu as, il/elle/on a, nous avons, vous avez, ils/elles ont + le participe passé :',
          bullets: [
            '1er groupe → -é : écouter → écouté, aider → aidé.',
            '2e groupe → -i : choisir → choisi, agir → agi, réussir → réussi.',
            '3e groupe → -u (voulu, vu, pu, eu, défendu), -is (pris, compris, mis), -it (dit, écrit, fait), -é (été).',
          ],
        },
        {
          heading: '2. Règle d’accord avec l’auxiliaire avoir (base CM2)',
          explanation:
            'Avec l’auxiliaire « avoir », le participe passé NE S’ACCORDE PAS avec le sujet : « Elles ont aidé », « Les élèves ont réussi ».',
        },
      ],
      visual: {
        type: 'table',
        title: 'Les participes passés à connaître',
        headers: ['Groupe', 'Infinitif', 'Participe passé', 'Exemple au passé composé'],
        rows: [
          ['1er groupe', 'aider, rassurer', '-é (aidé, rassuré)', 'Elles ont rassuré leur amie.'],
          ['2e groupe', 'choisir, réussir', '-i (choisi, réussi)', 'Nous avons réussi ensemble.'],
          ['3e groupe (-u)', 'voir, pouvoir, avoir', 'vu, pu, eu', 'Tu as pu en parler.'],
          ['3e groupe (-is/-it)', 'prendre, dire, faire', 'pris, dit, fait', 'Il a pris sa défense · Elle a dit stop.'],
        ],
      },
      callouts: [
        {
          kind: 'retenir',
          title: 'À retenir',
          content:
            'Pour trouver la lettre finale muette d’un participe passé du 3e groupe, mets-le au féminin dans ta tête : pris → priSe (-s), dit → diTe (-t), fait → faiTe (-t) !',
        },
        {
          kind: 'astuce',
          title: 'Ne pas accorder avec le sujet',
          content:
            'Avec « avoir », même si le sujet est féminin pluriel, le participe passé reste invariable avec le sujet : « Les filles ont applaudi. »',
        },
      ],
    },
    exercises: [
      {
        id: 'conj-24-ex-1',
        type: 'texte_trous',
        title: 'Former le passé composé avec avoir',
        instruction: 'Conjugue chaque verbe au passé composé (auxiliaire + participe passé).',
        difficulty: 1,
        mode: 'input',
        items: [
          { id: 't1', before: 'Hier, Léo ', after: ' (aider) son voisin.', hint: 'avoir + aidé', acceptedAnswers: ['a aidé'], explanation: 'Léo a aidé.' },
          { id: 't2', before: 'Nous ', after: ' (choisir) un jeu inclusif.', hint: 'avoir + choisi', acceptedAnswers: ['avons choisi'], explanation: 'Nous avons choisi.' },
          { id: 't3', before: 'Les élèves ', after: ' (comprendre) le message.', hint: 'comprendre → compris', acceptedAnswers: ['ont compris'], explanation: 'Les élèves ont compris.' },
          { id: 't4', before: 'Tu ', after: ' (faire) preuve de courage.', hint: 'faire → fait', acceptedAnswers: ['as fait'], explanation: 'Tu as fait.' },
        ],
      },
      {
        id: 'conj-24-ex-2',
        type: 'association',
        title: 'Trouver le bon participe passé (3e groupe)',
        instruction: 'Relie chaque infinitif à son participe passé.',
        difficulty: 1,
        leftHeader: 'Infinitif',
        rightHeader: 'Participe passé',
        pairs: [
          { id: 'p1', left: 'prendre', right: 'pris', explanation: 'Féminin : prise → -s.' },
          { id: 'p2', left: 'dire', right: 'dit', explanation: 'Féminin : dite → -t.' },
          { id: 'p3', left: 'pouvoir', right: 'pu', explanation: 'J’ai pu.' },
          { id: 'p4', left: 'avoir', right: 'eu', explanation: 'Tu as eu.' },
        ],
      },
      {
        id: 'conj-24-ex-3',
        type: 'qcm',
        title: 'Choisir la bonne forme avec « avoir »',
        instruction: 'Attention à la lettre finale muette et à l’invariabilité avec le sujet !',
        difficulty: 2,
        questions: [
          { id: 'q1', prompt: '« Les déléguées … une affiche sur le respect. » (réaliser)', options: ['ont réalisées', 'ont réalisé', 'ont réaliser'], correctIndex: 1, explanation: 'Avec « avoir », le participe passé ne s’accorde pas avec le sujet → ont réalisé.' },
          { id: 'q2', prompt: '« Elle … un mot gentil à son camarade. » (écrire)', options: ['a écri', 'a écrit', 'a écris'], correctIndex: 1, explanation: 'Féminin : écrite → écrit (-t).' },
          { id: 'q3', prompt: '« Nous … que Tom était inquiet. » (voir)', options: ['avons vus', 'avons vu', 'avons voit'], correctIndex: 1, explanation: 'Participe passé de voir : vu → nous avons vu.' },
        ],
      },
      {
        id: 'conj-24-ex-4',
        type: 'correction',
        title: 'Corriger les fautes de participe passé',
        instruction: 'Corrige le participe passé mal écrit.',
        difficulty: 2,
        items: [
          { id: 'cr1', sentenceBefore: 'Mes amies ont ', wrongOrBaseSegment: 'applaudies', sentenceAfter: ' ce geste.', hint: 'Avec « avoir », pas d’accord avec le sujet.', acceptedAnswers: ['applaudi'], explanation: 'Elles ont applaudi (invariable).' },
          { id: 'cr2', sentenceBefore: 'Paul a ', wrongOrBaseSegment: 'prit', sentenceAfter: ' la main de son petit frère.', hint: 'Féminin : priSe.', acceptedAnswers: ['pris'], explanation: 'Participe passé de prendre : pris (-s).' },
          { id: 'cr3', sentenceBefore: 'Ils ont ', wrongOrBaseSegment: 'aider', sentenceAfter: ' le nouvel élève.', hint: 'Participe passé en -é (pas infinitif -er).', acceptedAnswers: ['aidé'], explanation: 'On peut remplacer par « vendu » → aidé.' },
        ],
      },
      {
        id: 'conj-24-ex-5',
        type: 'vrai_faux',
        title: 'Vrai ou faux : passé composé avec avoir',
        instruction: 'Indique si chaque phrase est correctement écrite.',
        difficulty: 3,
        items: [
          { id: 'vf1', statement: '« Elles ont dit stop aux rumeurs. » est correctement écrite.', isTrue: true, explanation: 'Vrai ! Auxiliaire avoir → dit reste invariable.' },
          { id: 'vf2', statement: '« J’ai été très heureux de t’aider. » utilise l’auxiliaire être.', isTrue: false, explanation: 'Faux ! Le verbe « être » se conjugue avec l’auxiliaire AVOIR (« j’ai été ») !' },
          { id: 'vf3', statement: '« Ils ont voulus jouer ensemble. » est correctement écrite.', isTrue: false, explanation: 'Faux ! Pas de -s avec le sujet : « Ils ont voulu ».' },
        ],
      },
    ],
  },
  {
    id: 'conj-25',
    domainId: 'conjugaison',
    numberLabel: '25',
    sectionTitle: 'Le passé composé',
    title: 'Le passé composé formé avec l’auxiliaire être',
    shortDescription:
      'Reconnaître les verbes conjugués avec « être » (aller, venir, arriver, partir, rester, tomber, verbes pronominaux…) et accorder le participe passé avec le sujet.',
    badge: {
      id: 'badge-conj-25',
      title: 'Gardien de l’Accord (être)',
      subtitle: 'Passé composé avec être maîtrisé',
      icon: 'heart',
    },
    lesson: {
      introSituation: {
        contextLabel: 'Accord obligatoire ! · Avec être',
        text: '« Inès est allée voir la maîtresse. Les deux camarades sont restées ensemble et se sont entraidées. »',
        observation:
          'Avec l’auxiliaire « être », le participe passé s’accorde TOUJOURS en genre et en nombre avec le sujet (comme un adjectif) !',
      },
      sections: [
        {
          heading: '1. Quels verbes utilisent l’auxiliaire « être » ?',
          explanation:
            'On emploie « être » pour une quinzaine de verbes de mouvement ou d’état et pour tous les verbes pronominaux (se parler, s’entraider) :',
          bullets: [
            'Aller / venir (revenir, devenir) · arriver / partir · entrer / sortir · monter / descendre · naître / mourir · tomber / rester / passer / retourner.',
            'Verbes pronominaux : je me suis excusé(e), nous nous sommes entraidés.',
          ],
        },
        {
          heading: '2. L’accord avec le sujet',
          explanation: 'Regarde toujours le genre et le nombre du sujet :',
          examples: [
            { sentence: 'Léo est venu. / Maya est venue.', highlight: 'venu / venue (-e)' },
            { sentence: 'Les garçons sont venus. / Les filles sont venues.', highlight: 'venus (-s) / venues (-es)' },
          ],
        },
      ],
      visual: {
        type: 'table',
        title: 'Tableau d’accord avec l’auxiliaire être',
        headers: ['Sujet', 'Genre & nombre', 'aller', 'venir'],
        rows: [
          ['Paul', 'Masculin singulier', 'est allé', 'est venu'],
          ['Nora', 'Féminin singulier', 'est allée (-e)', 'est venue (-e)'],
          ['Paul et Léo', 'Masculin pluriel', 'sont allés (-s)', 'sont venus (-s)'],
          ['Nora et Maya', 'Féminin pluriel', 'sont allées (-es)', 'sont venues (-es)'],
        ],
      },
      callouts: [
        {
          kind: 'retenir',
          title: 'À retenir',
          content:
            'Auxiliaire ÊTRE = ACCORD avec le sujet ! Si le sujet mêle féminin et masculin (« Maya et Paul »), l’accord se fait au masculin pluriel (« sont venus »).',
        },
        {
          kind: 'astuce',
          title: 'La maison du verbe être',
          content:
            'Imagine une maison où l’on entre, on monte, on reste, on descend, on sort, on part, on arrive, on tombe, on revient : tous ces verbes se conjuguent avec « être » !',
        },
      ],
    },
    exercises: [
      {
        id: 'conj-25-ex-1',
        type: 'texte_trous',
        title: 'Accorder le participe passé avec être',
        instruction: 'Choisis la bonne orthographe du participe passé selon le sujet.',
        difficulty: 1,
        mode: 'choices',
        items: [
          { id: 't1', before: 'Samia est ', after: ' voir la médiatrice.', choices: ['allé', 'allée', 'allés'], acceptedAnswers: ['allée'], explanation: 'Sujet féminin singulier (Samia) → allée.' },
          { id: 't2', before: 'Les déléguées (filles) sont ', after: ' aider le groupe.', choices: ['venus', 'venue', 'venues'], acceptedAnswers: ['venues'], explanation: 'Sujet féminin pluriel → venues.' },
          { id: 't3', before: 'Tom et Nora sont ', after: ' calmes pendant le débat.', choices: ['resté', 'restés', 'restées'], acceptedAnswers: ['restés'], explanation: 'Masculin + féminin pluriel → masculin pluriel : restés.' },
          { id: 't4', before: 'La nouvelle élève est ', after: ' souriante ce matin.', choices: ['arrivé', 'arrivée', 'arrivées'], acceptedAnswers: ['arrivée'], explanation: 'Féminin singulier → arrivée.' },
        ],
      },
      {
        id: 'conj-25-ex-2',
        type: 'classement',
        title: 'Auxiliaire avoir ou auxiliaire être ?',
        instruction: 'Classe chaque verbe selon l’auxiliaire qu’il utilise au passé composé.',
        difficulty: 1,
        categories: [
          { id: 'etre', label: 'Avec être' },
          { id: 'avoir', label: 'Avec avoir' },
        ],
        items: [
          { id: 'c1', text: 'venir', categoryId: 'etre', explanation: 'Je suis venu(e).' },
          { id: 'c2', text: 'écouter', categoryId: 'avoir', explanation: 'J’ai écouté.' },
          { id: 'c3', text: 'arriver', categoryId: 'etre', explanation: 'Elle est arrivée.' },
          { id: 'c4', text: 'rester', categoryId: 'etre', explanation: 'Ils sont restés.' },
          { id: 'c5', text: 'réussir', categoryId: 'avoir', explanation: 'Nous avons réussi.' },
          { id: 'c6', text: 'tomber', categoryId: 'etre', explanation: 'Il est tombé.' },
        ],
      },
      {
        id: 'conj-25-ex-3',
        type: 'texte_trous',
        title: 'Conjuguer au passé composé avec être',
        instruction: 'Écris l’auxiliaire et le participe passé bien accordé.',
        difficulty: 2,
        mode: 'input',
        items: [
          { id: 't1', before: 'Clara ', after: ' (partir) prévenir un adulte.', hint: 'être + féminin sing.', acceptedAnswers: ['est partie'], explanation: 'Clara est partie (-e).' },
          { id: 't2', before: 'Les garçons ', after: ' (venir) jouer avec Noa.', hint: 'être + masculin pluriel', acceptedAnswers: ['sont venus'], explanation: 'Les garçons sont venus (-s).' },
          { id: 't3', before: 'Ma sœur ', after: ' (devenir) ambassadrice contre le harcèlement.', hint: 'être + féminin sing.', acceptedAnswers: ['est devenue'], explanation: 'Ma sœur est devenue (-e).' },
        ],
      },
      {
        id: 'conj-25-ex-4',
        type: 'correction',
        title: 'Corriger les accords avec être',
        instruction: 'Corrige le participe passé mal accordé.',
        difficulty: 2,
        items: [
          { id: 'cr1', sentenceBefore: 'Les élèves (filles) sont ', wrongOrBaseSegment: 'entré', sentenceAfter: ' dans la salle calme.', hint: 'Féminin pluriel.', acceptedAnswers: ['entrées'], explanation: 'Sujet féminin pluriel → entrées.' },
          { id: 'cr2', sentenceBefore: 'Maya est ', wrongOrBaseSegment: 'tombé', sentenceAfter: ' et Léo l’a aidée.', hint: 'Maya → féminin singulier.', acceptedAnswers: ['tombée'], explanation: 'Maya est tombée (-e).' },
          { id: 'cr3', sentenceBefore: 'Mes cousins sont ', wrongOrBaseSegment: 'revenu', sentenceAfter: ' nous remercier.', hint: 'Masculin pluriel.', acceptedAnswers: ['revenus'], explanation: 'Mes cousins sont revenus (-s).' },
        ],
      },
      {
        id: 'conj-25-ex-5',
        type: 'qcm',
        title: 'Choisir entre avoir et être',
        instruction: 'Complète chaque phrase avec la forme correcte.',
        difficulty: 3,
        questions: [
          { id: 'q1', prompt: '« Elles … ensemble dans la bibliothèque. » (rester)', options: ['ont resté', 'sont restées', 'sont resté'], correctIndex: 1, explanation: '« rester » se conjugue avec être + accord féminin pluriel : sont restées.' },
          { id: 'q2', prompt: '« Les deux amies … l’histoire au directeur. » (raconter)', options: ['sont racontées', 'ont raconté', 'ont racontées'], correctIndex: 1, explanation: '« raconter » utilise « avoir » → ont raconté.' },
          { id: 'q3', prompt: '« Inès et moi (deux filles) … arrivées à l’heure. »', options: ['avons', 'sommes', 'êtes'], correctIndex: 1, explanation: '« arriver » se conjugue avec être : nous sommes arrivées.' },
        ],
      },
    ],
  },
  {
    id: 'conj-26',
    domainId: 'conjugaison',
    numberLabel: '26',
    sectionTitle: 'Le passé simple',
    title: 'Le passé simple des verbes du 1er groupe',
    shortDescription:
      'Reconnaître et conjuguer les verbes du 1er groupe au passé simple (surtout aux 3es personnes : -a, -èrent) pour lire et écrire des récits.',
    badge: {
      id: 'badge-conj-26',
      title: 'Écrivain du Passé Simple',
      subtitle: 'Passé simple du 1er groupe maîtrisé',
      icon: 'feather',
    },
    lesson: {
      introSituation: {
        contextLabel: 'Dans un roman · Le temps du récit',
        text: '« Soudain, Inès s’approcha du banc, posa la main sur l’épaule de Léo et les autres élèves l’imitèrent. »',
        observation:
          'Dans les histoires et les romans, on raconte les actions soudaines au passé simple : « s’approcha » (-a) et « imitèrent » (-èrent).',
      },
      sections: [
        {
          heading: '1. Les terminaisons du passé simple (1er groupe)',
          explanation:
            'En CM2, on utilise surtout la 3e personne du singulier (-a) et la 3e personne du pluriel (-èrent), mais voici la conjugaison complète :',
          bullets: [
            'je parlai · tu parlas · il/elle/on parla · nous parlâmes · vous parlâtes · ils/elles parlèrent.',
            'Le verbe « aller » suit exactement le même modèle au passé simple : il alla, ils allèrent !',
          ],
        },
        {
          heading: '2. Particularités des verbes en -ger et -cer',
          explanation:
            'Devant « a », les verbes en -ger gardent un « e » (il partagea, il encouragea) et ceux en -cer prennent une cédille (il commença, il avança). Mais devant « è », pas besoin (ils partagèrent, ils commencèrent).',
        },
      ],
      visual: {
        type: 'table',
        title: 'Le passé simple des verbes du 1er groupe (+ aller)',
        headers: ['Infinitif', 'Il / Elle / On (-a)', 'Ils / Elles (-èrent)'],
        rows: [
          ['écouter', 'il écouta', 'ils écoutèrent'],
          ['rassurer', 'elle rassura', 'elles rassurèrent'],
          ['partager (-ger)', 'il partagea (-ea)', 'ils partagèrent'],
          ['commencer (-cer)', 'elle commença (-ça)', 'elles commencèrent'],
          ['aller', 'il alla', 'ils allèrent'],
        ],
      },
      callouts: [
        {
          kind: 'retenir',
          title: 'À retenir',
          content:
            'N’oublie jamais l’accent grave sur le « è » de -èrent : « ils aidèrent », « elles parlèrent » !',
        },
        {
          kind: 'astuce',
          title: 'Ne pas confondre futur (-era) et passé simple (-a)',
          content:
            '« Il aidera » (avec un r) = futur. « Il aida » (sans r) = passé simple !',
        },
      ],
    },
    exercises: [
      {
        id: 'conj-26-ex-1',
        type: 'texte_trous',
        title: 'Conjuguer au passé simple (il / ils)',
        instruction: 'Écris chaque verbe entre parenthèses au passé simple.',
        difficulty: 1,
        mode: 'input',
        items: [
          { id: 't1', before: 'Soudain, Nora ', after: ' (proposer) un jeu à Paul.', hint: 'il/elle → -a', acceptedAnswers: ['proposa'], explanation: 'Nora proposa (-a).' },
          { id: 't2', before: 'Aussitôt, les élèves ', after: ' (arrêter) leurs moqueries.', hint: 'ils → -èrent', acceptedAnswers: ['arrêtèrent'], explanation: 'Les élèves arrêtèrent (-èrent).' },
          { id: 't3', before: 'Le directeur ', after: ' (écouter) les deux enfants.', hint: 'il → -a', acceptedAnswers: ['écouta'], explanation: 'Le directeur écouta (-a).' },
          { id: 't4', before: 'Ils ', after: ' (aller) tous ensemble sous le préau.', hint: 'aller → allèrent', acceptedAnswers: ['allèrent'], explanation: 'Ils allèrent (-èrent).' },
        ],
      },
      {
        id: 'conj-26-ex-2',
        type: 'qcm',
        title: 'Les verbes en -ger et -cer au passé simple',
        instruction: 'Choisis la bonne forme au passé simple.',
        difficulty: 2,
        questions: [
          { id: 'q1', prompt: '« Tom … son goûter avec le nouvel élève. » (partager)', options: ['partaga', 'partagea', 'partagera'], correctIndex: 1, explanation: 'Il faut un « e » devant « a » : il partagea.' },
          { id: 'q2', prompt: '« La classe … immédiatement un projet solidaire. » (commencer)', options: ['commenca', 'commença', 'commencera'], correctIndex: 1, explanation: 'Il faut une cédille devant « a » : elle commença.' },
          { id: 'q3', prompt: '« Les amis … Paul pour son exposé. » (encourager)', options: ['encouragèrent', 'encourageèrent', 'encouragèrents'], correctIndex: 0, explanation: 'Devant « è », g se prononce déjà [ʒ] → encouragèrent.' },
        ],
      },
      {
        id: 'conj-26-ex-3',
        type: 'classement',
        title: 'Passé simple ou futur simple ?',
        instruction: 'Attention à la présence du « r » ! Classe chaque forme.',
        difficulty: 2,
        categories: [
          { id: 'ps', label: 'Passé simple' },
          { id: 'fut', label: 'Futur simple' },
        ],
        items: [
          { id: 'c1', text: 'elle rassura', categoryId: 'ps', explanation: 'Terminaison -a (sans r) → passé simple.' },
          { id: 'c2', text: 'elle rassurera', categoryId: 'fut', explanation: 'Infinitif + -a (avec r) → futur simple.' },
          { id: 'c3', text: 'j’écoutai', categoryId: 'ps', explanation: 'Terminaison -ai (sans r) → passé simple.' },
          { id: 'c4', text: 'j’écouterai', categoryId: 'fut', explanation: 'Infinitif + -ai (avec r) → futur simple.' },
          { id: 'c5', text: 'ils aidèrent', categoryId: 'ps', explanation: 'Terminaison -èrent → passé simple.' },
          { id: 'c6', text: 'ils aideront', categoryId: 'fut', explanation: 'Terminaison -eront → futur simple.' },
        ],
      },
      {
        id: 'conj-26-ex-4',
        type: 'correction',
        title: 'Corriger les fautes du passé simple',
        instruction: 'Corrige le verbe mal orthographié au passé simple.',
        difficulty: 2,
        items: [
          { id: 'cr1', sentenceBefore: 'Les témoins ', wrongOrBaseSegment: 'parlerent', sentenceAfter: ' à la maîtresse.', hint: 'N’oublie pas l’accent grave !', acceptedAnswers: ['parlèrent'], explanation: 'On écrit « parlèrent » avec un è.' },
          { id: 'cr2', sentenceBefore: 'Maya ', wrongOrBaseSegment: 'avanca', sentenceAfter: ' vers son camarade isolé.', hint: 'Verbe en -cer devant a.', acceptedAnswers: ['avança'], explanation: 'Elle avança (avec un ç).' },
          { id: 'cr3', sentenceBefore: 'Il ', wrongOrBaseSegment: 'protéga', sentenceAfter: ' le plus petit.', hint: 'Verbe en -ger devant a.', acceptedAnswers: ['protégea'], explanation: 'Il protégea (avec un e).' },
        ],
      },
      {
        id: 'conj-26-ex-5',
        type: 'association',
        title: 'Passer du présent au passé simple',
        instruction: 'Associe chaque verbe au présent à sa forme au passé simple.',
        difficulty: 3,
        leftHeader: 'Présent',
        rightHeader: 'Passé simple',
        pairs: [
          { id: 'p1', left: 'il console', right: 'il consola', explanation: '-a à la 3e pers. sing.' },
          { id: 'p2', left: 'ils consolent', right: 'ils consolèrent', explanation: '-èrent à la 3e pers. plur.' },
          { id: 'p3', left: 'il va', right: 'il alla', explanation: 'Aller → il alla.' },
          { id: 'p4', left: 'ils vont', right: 'ils allèrent', explanation: 'Aller → ils allèrent.' },
        ],
      },
    ],
  },
];
