import type { ChapterDefinition } from '../types/curriculum';

export const ORTHOGRAPHE_ADJECTIFS: ChapterDefinition[] = [
  {
    id: 'orth-40',
    domainId: 'orthographe',
    numberLabel: '40',
    sectionTitle: 'L’accord de l’adjectif et du participe passé',
    title: 'L’accord en nombre de l’adjectif épithète',
    shortDescription:
      'Accorder au pluriel l’adjectif épithète dans le GN (-s, invariable en -s/-x, -eau → -eaux, -al → -aux).',
    badge: {
      id: 'badge-orth-40',
      title: 'Pro du Pluriel Adjectif',
      subtitle: 'Accord en nombre de l’épithète maîtrisé',
      icon: 'spark',
    },
    lesson: {
      introSituation: {
        contextLabel: 'Dans le groupe nominal · Singulier → Pluriel',
        text: '« Un geste amical → des gestes amicaux. Un beau sourire joyeux → de beaux sourires joyeux. »',
        observation:
          'L’adjectif épithète prend le même nombre que le nom qu’il accompagne !',
      },
      sections: [
        {
          heading: '1. Règle générale et adjectifs déjà en -s ou -x',
          explanation: 'En général, on ajoute -s (un ami fidèle → des amis fidèles). Les adjectifs masculins déjà terminés par -s ou -x ne changent pas (un enfant heureux → des enfants heureux, un ton doux → des tons doux).',
        },
        {
          heading: '2. Les adjectifs en -eau et en -al',
          explanation: 'Deux terminaisons prennent -x / -aux au masculin pluriel :',
          bullets: [
            '-eau → -eaux : beau → beaux, nouveau → nouveaux (« de nouveaux camarades »).',
            '-al → -aux : amical → amicaux, loyal → loyaux, égal → égaux (sauf banals, finals, fatals, navals).',
          ],
        },
      ],
      visual: {
        type: 'table',
        title: 'Pluriel des adjectifs épithètes',
        headers: ['Terminaison', 'Singulier', 'Pluriel'],
        rows: [
          ['Générale (+ s)', 'un mot gentil', 'des mots gentils'],
          ['En -s ou -x (invariable)', 'un élève courageux', 'des élèves courageux'],
          ['En -eau (+ x)', 'un nouveau jeu', 'de nouveaux jeux'],
          ['En -al (-aux)', 'un geste amical', 'des gestes amicaux'],
        ],
      },
      callouts: [
        { kind: 'retenir', title: 'À retenir', content: 'Si un adjectif qualifie DEUX noms au singulier (« un calme et un respect parfaits »), il se met au PLURIEL !' },
        { kind: 'astuce', title: '« bleu » au pluriel', content: 'Comme le nom, l’adjectif « bleu » prend un -s : « des cahiers bleus ».' },
      ],
    },
    exercises: [
      {
        id: 'orth-40-ex-1',
        type: 'texte_trous',
        title: 'Accorder l’adjectif épithète au pluriel',
        instruction: 'Écris l’adjectif entre parenthèses au pluriel.',
        difficulty: 1,
        mode: 'input',
        items: [
          { id: 't1', before: 'Des élèves ', after: ' (attentif) repèrent vite un ami triste.', hint: '+ s', acceptedAnswers: ['attentifs'], explanation: 'attentif → attentifs.' },
          { id: 't2', before: 'De ', after: ' (nouveau) camarades arrivent lundi.', hint: '-eau → -eaux', acceptedAnswers: ['nouveaux'], explanation: 'nouveau → nouveaux.' },
          { id: 't3', before: 'Des échanges ', after: ' (amical) règlent les tensions.', hint: '-al → -aux', acceptedAnswers: ['amicaux'], explanation: 'amical → amicaux.' },
          { id: 't4', before: 'Des témoins ', after: ' (courageux) osent dire stop.', hint: 'Finit déjà par -x !', acceptedAnswers: ['courageux'], explanation: 'Déjà terminé par -x → invariable : courageux.' },
        ],
      },
      {
        id: 'orth-40-ex-2',
        type: 'classement',
        title: 'Pluriel en -s, -x/-aux ou invariable ?',
        instruction: 'Classe chaque adjectif masculin selon son comportement au pluriel.',
        difficulty: 2,
        categories: [
          { id: 's', label: 'Prend -s' },
          { id: 'x', label: 'Devient -eaux ou -aux' },
          { id: 'inv', label: 'Ne change pas (-s / -x)' },
        ],
        items: [
          { id: 'c1', text: 'loyal', categoryId: 'x', explanation: 'loyal → loyaux.' },
          { id: 'c2', text: 'respectueux', categoryId: 'inv', explanation: 'Finit par -x → respectueux.' },
          { id: 'c3', text: 'solidaire', categoryId: 's', explanation: 'solidaire → solidaires.' },
          { id: 'c4', text: 'beau', categoryId: 'x', explanation: 'beau → beaux.' },
          { id: 'c5', text: 'heureux', categoryId: 'inv', explanation: 'Finit par -x → heureux.' },
          { id: 'c6', text: 'bleu', categoryId: 's', explanation: 'Exception : bleu → bleus.' },
        ],
      },
      {
        id: 'orth-40-ex-3',
        type: 'correction',
        title: 'Corriger les accords en nombre',
        instruction: 'Corrige l’adjectif mal accordé.',
        difficulty: 2,
        items: [
          { id: 'cr1', sentenceBefore: 'Nos ', wrongOrBaseSegment: 'principal', sentenceAfter: ' objectifs sont le respect et l’entraide.', hint: '-al → -aux.', acceptedAnswers: ['principaux'], explanation: 'principaux objectifs.' },
          { id: 'cr2', sentenceBefore: 'Des mots ', wrongOrBaseSegment: 'gentil', sentenceAfter: ' font toujours du bien.', hint: 'Pluriel de gentil.', acceptedAnswers: ['gentils'], explanation: 'Des mots gentils (-s).' },
          { id: 'cr3', sentenceBefore: 'De ', wrongOrBaseSegment: 'beau', sentenceAfter: ' projets collectifs naissent.', hint: '-eau → -eaux.', acceptedAnswers: ['beaux'], explanation: 'De beaux projets.' },
        ],
      },
      {
        id: 'orth-40-ex-4',
        type: 'qcm',
        title: 'Choisir le bon pluriel',
        instruction: 'Sélectionne la bonne forme pour chaque groupe nominal.',
        difficulty: 2,
        questions: [
          { id: 'q1', prompt: '« Des droits … pour chaque enfant. » (égal)', options: ['égals', 'égaux', 'égales'], correctIndex: 1, explanation: 'Masculin pluriel de égal : égaux.' },
          { id: 'q2', prompt: '« Des conseils … pour apaiser une dispute. » (précieux)', options: ['précieuxs', 'précieux', 'précieuses'], correctIndex: 1, explanation: 'Masculin pluriel invariable en -x : précieux.' },
          { id: 'q3', prompt: '« Des feutres … pour notre affiche. » (bleu)', options: ['bleux', 'bleus', 'bleu'], correctIndex: 1, explanation: 'Bleu prend un -s : bleus.' },
        ],
      },
      {
        id: 'orth-40-ex-5',
        type: 'vrai_faux',
        title: 'Vrai ou faux sur le pluriel de l’épithète',
        instruction: 'Vérifie tes acquis.',
        difficulty: 3,
        items: [
          { id: 'vf1', statement: 'On écrit « des résultats finals » ou « des résultats finaux » mais « des gestes amicaux » prend toujours -aux.', isTrue: true, explanation: 'Vrai ! Amical fait toujours amicaux.' },
          { id: 'vf2', statement: 'Dans « un cahier et un livre neufs », l’adjectif « neufs » prend un -s.', isTrue: true, explanation: 'Vrai ! Il qualifie deux noms à la fois → pluriel.' },
          { id: 'vf3', statement: 'L’adjectif « bas » prend un deuxième -s au masculin pluriel (« bass »).', isTrue: false, explanation: 'Faux ! Il reste « bas ».' },
        ],
      },
    ],
  },
  {
    id: 'orth-41',
    domainId: 'orthographe',
    numberLabel: '41',
    sectionTitle: 'L’accord de l’adjectif et du participe passé',
    title: 'L’accord en genre de l’adjectif épithète',
    shortDescription:
      'Former le féminin de l’adjectif épithète (-e, -euse, -ive, -ère, -elle/-enne/-onne, et les féminins particuliers comme doux/douce, beau/belle).',
    badge: {
      id: 'badge-orth-41',
      title: 'Artisan du Féminin',
      subtitle: 'Accord en genre de l’épithète maîtrisé',
      icon: 'feather',
    },
    lesson: {
      introSituation: {
        contextLabel: 'Masculin → Féminin',
        text: '« Un camarade attentif et généreux → une camarade attentive et généreuse. Un nouvel ami → une nouvelle amie. »',
        observation:
          'Pour passer un adjectif au féminin, on ajoute souvent -e, mais certaines consonnes changent ou doublent !',
      },
      sections: [
        {
          heading: '1. Les transformations régulières au féminin',
          explanation: 'Repère la fin du masculin :',
          bullets: [
            'Règle générale : + e (grand → grande, amical → amicale) ; déjà en -e : invariable (calme, solidaire, juste).',
            '-eux → -euse (courageux → courageuse, respectueux → respectueuse).',
            '-if → -ive (attentif → attentive, actif → active, positif → positive).',
            '-er → -ère (fier → fière, premier → première) · -el / -en / -on → -elle / -enne / -onne (bon → bonne, gentil → gentille).',
          ],
        },
        {
          heading: '2. Les féminins particuliers très fréquents',
          explanation: 'doux → douce · faux → fausse · blanc → blanche · franc → franche · public → publique · beau → belle · nouveau → nouvelle · vieux → vieille · long → longue.',
        },
      ],
      visual: {
        type: 'table',
        title: 'Les principales transformations au féminin',
        headers: ['Masculin', 'Féminin', 'Exemples'],
        rows: [
          ['-eux', '-euse', 'généreux → généreuse · sérieux → sérieuse'],
          ['-if', '-ive', 'attentif → attentive · compréhensif → compréhensive'],
          ['-el / -on / -en', '-elle / -onne / -enne', 'naturel → naturelle · bon → bonne'],
          ['Particuliers', 'douce, belle, nouvelle, longue', 'une voix douce · une belle entraide'],
        ],
      },
      callouts: [
        { kind: 'retenir', title: 'À retenir', content: '« beau, nouveau, vieux » deviennent « bel, nouvel, vieil » devant un nom masculin commençant par une voyelle (« un nouvel élève ») et « belle, nouvelle, vieille » au féminin !' },
        { kind: 'astuce', title: 'Attention à -et → -ète / -ette', content: 'discret → discrète, inquiet → inquiète (accent grave + 1 t), mais muet → muette, net → nette (2 t).' },
      ],
    },
    exercises: [
      {
        id: 'orth-41-ex-1',
        type: 'texte_trous',
        title: 'Mettre l’adjectif au féminin',
        instruction: 'Écris au féminin l’adjectif entre parenthèses.',
        difficulty: 1,
        mode: 'input',
        items: [
          { id: 't1', before: 'Une écoute ', after: ' (attentif) rassure un ami.', hint: '-if → -ive', acceptedAnswers: ['attentive'], explanation: 'attentif → attentive.' },
          { id: 't2', before: 'Une élève ', after: ' (courageux) intervient.', hint: '-eux → -euse', acceptedAnswers: ['courageuse'], explanation: 'courageux → courageuse.' },
          { id: 't3', before: 'Une parole ', after: ' (doux) apaise la colère.', hint: 'Féminin particulier de doux', acceptedAnswers: ['douce'], explanation: 'doux → douce.' },
          { id: 't4', before: 'Une ', after: ' (nouveau) charte de classe.', hint: 'nouveau → ?', acceptedAnswers: ['nouvelle'], explanation: 'nouveau → nouvelle.' },
        ],
      },
      {
        id: 'orth-41-ex-2',
        type: 'association',
        title: 'Relier masculin et féminin particuliers',
        instruction: 'Associe chaque adjectif masculin à son féminin exact.',
        difficulty: 1,
        leftHeader: 'Masculin',
        rightHeader: 'Féminin',
        pairs: [
          { id: 'p1', left: 'franc', right: 'franche', explanation: 'Une discussion franche.' },
          { id: 'p2', left: 'public', right: 'publique', explanation: 'Une école publique.' },
          { id: 'p3', left: 'gentil', right: 'gentille', explanation: 'Une camarade gentille.' },
          { id: 'p4', left: 'inquiet', right: 'inquiète', explanation: 'Une amie inquiète.' },
        ],
      },
      {
        id: 'orth-41-ex-3',
        type: 'qcm',
        title: 'Choisir le bon féminin',
        instruction: 'Sélectionne la bonne forme féminine.',
        difficulty: 2,
        questions: [
          { id: 'q1', prompt: '« Une attitude … envers tous les élèves. » (positif)', options: ['positife', 'positive', 'positiv'], correctIndex: 1, explanation: '-if → -ive : positive.' },
          { id: 'q2', prompt: '« Une … discussion a permis de faire la paix. » (long)', options: ['longe', 'longue', 'longgue'], correctIndex: 1, explanation: 'On ajoute un « u » pour garder le son [g] : longue.' },
          { id: 'q3', prompt: '« Une élève … n’ose pas toujours parler. » (discret)', options: ['discrette', 'discrète', 'discrête'], correctIndex: 1, explanation: 'discret → discrète (accent grave, un seul t).' },
        ],
      },
      {
        id: 'orth-41-ex-4',
        type: 'correction',
        title: 'Corriger les féminins fautifs',
        instruction: 'Corrige l’adjectif mal accordé au féminin.',
        difficulty: 2,
        items: [
          { id: 'cr1', sentenceBefore: 'Une remarque ', wrongOrBaseSegment: 'fauce', sentenceAfter: ' peut blesser.', hint: 'Féminin de faux.', acceptedAnswers: ['fausse'], explanation: 'faux → fausse.' },
          { id: 'cr2', sentenceBefore: 'Une amie ', wrongOrBaseSegment: 'protectrice', sentenceAfter: ' veille sur Paul. (Si c’est juste, recopie !)', hint: 'protecteur → protectrice', acceptedAnswers: ['protectrice'], explanation: 'Exact : protectrice !' },
          { id: 'cr3', sentenceBefore: 'Une ', wrongOrBaseSegment: 'ancien', sentenceAfter: ' dispute est oubliée.', hint: '-en → -enne.', acceptedAnswers: ['ancienne'], explanation: 'ancien → ancienne.' },
        ],
      },
      {
        id: 'orth-41-ex-5',
        type: 'classement',
        title: 'Classer les adjectifs selon leur terminaison féminine',
        instruction: 'Range chaque adjectif masculin dans la bonne colonne de féminin.',
        difficulty: 3,
        categories: [
          { id: 'euse', label: 'Féminin en -euse' },
          { id: 'ive', label: 'Féminin en -ive' },
          { id: 'double', label: 'Consonne doublée (-elle/-onne/-ille)' },
        ],
        items: [
          { id: 'c1', text: 'respectueux', categoryId: 'euse', explanation: 'respectueuse.' },
          { id: 'c2', text: 'actif', categoryId: 'ive', explanation: 'active.' },
          { id: 'c3', text: 'gentil', categoryId: 'double', explanation: 'gentille.' },
          { id: 'c4', text: 'chaleureux', categoryId: 'euse', explanation: 'chaleureuse.' },
          { id: 'c5', text: 'compréhensif', categoryId: 'ive', explanation: 'compréhensive.' },
          { id: 'c6', text: 'bon', categoryId: 'double', explanation: 'bonne.' },
        ],
      },
    ],
  },
  {
    id: 'orth-42',
    domainId: 'orthographe',
    numberLabel: '42',
    sectionTitle: 'L’accord de l’adjectif et du participe passé',
    title: 'L’accord en genre et en nombre de l’adjectif épithète',
    shortDescription:
      'Maîtriser le double accord (genre + nombre) des adjectifs épithètes dans des groupes nominaux enrichis.',
    badge: {
      id: 'badge-orth-42',
      title: 'Orfèvre des Épithètes',
      subtitle: 'Double accord de l’épithète maîtrisé',
      icon: 'shield',
    },
    lesson: {
      introSituation: {
        contextLabel: 'Double vigilance · Genre + Nombre',
        text: '« Des paroles douces et rassurantes · De nouvelles idées originales et créatives. »',
        observation:
          'Dans un groupe nominal, TOUS les adjectifs épithètes s’accordent à la fois en genre ET en nombre avec le nom noyau !',
      },
      sections: [
        {
          heading: '1. La règle du double accord',
          explanation:
            'Identifie d’abord le nom noyau, détermine son genre (M/F) et son nombre (S/P), puis accorde chaque adjectif qui l’accompagne (avant ET après le nom) :',
          examples: [
            { sentence: 'des [petites] attentions [quotidiennes]', highlight: 'Féminin pluriel → -es partout' },
            { sentence: 'un frère et une sœur [solidaires]', highlight: 'Masculin + féminin → masculin pluriel' },
          ],
        },
        {
          heading: '2. Attention au complément du nom au milieu !',
          explanation:
            'Dans « les règles de la classe respectées », c’est « les règles » (féminin pluriel) qui sont respectées, pas « la classe » !',
        },
      ],
      visual: {
        type: 'sentence_blocks',
        title: 'Suivre la chaîne d’accord autour du nom noyau',
        rows: [
          {
            label: 'Féminin pluriel',
            tokens: [
              { text: 'Des', role: 'Fém. plur.', color: 'teal' },
              { text: 'nouvelles', role: 'Adj. épithète (-es)', color: 'amber' },
              { text: 'camarades', role: 'Nom noyau', color: 'green' },
              { text: 'chaleureuses', role: 'Adj. épithète (-es)', color: 'amber' },
            ],
          },
          {
            label: 'Masculin pluriel',
            tokens: [
              { text: 'De', role: 'Déterminant', color: 'teal' },
              { text: 'beaux', role: 'Adj. épithète (-x)', color: 'amber' },
              { text: 'gestes', role: 'Nom noyau', color: 'green' },
              { text: 'amicaux', role: 'Adj. épithète (-aux)', color: 'amber' },
            ],
          },
        ],
      },
      callouts: [
        { kind: 'retenir', title: 'À retenir', content: 'Féminin pluriel = toujours « -es » (douces, nouvelles, attentives, généreuses, amicales) !' },
        { kind: 'astuce', title: 'Relis avant et après le nom', content: 'Un nom peut avoir un adjectif AVANT lui et un autre APRÈS lui : accorde bien les deux !' },
      ],
    },
    exercises: [
      {
        id: 'orth-42-ex-1',
        type: 'texte_trous',
        title: 'Accorder en genre et en nombre',
        instruction: 'Accorde chaque adjectif entre parenthèses avec le nom.',
        difficulty: 1,
        mode: 'input',
        items: [
          { id: 't1', before: 'Des paroles ', after: ' (doux) apaisent le cœur.', hint: 'Féminin pluriel', acceptedAnswers: ['douces'], explanation: 'doux → douce → douces.' },
          { id: 't2', before: 'Des élèves (filles) ', after: ' (attentif) aident Noa.', hint: 'Féminin pluriel', acceptedAnswers: ['attentives'], explanation: 'attentif → attentive → attentives.' },
          { id: 't3', before: 'Des histoires ', after: ' (merveilleux) sur l’entraide.', hint: 'Féminin pluriel', acceptedAnswers: ['merveilleuses'], explanation: 'merveilleux → merveilleuse → merveilleuses.' },
          { id: 't4', before: 'De ', after: ' (beau) amitiés durables.', hint: 'Féminin pluriel', acceptedAnswers: ['belles'], explanation: 'beau → belle → belles.' },
        ],
      },
      {
        id: 'orth-42-ex-2',
        type: 'correction',
        title: 'Corriger les adjectifs dans les GN enrichis',
        instruction: 'Corrige l’adjectif mal accordé.',
        difficulty: 2,
        items: [
          { id: 'cr1', sentenceBefore: 'Des discussions ', wrongOrBaseSegment: 'francs', sentenceAfter: ' et respectueuses.', hint: '« discussions » est féminin pluriel.', acceptedAnswers: ['franches'], explanation: 'franc → franche → franches.' },
          { id: 'cr2', sentenceBefore: 'De ', wrongOrBaseSegment: 'nouveau', sentenceAfter: ' règles claires pour la cour.', hint: '« règles » est féminin pluriel.', acceptedAnswers: ['nouvelles'], explanation: 'De nouvelles règles.' },
          { id: 'cr3', sentenceBefore: 'Des actions ', wrongOrBaseSegment: 'collectifs', sentenceAfter: ' contre le harcèlement.', hint: '« actions » est féminin pluriel.', acceptedAnswers: ['collectives'], explanation: 'collectif → collective → collectives.' },
        ],
      },
      {
        id: 'orth-42-ex-3',
        type: 'qcm',
        title: 'Accorder avec deux noms',
        instruction: 'Choisis le bon accord lorsque l’adjectif qualifie deux noms.',
        difficulty: 2,
        questions: [
          { id: 'q1', prompt: '« Une écoute et une bienveillance … » (précieux)', options: ['précieux', 'précieuse', 'précieuses'], correctIndex: 2, explanation: 'Deux noms féminins → féminin pluriel : précieuses.' },
          { id: 'q2', prompt: '« Un garçon et une fille … » (courageux)', options: ['courageuse', 'courageuses', 'courageux'], correctIndex: 2, explanation: 'Masculin + féminin → masculin pluriel : courageux.' },
          { id: 'q3', prompt: '« Des affiches de la classe … dans le hall. » (exposé)', options: ['exposée', 'exposées', 'exposés'], correctIndex: 1, explanation: 'Ce sont « Des affiches » (féminin pluriel) → exposées.' },
        ],
      },
      {
        id: 'orth-42-ex-4',
        type: 'association',
        title: 'Associer GN et adjectif bien accordé',
        instruction: 'Relie chaque groupe nominal à son adjectif.',
        difficulty: 1,
        leftHeader: 'Groupe nominal',
        rightHeader: 'Adjectif épithète',
        pairs: [
          { id: 'p1', left: 'des gestes', right: 'amicaux', explanation: 'Masculin pluriel.' },
          { id: 'p2', left: 'des paroles', right: 'amicales', explanation: 'Féminin pluriel.' },
          { id: 'p3', left: 'des voix', right: 'apaisantes', explanation: 'Féminin pluriel.' },
          { id: 'p4', left: 'des sourires', right: 'chaleureux', explanation: 'Masculin pluriel.' },
        ],
      },
      {
        id: 'orth-42-ex-5',
        type: 'vrai_faux',
        title: 'Vrai ou faux : double accord',
        instruction: 'Indique si chaque groupe nominal est sans faute.',
        difficulty: 3,
        items: [
          { id: 'vf1', statement: '« De longues conversations amicales » est parfaitement accordé.', isTrue: true, explanation: 'Vrai ! Féminin pluriel partout.' },
          { id: 'vf2', statement: '« Des élèves très inquietes » est correctement orthographié.', isTrue: false, explanation: 'Faux ! Il manque l’accent grave : « inquiètes ».' },
          { id: 'vf3', statement: '« Des mots doux et sincères » est correctement accordé.', isTrue: true, explanation: 'Vrai ! Masculin pluriel.' },
        ],
      },
    ],
  },
  {
    id: 'orth-43',
    domainId: 'orthographe',
    numberLabel: '43',
    sectionTitle: 'L’accord de l’adjectif et du participe passé',
    title: 'L’accord du participe passé',
    shortDescription:
      'Savoir accorder le participe passé employé seul (comme un adjectif), avec l’auxiliaire être (accord avec le sujet) et avec l’auxiliaire avoir (règle CM2).',
    badge: {
      id: 'badge-orth-43',
      title: 'Maître du Participe Passé',
      subtitle: 'Accords du participe passé maîtrisés',
      icon: 'star',
    },
    lesson: {
      introSituation: {
        contextLabel: 'Les 3 emplois du participe passé',
        text: '« Rassurée, Maya est revenue jouer. Les élèves ont applaudi son retour ! »',
        observation:
          '« Rassurée » (seul) s’accorde avec Maya ; « revenue » (avec être) s’accorde avec Maya ; « applaudi » (avec avoir) ne s’accorde pas avec le sujet !',
      },
      sections: [
        {
          heading: '1. Participe passé employé SANS auxiliaire',
          explanation:
            'Il fonctionne exactement comme un adjectif qualificatif : il s’accorde en genre et en nombre avec le nom qu’il qualifie (« des élèves rassurés », « une dispute oubliée »).',
        },
        {
          heading: '2. Participe passé avec ÊTRE vs avec AVOIR',
          explanation: 'Regarde toujours quel auxiliaire précède le participe passé :',
          bullets: [
            'Avec ÊTRE (passé composé, plus-que-parfait, voix passive) → il s’accorde TOUJOURS avec le SUJET (« Elles sont arrivées », « Les règles sont respectées »).',
            'Avec AVOIR → il ne s’accorde JAMAIS avec le sujet (« Elles ont aidé », « Les filles ont compris »).',
          ],
        },
      ],
      visual: {
        type: 'comparison',
        title: 'Les 3 règles d’accord du participe passé',
        columns: [
          { heading: 'Sans auxiliaire', subtitle: 'Accord avec le nom', examples: ['une élève rassurée', 'des mots choisis'], accent: 'green' },
          { heading: 'Avec ÊTRE', subtitle: 'Accord avec le SUJET', examples: ['Elle est venue.', 'Les affiches sont collées.'], accent: 'amber' },
          { heading: 'Avec AVOIR', subtitle: 'Pas d’accord avec le sujet', examples: ['Elles ont parlé.', 'Nous avons réussi.'], accent: 'teal' },
        ],
      },
      callouts: [
        { kind: 'retenir', title: 'À retenir', content: 'Pour savoir si un participe passé s’accorde, pose une seule question : « Est-il seul, avec être ou avec avoir ? »' },
        { kind: 'astuce', title: 'Test du féminin pour la lettre muette', content: '« une règle comprise » (-se) → masculin « compris » (-s). « une affiche faite » (-te) → masculin « fait » (-t).' },
      ],
    },
    exercises: [
      {
        id: 'orth-43-ex-1',
        type: 'texte_trous',
        title: 'Choisir le bon accord du participe passé',
        instruction: 'Observe la présence d’un auxiliaire (ou son absence) pour choisir la bonne forme.',
        difficulty: 1,
        mode: 'choices',
        items: [
          { id: 't1', before: 'Les affiches contre le harcèlement sont ', after: ' dans le hall.', choices: ['accroché', 'accrochés', 'accrochées'], acceptedAnswers: ['accrochées'], explanation: 'Auxiliaire « sont » (être) + sujet féminin pluriel → accrochées.' },
          { id: 't2', before: 'Les déléguées ont ', after: ' les idées de la classe.', choices: ['noté', 'notée', 'notées'], acceptedAnswers: ['noté'], explanation: 'Auxiliaire « ont » (avoir) → pas d’accord avec le sujet : noté.' },
          { id: 't3', before: 'Une parole ', after: ' avec calme résout bien des soucis.', choices: ['dit', 'dite', 'dites'], acceptedAnswers: ['dite'], explanation: 'Sans auxiliaire, s’accorde avec « parole » (féminin singulier) → dite.' },
          { id: 't4', before: 'Samia et Clara sont ', after: ' soutenir Noa.', choices: ['venu', 'venus', 'venues'], acceptedAnswers: ['venues'], explanation: 'Auxiliaire être + sujet féminin pluriel → venues.' },
        ],
      },
      {
        id: 'orth-43-ex-2',
        type: 'classement',
        title: 'Faut-il accorder avec le sujet / nom ?',
        instruction: 'Classe chaque phrase selon que le participe passé s’accorde ou reste invariable.',
        difficulty: 1,
        categories: [
          { id: 'acc', label: 'S’accorde (seul ou avec être)' },
          { id: 'inv', label: 'Ne s’accorde pas avec le sujet (avec avoir)' },
        ],
        items: [
          { id: 'c1', text: 'Les filles ont (applaudir).', categoryId: 'inv', explanation: 'Auxiliaire avoir → applaudi.' },
          { id: 'c2', text: 'Les filles sont (arriver).', categoryId: 'acc', explanation: 'Auxiliaire être → arrivées.' },
          { id: 'c3', text: 'Des règles (comprendre) par tous.', categoryId: 'acc', explanation: 'Employé seul → comprises.' },
          { id: 'c4', text: 'Elles avaient (préparer) un jeu.', categoryId: 'inv', explanation: 'Auxiliaire avoir → préparé.' },
          { id: 'c5', text: 'La classe est (unir).', categoryId: 'acc', explanation: 'Auxiliaire être → unie.' },
          { id: 'c6', text: 'Nous avons (défendre) Paul.', categoryId: 'inv', explanation: 'Auxiliaire avoir → défendu.' },
        ],
      },
      {
        id: 'orth-43-ex-3',
        type: 'texte_trous',
        title: 'Accorder les participes passés',
        instruction: 'Écris correctement le participe passé du verbe entre parenthèses.',
        difficulty: 2,
        mode: 'input',
        items: [
          { id: 't1', before: 'Les disputes sont ', after: ' (oublier) grâce au dialogue.', hint: 'Avec être + fém. plur.', acceptedAnswers: ['oubliées'], explanation: 'Sujet féminin pluriel avec être → oubliées.' },
          { id: 't2', before: 'Elles ont ', after: ' (choisir) la tolérance.', hint: 'Avec avoir', acceptedAnswers: ['choisi'], explanation: 'Auxiliaire avoir → choisi (invariable).' },
          { id: 't3', before: 'Des camarades ', after: ' (rassurer) sourient de nouveau.', hint: 'Employé seul (masc. plur.)', acceptedAnswers: ['rassurés'], explanation: 'Employé seul → rassurés.' },
        ],
      },
      {
        id: 'orth-43-ex-4',
        type: 'correction',
        title: 'Corriger les fautes de participe passé',
        instruction: 'Corrige le participe passé mal accordé.',
        difficulty: 2,
        items: [
          { id: 'cr1', sentenceBefore: 'Mes sœurs ont ', wrongOrBaseSegment: 'aidées', sentenceAfter: ' le nouvel élève.', hint: 'Auxiliaire avoir : pas d’accord avec le sujet.', acceptedAnswers: ['aidé'], explanation: 'Mes sœurs ont aidé.' },
          { id: 'cr2', sentenceBefore: 'La charte de la classe est ', wrongOrBaseSegment: 'signé', sentenceAfter: ' par tous.', hint: 'Auxiliaire être + sujet féminin « La charte ».', acceptedAnswers: ['signée'], explanation: 'La charte est signée.' },
          { id: 'cr3', sentenceBefore: 'Les élèves sont ', wrongOrBaseSegment: 'parti', sentenceAfter: ' en sortie scolaire.', hint: 'Auxiliaire être + sujet pluriel.', acceptedAnswers: ['partis'], explanation: 'Les élèves sont partis.' },
        ],
      },
      {
        id: 'orth-43-ex-5',
        type: 'vrai_faux',
        title: 'Vrai ou faux sur le participe passé',
        instruction: 'Vérifie tes réflexes.',
        difficulty: 3,
        items: [
          { id: 'vf1', statement: '« Une décision prise ensemble » : « prise » s’accorde avec « décision ».', isTrue: true, explanation: 'Vrai ! Employé sans auxiliaire, il s’accorde comme un adjectif.' },
          { id: 'vf2', statement: '« Elles ont comprises la consigne. » est juste.', isTrue: false, explanation: 'Faux ! Avec « avoir », pas d’accord avec le sujet → « Elles ont compris ».' },
          { id: 'vf3', statement: '« Les portes de l’école sont ouvertes à tous. » est juste.', isTrue: true, explanation: 'Vrai ! Auxiliaire être + sujet féminin pluriel → ouvertes.' },
        ],
      },
    ],
  },
  {
    id: 'orth-44',
    domainId: 'orthographe',
    numberLabel: '44',
    sectionTitle: 'L’accord de l’adjectif et du participe passé',
    title: 'L’accord de l’adjectif attribut du sujet',
    shortDescription:
      'Repérer le sujet malgré le verbe d’état (être, sembler, paraître, devenir, rester…) et accorder l’adjectif attribut en genre et en nombre.',
    badge: {
      id: 'badge-orth-44',
      title: 'Expert de l’Attribut',
      subtitle: 'Accord de l’attribut maîtrisé',
      icon: 'compass',
    },
    lesson: {
      introSituation: {
        contextLabel: 'Relier l’adjectif au sujet',
        text: '« Inès semble confiante. Les élèves de CM2 restent solidaires. La cour devient silencieuse. »',
        observation:
          'Même s’il est séparé du sujet par un verbe d’état, l’adjectif attribut s’accorde TOUJOURS en genre et en nombre avec le SUJET !',
      },
      sections: [
        {
          heading: '1. Repérer le verbe d’état et le sujet',
          explanation:
            'Après être, paraître, sembler, devenir, rester, demeurer, avoir l’air, cherche toujours « Qui est-ce qui + verbe d’état ? » pour connaître le genre et le nombre du sujet.',
          examples: [
            { sentence: 'Les paroles de Paul paraissent sincères.', highlight: 'Les paroles (fém. plur.) → sincères' },
            { sentence: 'Nora et Tom sont devenus inséparables.', highlight: 'Nora et Tom (masc. plur.) → inséparables' },
          ],
        },
        {
          heading: '2. Pièges fréquents',
          explanation:
            'Attention quand le sujet contient un complément du nom : « Les élèves de la classe sont attentifs » (accord avec « Les élèves », pas « la classe » !) et avec « Vous » de politesse ou de pluriel (« Vous êtes prêts ! »).',
        },
      ],
      visual: {
        type: 'sentence_blocks',
        title: 'La passerelle d’accord par-dessus le verbe d’état',
        rows: [
          {
            label: 'Féminin singulier',
            tokens: [
              { text: 'Cette élève', role: 'Sujet (fém. sing.)', color: 'green' },
              { text: 'paraît', role: 'Verbe d’état', color: 'slate' },
              { text: 'rassurée et heureuse.', role: 'Attributs (-e / -euse)', color: 'amber' },
            ],
          },
          {
            label: 'Féminin pluriel',
            tokens: [
              { text: 'Nos règles', role: 'Sujet (fém. plur.)', color: 'green' },
              { text: 'demeurent', role: 'Verbe d’état', color: 'slate' },
              { text: 'claires et justes.', role: 'Attributs (-es)', color: 'amber' },
            ],
          },
        ],
      },
      callouts: [
        { kind: 'retenir', title: 'À retenir', content: 'Sujet féminin + sujet masculin → l’adjectif attribut s’accorde au masculin pluriel : « Maya et Léo sont attentifs. »' },
        { kind: 'astuce', title: 'Cherche le nom noyau du sujet', content: 'Dans « L’ambiance de nos récréations est joyeuse », c’est « L’ambiance » (féminin singulier) qui est joyeuse !' },
      ],
    },
    exercises: [
      {
        id: 'orth-44-ex-1',
        type: 'texte_trous',
        title: 'Accorder l’adjectif attribut du sujet',
        instruction: 'Accorde chaque adjectif entre parenthèses avec le sujet.',
        difficulty: 1,
        mode: 'input',
        items: [
          { id: 't1', before: 'Samia semble ', after: ' (soulagé) après la médiation.', hint: 'Féminin singulier', acceptedAnswers: ['soulagée'], explanation: 'Samia (fém. sing.) → soulagée.' },
          { id: 't2', before: 'Ces élèves deviennent ', after: ' (courageux) ensemble.', hint: 'Masculin pluriel', acceptedAnswers: ['courageux'], explanation: 'Masculin pluriel → courageux.' },
          { id: 't3', before: 'Les nouvelles règles sont ', after: ' (respectueux) de chacun.', hint: 'Féminin pluriel', acceptedAnswers: ['respectueuses'], explanation: 'Les nouvelles règles (fém. plur.) → respectueuses.' },
          { id: 't4', before: 'La cour reste ', after: ' (accueillant) pour tous.', hint: 'Féminin singulier', acceptedAnswers: ['accueillante'], explanation: 'La cour (fém. sing.) → accueillante.' },
        ],
      },
      {
        id: 'orth-44-ex-2',
        type: 'qcm',
        title: 'Déjouer les sujets pièges',
        instruction: 'Repère bien le nom noyau du sujet avant d’accorder l’attribut.',
        difficulty: 2,
        questions: [
          { id: 'q1', prompt: '« La porte des vestiaires reste … » (ouvert)', options: ['ouvert', 'ouverte', 'ouvertes'], correctIndex: 1, explanation: 'C’est « La porte » (fém. sing.) qui reste ouverte !' },
          { id: 'q2', prompt: '« Les paroles de ce témoin paraissent … » (franc)', options: ['francs', 'franche', 'franches'], correctIndex: 2, explanation: 'Ce sont « Les paroles » (fém. plur.) → franches.' },
          { id: 'q3', prompt: '« Léo et sa sœur ont l’air … » (heureux)', options: ['heureux', 'heureuse', 'heureuses'], correctIndex: 0, explanation: 'Masculin + féminin → masculin pluriel : heureux.' },
        ],
      },
      {
        id: 'orth-44-ex-3',
        type: 'correction',
        title: 'Corriger les accords d’attribut',
        instruction: 'Corrige l’adjectif attribut mal accordé.',
        difficulty: 2,
        items: [
          { id: 'cr1', sentenceBefore: 'Mes voisines sont ', wrongOrBaseSegment: 'gentils', sentenceAfter: ' avec le nouveau.', hint: '« Mes voisines » = féminin pluriel.', acceptedAnswers: ['gentilles'], explanation: 'Mes voisines sont gentilles.' },
          { id: 'cr2', sentenceBefore: 'Ces remarques sont ', wrongOrBaseSegment: 'faux', sentenceAfter: ' et blessantes.', hint: '« Ces remarques » = féminin pluriel.', acceptedAnswers: ['fausses'], explanation: 'faux → fausses.' },
          { id: 'cr3', sentenceBefore: 'L’équipe des garçons paraît ', wrongOrBaseSegment: 'prêts', sentenceAfter: ' pour le jeu.', hint: 'Nom noyau = « L’équipe » (fém. sing.).', acceptedAnswers: ['prête'], explanation: 'L’équipe paraît prête.' },
        ],
      },
      {
        id: 'orth-44-ex-4',
        type: 'association',
        title: 'Associer sujet et attribut accordé',
        instruction: 'Relie chaque sujet à la suite de phrase qui s’accorde avec lui.',
        difficulty: 1,
        leftHeader: 'Sujet',
        rightHeader: 'Verbe d’état + attribut',
        pairs: [
          { id: 'p1', left: 'Cette amie', right: 'demeure fidèle et discrète.', explanation: 'Féminin singulier.' },
          { id: 'p2', left: 'Nos camarades (filles)', right: 'deviennent très actives.', explanation: 'Féminin pluriel.' },
          { id: 'p3', left: 'Ce conseil', right: 'est vraiment précieux.', explanation: 'Masculin singulier.' },
          { id: 'p4', left: 'Tous les enfants', right: 'sont égaux en droits.', explanation: 'Masculin pluriel (égal → égaux).' },
        ],
      },
      {
        id: 'orth-44-ex-5',
        type: 'vrai_faux',
        title: 'Vrai ou faux sur l’attribut du sujet',
        instruction: 'Vérifie tes réflexes d’accord.',
        difficulty: 3,
        items: [
          { id: 'vf1', statement: '« Elles semblent prêtes à aider. » est correctement accordée.', isTrue: true, explanation: 'Vrai ! Sujet féminin pluriel → prêtes.' },
          { id: 'vf2', statement: 'Dans « Les mots de l’affiche sont clairs », « clairs » s’accorde avec « affiche ».', isTrue: false, explanation: 'Faux ! Il s’accorde avec « Les mots » (masculin pluriel).' },
          { id: 'vf3', statement: '« Les enfants sont restés calmes. » est correctement accordée.', isTrue: true, explanation: 'Vrai ! « restés » et « calmes » s’accordent avec « Les enfants ».' },
        ],
      },
    ],
  },
  {
    id: 'orth-45',
    domainId: 'orthographe',
    numberLabel: '45',
    sectionTitle: 'L’accord de l’adjectif et du participe passé',
    title: 'Participe passé en -é ou infinitif en -er',
    shortDescription:
      'Savoir choisir sans jamais hésiter entre -er et -é/-ée/-és/-ées grâce au remplacement par un verbe du 3e groupe (vendre / vendu).',
    badge: {
      id: 'badge-orth-45',
      title: 'Pro du -é / -er',
      subtitle: 'Distinction -é / -er maîtrisée',
      icon: 'spark',
    },
    lesson: {
      introSituation: {
        contextLabel: 'Le test magique · Vendre ou Vendu ?',
        text: '« Il veut aider son camarade. Il a aidé son camarade. »',
        observation:
          'À l’oral, « aider » et « aidé » se prononcent pareil [e] ! Remplace le verbe par « vendre » ou « vendu » : on entend tout de suite la différence !',
      },
      sections: [
        {
          heading: '1. L’astuce infaillible du remplacement (vendre / vendu)',
          explanation: 'Teste le verbe dans ta tête avec « vendre / mordre / prendre » :',
          bullets: [
            'Si tu peux dire « vendre / mordre / prendre » → c’est l’INFINITIF en -er (« Il veut vendre » → Il veut aider).',
            'Si tu peux dire « vendu / mordu / pris » → c’est le PARTICIPE PASSÉ en -é, -ée, -és, -ées (« Il a vendu » → Il a aidé).',
          ],
        },
        {
          heading: '2. Les indices qui annoncent à coup sûr l’infinitif (-er)',
          explanation: 'On écrit TOUJOURS l’infinitif en -er :',
          bullets: [
            'Après une préposition (à, de, pour, sans, avant de…) : « pour écouter », « sans blesser ».',
            'Après un premier verbe conjugué (autre qu’être/avoir) : « Elle sait partager », « Nous devons parler ».',
          ],
        },
      ],
      visual: {
        type: 'steps',
        title: 'La méthode en 2 secondes : -er ou -é ?',
        steps: [
          { stepNumber: '1', heading: 'Remplace par « vendre » ou « vendu »', detail: 'Choisis celui qui sonne juste dans la phrase.', example: 'Pour (vendre) → pour aider (-er). Il a (vendu) → il a aidé (-é).' },
          { stepNumber: '2', heading: 'Si c’est « vendu », vérifie l’accord !', detail: 'Seul ou avec « être », accorde en -é, -ée, -és, -ées.', example: 'Elle est (vendue) → elle est arrivée (-ée).' },
        ],
      },
      callouts: [
        { kind: 'retenir', title: 'À retenir', content: 'Après « pour, sans, à, de » ou un verbe comme « vouloir, pouvoir, devoir, aller » → TOUJOURS infinitif en -er !' },
        { kind: 'attention', title: 'Attention aussi à l’imparfait (-ais/-ait/-aient)', content: 'Si tu peux remplacer par « vendait / vendaient », c’est l’imparfait, ni -er ni -é !' },
      ],
    },
    exercises: [
      {
        id: 'orth-45-ex-1',
        type: 'texte_trous',
        title: 'Choisir entre -er et -é/-ée/-és/-ées',
        instruction: 'Fais le test « vendre / vendu » pour choisir la bonne forme.',
        difficulty: 1,
        mode: 'choices',
        items: [
          { id: 't1', before: 'Léo est venu ', after: ' son camarade.', choices: ['aider', 'aidé', 'aidés'], acceptedAnswers: ['aider'], explanation: 'Léo est venu VENDRE → infinitif : aider.' },
          { id: 't2', before: 'Nous avons ', after: ' une charte du respect.', choices: ['créer', 'créé', 'créée'], acceptedAnswers: ['créé'], explanation: 'Nous avons VENDU → participe passé : créé.' },
          { id: 't3', before: 'Il faut ', after: ' sans se moquer.', choices: ['écouter', 'écouté', 'écoutés'], acceptedAnswers: ['écouter'], explanation: 'Il faut VENDRE → infinitif : écouter.' },
          { id: 't4', before: 'La dispute est vite ', after: '.', choices: ['régler', 'réglé', 'réglée'], acceptedAnswers: ['réglée'], explanation: 'La dispute est VENDUE (être + fém. sing.) → réglée.' },
        ],
      },
      {
        id: 'orth-45-ex-2',
        type: 'classement',
        title: 'Vendre (-er) ou Vendu (-é) ?',
        instruction: 'Classe chaque phrase selon que le verbe entre parenthèses s’écrit en -er ou en -é.',
        difficulty: 1,
        categories: [
          { id: 'er', label: 'Infinitif en -er (vendre)' },
          { id: 'e', label: 'Participe passé en -é (vendu)' },
        ],
        items: [
          { id: 'c1', text: 'Pour (rassurer) son ami.', categoryId: 'er', explanation: 'Après « pour » → infinitif (-er).' },
          { id: 'c2', text: 'Elle a (partager) son livre.', categoryId: 'e', explanation: 'Elle a vendu → partagé.' },
          { id: 'c3', text: 'Ils vont (discuter) calmement.', categoryId: 'er', explanation: 'Ils vont vendre → discuter.' },
          { id: 'c4', text: 'Des élèves (rassurer) sourient.', categoryId: 'e', explanation: 'Des élèves vendus → rassurés.' },
          { id: 'c5', text: 'Sans (blesser) personne.', categoryId: 'er', explanation: 'Après « sans » → infinitif (-er).' },
          { id: 'c6', text: 'Tu as (oser) parler.', categoryId: 'e', explanation: 'Tu as vendu → osé.' },
        ],
      },
      {
        id: 'orth-45-ex-3',
        type: 'texte_trous',
        title: 'Écrire la bonne terminaison (-er, -é, -ée, -és, -ées)',
        instruction: 'Complète chaque phrase en écrivant le verbe correctement.',
        difficulty: 2,
        mode: 'input',
        items: [
          { id: 't1', before: 'Tu peux ', after: ' (parler) au 3018 gratuitement.', hint: 'Tu peux vendre → -er', acceptedAnswers: ['parler'], explanation: 'Infinitif : parler.' },
          { id: 't2', before: 'Inès est ', after: ' (arriver) la première pour l’accueillir.', hint: 'Elle est vendue → fém. sing.', acceptedAnswers: ['arrivée'], explanation: 'Participe passé avec être (fém. sing.) : arrivée.' },
          { id: 't3', before: 'Les affiches ', after: ' (coller) dans la cour sont très belles.', hint: 'Les affiches vendues → fém. plur.', acceptedAnswers: ['collées'], explanation: 'Participe passé seul (fém. plur.) : collées.' },
        ],
      },
      {
        id: 'orth-45-ex-4',
        type: 'correction',
        title: 'Corriger les confusions -é / -er',
        instruction: 'Corrige le verbe fautif dans chaque phrase.',
        difficulty: 2,
        items: [
          { id: 'cr1', sentenceBefore: 'Il a voulu ', wrongOrBaseSegment: 'aidé', sentenceAfter: ' son voisin.', hint: 'Il a voulu VENDRE.', acceptedAnswers: ['aider'], explanation: 'Après « voulu », on met l’infinitif : aider.' },
          { id: 'cr2', sentenceBefore: 'Les élèves ont ', wrongOrBaseSegment: 'organiser', sentenceAfter: ' un jeu coopératif.', hint: 'Les élèves ont VENDU.', acceptedAnswers: ['organisé'], explanation: 'Passé composé avec avoir : organisé.' },
          { id: 'cr3', sentenceBefore: 'Maya a réussi à ', wrongOrBaseSegment: 'calmé', sentenceAfter: ' la dispute.', hint: 'Après la préposition « à » → infinitif !', acceptedAnswers: ['calmer'], explanation: 'Après « à », toujours infinitif : calmer.' },
        ],
      },
      {
        id: 'orth-45-ex-5',
        type: 'qcm',
        title: 'Défi : deux verbes dans la même phrase !',
        instruction: 'Choisis le duo de formes verbales sans faute.',
        difficulty: 3,
        questions: [
          { id: 'q1', prompt: '« Elle a … d’… le nouvel élève. » (décider / inviter)', options: ['décider / invité', 'décidé / inviter', 'décidé / invité'], correctIndex: 1, explanation: 'Elle a VENDU (décidé) de VENDRE (inviter).' },
          { id: 'q2', prompt: '« Ils sont … pour … la charte. » (rester / terminer)', options: ['restés / terminer', 'rester / terminé', 'restés / terminé'], correctIndex: 0, explanation: 'Ils sont VENDUS (restés) pour VENDRE (terminer).' },
          { id: 'q3', prompt: '« Sans …, Paul est … voir la maîtresse. » (hésiter / aller)', options: ['hésité / allé', 'hésiter / allé', 'hésiter / aller'], correctIndex: 1, explanation: 'Sans VENDRE (hésiter), Paul est VENDU (allé).' },
        ],
      },
    ],
  },
];
