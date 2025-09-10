import { GFLevels, GFReqResMap, IResponses, Requests } from '@/src/ts/types/GoFish';
import { qPost, sPost, exPost, deQPost, deSPost } from '../sentenceEnders';

/**
 * German Go Fish Requests - Progressive complexity from basic to advanced
 * Follows German grammar rules: cases, formality levels, modal verbs, conditional statements, hypothetical questions, direct appeals, hedging, indirect expressions of need, suggestions, pseudo-questions, assertions, declarations of intent, very polite and formal requests, strategic and game-oriented requests, expressions of urgency, complex conditional statements, hypothetical questions, direct appeals, speculative requests, exchange proposals
 */
export const germanReq: Requests = {
  // VOCABULARY INTRODUCTION LEVEL (1)
  '1': { pre: { N: '' }, post: qPost },

  // BASIC DIRECT REQUESTS (2-10)
  '2': { pre: { N: 'Ich will' }, post: sPost },
  '3': { pre: { N: 'Hast du' }, post: qPost },
  '4': { pre: { N: 'Ich möchte' }, post: sPost },
  '5': { pre: { N: 'Gibst du mir' }, post: qPost },
  '6': { pre: { N: 'Gib mir' }, post: exPost },
  '7': { pre: { N: 'Ich brauche' }, post: sPost },
  '8': { pre: { N: 'Ich bräuchte' }, post: sPost },
  '9': { pre: { N: 'Ich hätte gerne' }, post: sPost },
  '10': { pre: { N: 'Ich benötige' }, post: deSPost },

  // POLITE MODAL VERB CONSTRUCTIONS (11-25)
  '11': { pre: { N: 'Kann ich' }, post: { N: [' haben?'] } },
  '12': { pre: { N: 'Könnte ich' }, post: { N: [' haben?'] } },
  '13': { pre: { N: 'Kann ich' }, post: { N: [' bekommen?'] } },
  '14': { pre: { N: 'Kann ich' }, post: { N: [' bekommen falls du eine hast?'] } },
  '15': { pre: { N: 'Kannst du mir' }, post: { N: [' geben?'] } },
  '16': { pre: { N: 'Könntest du mir' }, post: { N: [' geben?'] } },
  '17': { pre: { N: 'Würdest du mir' }, post: { N: [' geben?'] } },
  '18': { pre: { N: 'Darf ich haben' }, post: deQPost },
  '19': { pre: { N: 'Dürfte ich haben' }, post: deQPost },
  '20': { pre: { N: 'Könnte ich bekommen' }, post: deQPost },
  '21': { pre: { N: 'Können Sie mir geben' }, post: deQPost },
  '22': { pre: { N: 'Könnten Sie mir geben' }, post: deQPost },
  '23': { pre: { N: 'Magst du mir geben' }, post: deQPost },
  '24': { pre: { N: 'Mögen Sie mir geben' }, post: deQPost },
  '25': { pre: { N: 'Wäre es möglich, dass ich bekomme' }, post: deQPost },

  // CONDITIONAL REQUESTS WITH CONTEXT (26-40)
  '26': { pre: { N: 'Gibst du mir' }, post: { N: [' falls du eine hast?'] } },
  '27': { pre: { N: 'Lässt du mich bitte' }, post: { N: [' haben?'] } },
  '28': { pre: { N: 'Lass mich' }, post: { N: [' haben!'] } },
  '29': { pre: { N: 'Lass mich bitte' }, post: { N: [' haben!'] } },
  '30': { pre: { N: 'Ich brauche noch' }, post: { N: [', hast du eine?'] } },
  '31': { pre: { N: 'Ich bräuchte noch' }, post: { N: [', hast du eine?'] } },
  '32': { pre: { N: 'Ich könnte noch' }, post: { N: [' gebrauchen.'] } },
  '33': { pre: { N: '' }, post: { N: [' könnte ich gut gebrauchen.'] } },
  '34': { pre: { N: 'Für ein Paar würde ich noch' }, post: { N: [' brauchen.'] } },
  '35': { pre: { N: 'Hast du mir vielleicht' }, post: qPost },
  '36': { pre: { N: 'Hast du vielleicht' }, post: deQPost },
  '37': { pre: { N: 'Haben Sie vielleicht' }, post: deQPost },
  '38': { pre: { N: 'Hast du zufällig' }, post: deQPost },
  '39': { pre: { N: 'Haben Sie zufällig' }, post: deQPost },
  '40': { pre: { N: 'Ich weiß, du hast' }, post: { N: [', gib sie mir!'] } },

  // SUBJUNCTIVE II AND FORMAL CONSTRUCTIONS (41-55)
  '41': { pre: { N: 'Hätten Sie' }, post: deQPost },
  '42': { pre: { N: 'Hättest du' }, post: deQPost },
  '43': { pre: { N: 'Hätten Sie vielleicht' }, post: deQPost },
  '44': { pre: { N: 'Hättest du vielleicht' }, post: deQPost },
  '45': { pre: { N: 'Hätten Sie zufällig' }, post: deQPost },
  '46': { pre: { N: 'Hättest du zufällig' }, post: deQPost },
  '47': { pre: { N: 'Wäre es möglich, dass Sie haben' }, post: deQPost },
  '48': { pre: { N: 'Wäre es möglich, dass du hast' }, post: deQPost },
  '49': { pre: { N: 'Könnten Sie eventuell haben' }, post: deQPost },
  '50': { pre: { N: 'Könntest du eventuell haben' }, post: deQPost },
  '51': { pre: { N: 'Ich wäre Ihnen dankbar, wenn Sie hätten' }, post: deSPost },
  '52': { pre: { N: 'Ich wäre dir dankbar, wenn du hättest' }, post: deSPost },
  '53': { pre: { N: 'Falls Sie haben sollten' }, post: { N: [', könnte ich es bekommen?'] } },
  '54': { pre: { N: 'Falls du haben solltest' }, post: { N: [', könnte ich es bekommen?'] } },
  '55': { pre: { N: 'Sollten Sie haben' }, post: { N: [', wäre das großartig.'] } },

  // COMPLEX HYPOTHETICAL CONSTRUCTIONS (56-70)
  '56': { pre: { N: 'Wenn Sie hätten' }, post: { N: [', würde ich mich freuen.'] } },
  '57': { pre: { N: 'Wenn du hättest' }, post: { N: [', würde ich mich freuen.'] } },
  '58': { pre: { N: 'Für den Fall, dass Sie haben' }, post: { N: [', könnte ich es haben?'] } },
  '59': { pre: { N: 'Für den Fall, dass du hast' }, post: { N: [', könnte ich es haben?'] } },
  '60': { pre: { N: 'Angenommen, Sie haben' }, post: { N: [', dürfte ich es bekommen?'] } },
  '61': { pre: { N: 'Angenommen, du hast' }, post: { N: [', dürfte ich es bekommen?'] } },
  '62': { pre: { N: 'Es wäre schön, wenn Sie hätten' }, post: deSPost },
  '63': { pre: { N: 'Es wäre schön, wenn du hättest' }, post: deSPost },
  '64': { pre: { N: 'Ich hoffe, Sie haben' }, post: deSPost },
  '65': { pre: { N: 'Ich hoffe, du hast' }, post: deSPost },
  '66': { pre: { N: 'Ich vermute, Sie haben' }, post: deSPost },
  '67': { pre: { N: 'Ich vermute, du hast' }, post: deSPost },
  '68': { pre: { N: 'Bestimmt haben Sie' }, post: deSPost },
  '69': { pre: { N: 'Bestimmt hast du' }, post: deSPost },
  '70': { pre: { N: 'Wahrscheinlich haben Sie' }, post: deSPost },

  // FORMAL AND ELABORATE REQUESTS (71-85)
  '71': { pre: { N: 'Dürfte ich Sie bitten um' }, post: deQPost },
  '72': { pre: { N: 'Dürfte ich dich bitten um' }, post: deQPost },
  '73': { pre: { N: 'Wäre es Ihnen möglich, mir zu geben' }, post: deQPost },
  '74': { pre: { N: 'Wäre es dir möglich, mir zu geben' }, post: deQPost },
  '75': { pre: { N: 'Könnten Sie so freundlich sein und mir geben' }, post: deQPost },
  '76': { pre: { N: 'Könntest du so freundlich sein und mir geben' }, post: deQPost },
  '77': { pre: { N: 'Es würde mich sehr freuen, wenn Sie hätten' }, post: deSPost },
  '78': { pre: { N: 'Es würde mich sehr freuen, wenn du hättest' }, post: deSPost },
  '79': { pre: { N: 'Ich wäre Ihnen sehr verbunden, wenn Sie mir geben könnten' }, post: deSPost },
  '80': { pre: { N: 'Ich wäre dir sehr verbunden, wenn du mir geben könntest' }, post: deSPost },
  '81': { pre: { N: 'Würde es Ihnen etwas ausmachen, mir zu geben' }, post: deQPost },
  '82': { pre: { N: 'Würde es dir etwas ausmachen, mir zu geben' }, post: deQPost },
  '83': { pre: { N: 'Ich hoffe, es ist nicht zu viel verlangt, aber hätten Sie' }, post: deQPost },
  '84': { pre: { N: 'Ich hoffe, es ist nicht zu viel verlangt, aber hättest du' }, post: deQPost },
  '85': { pre: { N: 'Entschuldigen Sie, aber hätten Sie' }, post: deQPost },

  // NUANCED AND IDIOMATIC EXPRESSIONS (86-100)
  '86': { pre: { N: 'Entschuldige, aber hättest du' }, post: deQPost },
  '87': { pre: { N: 'Ich nehme an, Sie haben' }, post: deQPost },
  '88': { pre: { N: 'Ich nehme an, du hast' }, post: deQPost },
  '89': { pre: { N: 'Rein zufällig haben Sie nicht' }, post: deQPost },
  '90': { pre: { N: 'Rein zufällig hast du nicht' }, post: deQPost },
  '91': { pre: { N: 'Sie haben doch sicher' }, post: { N: [', oder?'] } },
  '92': { pre: { N: 'Du hast doch sicher' }, post: { N: [', oder?'] } },
  '93': { pre: { N: 'Sie haben nicht etwa' }, post: deQPost },
  '94': { pre: { N: 'Du hast nicht etwa' }, post: deQPost },
  '95': { pre: { N: 'Ich denke, Sie haben' }, post: deSPost },
  '96': { pre: { N: 'Ich denke, du hast' }, post: deSPost },
  '97': { pre: { N: 'Meinen Sie nicht auch, dass Sie haben' }, post: deQPost },
  '98': { pre: { N: 'Meinst du nicht auch, dass du hast' }, post: deQPost },
  '99': { pre: { N: 'Um ein Paar zu machen, bräuchte ich' }, post: deSPost },
  '100': { pre: { N: 'Zur Vervollständigung meines Paares hätte ich gern' }, post: deSPost },
};

const canHavePost = { N: [', du kannst sie haben.'] } as const;
const forYouPost = { N: [' für dich.'] } as const;
const givePost = { N: [' geben.'] } as const;
const takePost = { N: [' nehmen.'] } as const;
const havePost = { N: [' haben.'] } as const;
const getPost = { N: [' bekommen.'] } as const;

export const germanRes: IResponses = {
  y: {
    '1': { addItem: false, pre: { N: 'Nimm' }, post: exPost },
    '2': { addItem: false, pre: { N: 'Ja' }, post: sPost },
    '3': { addItem: false, pre: { N: 'Sicher' }, post: sPost },
    '4': { addItem: false, pre: { N: 'Gerne' }, post: sPost },
    '5': { addItem: false, pre: { N: 'Sicherlich' }, post: sPost },
    '6': { addItem: false, pre: { N: 'Klar' }, post: exPost },
    '7': { addItem: false, pre: { N: 'Natürlich' }, post: sPost },
    '8': { addItem: false, pre: { N: 'Da' }, post: sPost },
    '9': { addItem: false, pre: { N: 'Ungern' }, post: sPost },
    '10': { addItem: false, pre: { N: 'Sowieso' }, post: sPost },
    '11': { addItem: false, pre: { N: 'Sowieso, ja' }, post: sPost },
    '12': { addItem: false, pre: { N: 'Hier' }, post: sPost },
    '13': { addItem: false, pre: { N: 'Hier, bitteschön' }, post: sPost },
    '14': { addItem: false, pre: { N: 'Hier, bitte' }, post: sPost },
    '15': { addItem: false, pre: { N: 'Ich habe eine' }, post: sPost },
    '16': { addItem: false, pre: { N: 'Ja, ich habe eine' }, post: sPost },
    '17': { addItem: false, pre: { N: 'Sicher, ich habe eine' }, post: sPost },
    '18': { addItem: false, pre: { N: 'Gerne, ich habe eine' }, post: sPost },
    '19': { addItem: false, pre: { N: 'Sicherlich, ich habe eine' }, post: sPost },
    '20': { addItem: false, pre: { N: 'Klar, ich habe eine' }, post: sPost },
    '21': { addItem: false, pre: { N: 'Natürlich, ich habe eine' }, post: sPost },
    '22': { addItem: false, pre: { N: 'Da, ich habe eine' }, post: sPost },
    '23': { addItem: false, pre: { N: 'Hier, ich habe eine' }, post: sPost },
    '24': { addItem: true, pre: { N: 'Ich habe ' }, post: sPost },
    '25': { addItem: true, pre: { N: 'Ja, ich habe ' }, post: sPost },
    '26': { addItem: true, pre: { N: 'Sicher, ich habe ' }, post: sPost },
    '27': { addItem: true, pre: { N: 'Gerne, ich habe ' }, post: sPost },
    '28': { addItem: true, pre: { N: 'Sicherlich, ich habe ' }, post: sPost },
    '29': { addItem: true, pre: { N: 'Klar, ich habe ' }, post: sPost },
    '30': { addItem: true, pre: { N: 'Natürlich, ich habe ' }, post: sPost },
    '31': { addItem: true, pre: { N: 'Da, ich habe ' }, post: sPost },
    '32': { addItem: true, pre: { N: 'Nimm, ich habe ' }, post: sPost },
    '33': { addItem: false, pre: { N: 'Ich habe eine, du kannst sie haben' }, post: sPost },
    '34': { addItem: false, pre: { N: 'Ja, ich habe eine, du kannst sie haben' }, post: sPost },
    '35': { addItem: false, pre: { N: 'Sicher, ich habe eine, du kannst sie haben' }, post: sPost },
    '36': { addItem: false, pre: { N: 'Gerne, ich habe eine, du kannst sie haben' }, post: sPost },
    '37': { addItem: false, pre: { N: 'Sicherlich, ich habe eine, du kannst sie haben' }, post: sPost },
    '38': { addItem: false, pre: { N: 'Klar, ich habe eine, du kannst sie haben' }, post: sPost },
    '39': { addItem: false, pre: { N: 'Natürlich, ich habe eine, du kannst sie haben' }, post: sPost },
    '40': { addItem: false, pre: { N: 'Da, ich habe eine, du kannst sie haben' }, post: sPost },
    '41': { addItem: false, pre: { N: 'Nimm, ich habe eine, du kannst sie haben' }, post: sPost },
    '42': { addItem: true, pre: { N: 'Ich habe' }, post: canHavePost },
    '43': { addItem: true, pre: { N: 'Ja, ich habe' }, post: canHavePost },
    '44': { addItem: true, pre: { N: 'Sicher, ich habe' }, post: canHavePost },
    '45': { addItem: true, pre: { N: 'Gerne, ich habe' }, post: canHavePost },
    '46': { addItem: true, pre: { N: 'Sicherlich, ich habe' }, post: canHavePost },
    '47': { addItem: true, pre: { N: 'Klar, ich habe' }, post: canHavePost },
    '48': { addItem: true, pre: { N: 'Natürlich, ich habe' }, post: canHavePost },
    '49': { addItem: true, pre: { N: 'Da, ich habe' }, post: canHavePost },
    '50': { addItem: true, pre: { N: 'Nimm, ich habe' }, post: canHavePost },
    '51': { addItem: false, pre: { N: 'Ich habe eine für dich' }, post: sPost },
    '52': { addItem: false, pre: { N: 'Ja, ich habe eine für dich' }, post: sPost },
    '53': { addItem: false, pre: { N: 'Sicher, ich habe eine für dich' }, post: sPost },
    '54': { addItem: false, pre: { N: 'Gerne, ich habe eine für dich' }, post: sPost },
    '55': { addItem: false, pre: { N: 'Sicherlich, ich habe eine für dich' }, post: sPost },
    '56': { addItem: false, pre: { N: 'Klar, ich habe eine für dich' }, post: sPost },
    '57': { addItem: false, pre: { N: 'Natürlich, ich habe eine für dich' }, post: sPost },
    '58': { addItem: false, pre: { N: 'Da, ich habe eine für dich' }, post: sPost },
    '59': { addItem: false, pre: { N: 'Nimm, ich habe eine für dich' }, post: sPost },
    '60': { addItem: true, pre: { N: 'Ich habe' }, post: forYouPost },
    '61': { addItem: true, pre: { N: 'Ja, ich habe' }, post: forYouPost },
    '62': { addItem: true, pre: { N: 'Sicher, ich habe' }, post: forYouPost },
    '63': { addItem: true, pre: { N: 'Gerne, ich habe' }, post: forYouPost },
    '64': { addItem: true, pre: { N: 'Sicherlich, ich habe' }, post: forYouPost },
    '65': { addItem: true, pre: { N: 'Klar, ich habe' }, post: forYouPost },
    '66': { addItem: true, pre: { N: 'Natürlich, ich habe' }, post: forYouPost },
    '67': { addItem: true, pre: { N: 'Da, ich habe' }, post: forYouPost },
    '68': { addItem: true, pre: { N: 'Nimm, ich habe' }, post: forYouPost },
    '69': { addItem: false, pre: { N: 'Ich kann dir eine geben' }, post: sPost },
    '70': { addItem: false, pre: { N: 'Ja, ich kann dir eine geben' }, post: sPost },
    '71': { addItem: false, pre: { N: 'Sicher, ich kann dir eine geben' }, post: sPost },
    '72': { addItem: false, pre: { N: 'Gerne, ich kann dir eine geben' }, post: sPost },
    '73': { addItem: false, pre: { N: 'Sicherlich, ich kann dir eine geben' }, post: sPost },
    '74': { addItem: false, pre: { N: 'Klar, ich kann dir eine geben' }, post: sPost },
    '75': { addItem: false, pre: { N: 'Natürlich, ich kann dir eine geben' }, post: sPost },
    '76': { addItem: false, pre: { N: 'Da, ich kann dir eine geben' }, post: sPost },
    '77': { addItem: false, pre: { N: 'Nimm, ich kann dir eine geben' }, post: sPost },
    '78': { addItem: true, pre: { N: 'Ich kann dir' }, post: givePost },
    '79': { addItem: true, pre: { N: 'Ja, ich kann dir' }, post: givePost },
    '80': { addItem: true, pre: { N: 'Sicher, ich kann dir' }, post: givePost },
    '81': { addItem: true, pre: { N: 'Gerne, ich kann dir' }, post: givePost },
    '82': { addItem: true, pre: { N: 'Sicherlich, ich kann dir' }, post: givePost },
    '83': { addItem: true, pre: { N: 'Klar, ich kann dir' }, post: givePost },
    '84': { addItem: true, pre: { N: 'Natürlich, ich kann dir' }, post: givePost },
    '85': { addItem: true, pre: { N: 'Da, ich kann dir' }, post: givePost },
    '86': { addItem: true, pre: { N: 'Nimm, ich kann dir' }, post: givePost },
    '87': { addItem: false, pre: { N: 'Kann ich' }, post: sPost },
    '88': { addItem: false, pre: { N: 'Ja, kann ich' }, post: sPost },
    '89': { addItem: false, pre: { N: 'Sicher, kann ich' }, post: sPost },
    '90': { addItem: false, pre: { N: 'Gerne, kann ich' }, post: sPost },
    '91': { addItem: false, pre: { N: 'Sicherlich, kann ich' }, post: sPost },
    '92': { addItem: false, pre: { N: 'Klar, kann ich' }, post: sPost },
    '93': { addItem: false, pre: { N: 'Natürlich, kann ich' }, post: sPost },
    '94': { addItem: false, pre: { N: 'Da, kann ich' }, post: sPost },
    '95': { addItem: false, pre: { N: 'Nimm, kann ich' }, post: sPost },
    '96': { addItem: false, pre: { N: 'Kann ich machen' }, post: sPost },
    '97': { addItem: false, pre: { N: 'Ja, kann ich machen' }, post: sPost },
    '98': { addItem: false, pre: { N: 'Sicher, kann ich machen' }, post: sPost },
    '99': { addItem: false, pre: { N: 'Gerne, kann ich machen' }, post: sPost },
    '100': { addItem: false, pre: { N: 'Sicherlich, kann ich machen' }, post: sPost },
    '101': { addItem: false, pre: { N: 'Klar, kann ich machen' }, post: sPost },
    '102': { addItem: false, pre: { N: 'Natürlich, kann ich machen' }, post: sPost },
    '103': { addItem: false, pre: { N: 'Da, kann ich machen' }, post: sPost },
    '104': { addItem: false, pre: { N: 'Nimm, kann ich machen' }, post: sPost },
    '105': { addItem: false, pre: { N: 'Du kannst eine nehmen' }, post: sPost },
    '106': { addItem: false, pre: { N: 'Ja, du kannst eine nehmen' }, post: sPost },
    '107': { addItem: false, pre: { N: 'Sicher, du kannst eine nehmen' }, post: sPost },
    '108': { addItem: false, pre: { N: 'Gerne, du kannst eine nehmen' }, post: sPost },
    '109': { addItem: false, pre: { N: 'Sicherlich, du kannst eine nehmen' }, post: sPost },
    '110': { addItem: false, pre: { N: 'Klar, du kannst eine nehmen' }, post: sPost },
    '111': { addItem: false, pre: { N: 'Natürlich, du kannst eine nehmen' }, post: sPost },
    '112': { addItem: false, pre: { N: 'Da, du kannst eine nehmen' }, post: sPost },
    '113': { addItem: false, pre: { N: 'Nimm, du kannst eine nehmen' }, post: sPost },
    '114': { addItem: true, pre: { N: 'Du kannst' }, post: takePost },
    '115': { addItem: true, pre: { N: 'Ja, du kannst' }, post: takePost },
    '116': { addItem: true, pre: { N: 'Sicher, du kannst' }, post: takePost },
    '117': { addItem: true, pre: { N: 'Gerne, du kannst' }, post: takePost },
    '118': { addItem: true, pre: { N: 'Sicherlich, du kannst' }, post: takePost },
    '119': { addItem: true, pre: { N: 'Klar, du kannst' }, post: takePost },
    '120': { addItem: true, pre: { N: 'Natürlich, du kannst' }, post: takePost },
    '121': { addItem: true, pre: { N: 'Da, du kannst' }, post: takePost },
    '122': { addItem: true, pre: { N: 'Nimm, du kannst' }, post: takePost },
    '123': { addItem: false, pre: { N: 'Du kannst meine nehmen' }, post: sPost },
    '124': { addItem: false, pre: { N: 'Ja, du kannst meine nehmen' }, post: sPost },
    '125': { addItem: false, pre: { N: 'Sicher, du kannst meine nehmen' }, post: sPost },
    '126': { addItem: false, pre: { N: 'Gerne, du kannst meine nehmen' }, post: sPost },
    '127': { addItem: false, pre: { N: 'Sicherlich, du kannst meine nehmen' }, post: sPost },
    '128': { addItem: false, pre: { N: 'Klar, du kannst meine nehmen' }, post: sPost },
    '129': { addItem: false, pre: { N: 'Natürlich, du kannst meine nehmen' }, post: sPost },
    '130': { addItem: false, pre: { N: 'Da, du kannst meine nehmen' }, post: sPost },
    '131': { addItem: false, pre: { N: 'Nimm, du kannst meine nehmen' }, post: sPost },
    '132': { addItem: false, pre: { N: 'Du kannst eine haben' }, post: sPost },
    '133': { addItem: false, pre: { N: 'Ja, du kannst eine haben' }, post: sPost },
    '134': { addItem: false, pre: { N: 'Sicher, du kannst eine haben' }, post: sPost },
    '135': { addItem: false, pre: { N: 'Gerne, du kannst eine haben' }, post: sPost },
    '136': { addItem: false, pre: { N: 'Sicherlich, du kannst eine haben' }, post: sPost },
    '137': { addItem: false, pre: { N: 'Klar, du kannst eine haben' }, post: sPost },
    '138': { addItem: false, pre: { N: 'Natürlich, du kannst eine haben' }, post: sPost },
    '139': { addItem: false, pre: { N: 'Da, du kannst eine haben' }, post: sPost },
    '140': { addItem: false, pre: { N: 'Nimm, du kannst eine haben' }, post: sPost },
    '141': { addItem: true, pre: { N: 'Du kannst' }, post: havePost },
    '142': { addItem: true, pre: { N: 'Ja, du kannst' }, post: havePost },
    '143': { addItem: true, pre: { N: 'Sicher, du kannst' }, post: havePost },
    '144': { addItem: true, pre: { N: 'Gerne, du kannst' }, post: havePost },
    '145': { addItem: true, pre: { N: 'Sicherlich, du kannst' }, post: havePost },
    '146': { addItem: true, pre: { N: 'Klar, du kannst' }, post: havePost },
    '147': { addItem: true, pre: { N: 'Natürlich, du kannst' }, post: havePost },
    '148': { addItem: true, pre: { N: 'Da, du kannst' }, post: havePost },
    '149': { addItem: true, pre: { N: 'Nimm, du kannst' }, post: havePost },
    '150': { addItem: false, pre: { N: 'Du kannst meine nehmen' }, post: sPost },
    '151': { addItem: false, pre: { N: 'Ja, du kannst meine nehmen' }, post: sPost },
    '152': { addItem: false, pre: { N: 'Sicher, du kannst meine nehmen' }, post: sPost },
    '153': { addItem: false, pre: { N: 'Gerne, du kannst meine nehmen' }, post: sPost },
    '154': { addItem: false, pre: { N: 'Sicherlich, du kannst meine nehmen' }, post: sPost },
    '155': { addItem: false, pre: { N: 'Klar, du kannst meine nehmen' }, post: sPost },
    '156': { addItem: false, pre: { N: 'Natürlich, du kannst meine nehmen' }, post: sPost },
    '157': { addItem: false, pre: { N: 'Da, du kannst meine nehmen' }, post: sPost },
    '158': { addItem: false, pre: { N: 'Nimm, du kannst meine nehmen' }, post: sPost },
    '159': { addItem: false, pre: { N: 'Du kannst meine haben' }, post: sPost },
    '160': { addItem: false, pre: { N: 'Ja, du kannst meine haben' }, post: sPost },
    '161': { addItem: false, pre: { N: 'Sicher, du kannst meine haben' }, post: sPost },
    '162': { addItem: false, pre: { N: 'Gerne, du kannst meine haben' }, post: sPost },
    '163': { addItem: false, pre: { N: 'Sicherlich, du kannst meine haben' }, post: sPost },
    '164': { addItem: false, pre: { N: 'Klar, du kannst meine haben' }, post: sPost },
    '165': { addItem: false, pre: { N: 'Natürlich, du kannst meine haben' }, post: sPost },
    '166': { addItem: false, pre: { N: 'Da, du kannst meine haben' }, post: sPost },
    '167': { addItem: false, pre: { N: 'Nimm, du kannst meine haben' }, post: sPost },
    '168': { addItem: false, pre: { N: 'Natürlich kannst du meine haben' }, post: sPost },
    '169': { addItem: false, pre: { N: 'Ja, natürlich kannst du meine haben' }, post: sPost },
    '170': { addItem: false, pre: { N: 'Sicher, natürlich kannst du meine haben' }, post: sPost },
    '171': { addItem: false, pre: { N: 'Gerne, natürlich kannst du meine haben' }, post: sPost },
    '172': { addItem: false, pre: { N: 'Klar, natürlich kannst du meine haben' }, post: sPost },
    '173': { addItem: false, pre: { N: 'Da, natürlich kannst du meine haben' }, post: sPost },
    '174': { addItem: false, pre: { N: 'Nimm, natürlich kannst du meine haben' }, post: sPost },
    '175': { addItem: false, pre: { N: 'Du kannst sie haben' }, post: sPost },
    '176': { addItem: false, pre: { N: 'Gerne, du kannst sie haben' }, post: sPost },
    '177': { addItem: false, pre: { N: 'Sicherlich, du kannst sie haben' }, post: sPost },
    '178': { addItem: false, pre: { N: 'Klar, du kannst sie haben' }, post: sPost },
    '179': { addItem: false, pre: { N: 'Natürlich, du kannst sie haben' }, post: sPost },
    '180': { addItem: false, pre: { N: 'Da, du kannst sie haben' }, post: sPost },
    '181': { addItem: false, pre: { N: 'Nimm, du kannst sie haben' }, post: sPost },
    '182': { addItem: false, pre: { N: 'Du kannst sie gerne haben' }, post: sPost },
    '183': { addItem: false, pre: { N: 'Ja, du kannst sie gerne haben' }, post: sPost },
    '184': { addItem: false, pre: { N: 'Sicher, du kannst sie gerne haben' }, post: sPost },
    '185': { addItem: false, pre: { N: 'Gerne, du kannst sie gerne haben' }, post: sPost },
    '186': { addItem: false, pre: { N: 'Sicherlich, du kannst sie gerne haben' }, post: sPost },
    '187': { addItem: false, pre: { N: 'Klar, du kannst sie gerne haben' }, post: sPost },
    '188': { addItem: false, pre: { N: 'Natürlich, du kannst sie gerne haben' }, post: sPost },
    '189': { addItem: false, pre: { N: 'Da, du kannst sie gerne haben' }, post: sPost },
    '190': { addItem: false, pre: { N: 'Nimm, du kannst sie gerne haben' }, post: sPost },
    '191': { addItem: false, pre: { N: 'Kann ich' }, post: sPost },
    '192': { addItem: false, pre: { N: 'Ja, kann ich' }, post: sPost },
    '193': { addItem: false, pre: { N: 'Sicher, kann ich' }, post: sPost },
    '194': { addItem: false, pre: { N: 'Gerne, kann ich' }, post: sPost },
    '195': { addItem: false, pre: { N: 'Sicherlich, kann ich' }, post: sPost },
    '196': { addItem: false, pre: { N: 'Klar, kann ich' }, post: sPost },
    '197': { addItem: false, pre: { N: 'Natürlich, kann ich' }, post: sPost },
    '198': { addItem: false, pre: { N: 'Da, kann ich' }, post: sPost },
    '199': { addItem: false, pre: { N: 'Nimm, kann ich' }, post: sPost },
    '200': { addItem: true, pre: { N: 'Du kannst' }, post: havePost },
    '201': { addItem: true, pre: { N: 'Ja, du kannst' }, post: havePost },
    '202': { addItem: true, pre: { N: 'Sicher, du kannst' }, post: havePost },
    '203': { addItem: true, pre: { N: 'Gerne, du kannst' }, post: havePost },
    '204': { addItem: true, pre: { N: 'Sicherlich, du kannst' }, post: havePost },
    '205': { addItem: true, pre: { N: 'Klar, du kannst' }, post: havePost },
    '206': { addItem: true, pre: { N: 'Natürlich, du kannst' }, post: havePost },
    '207': { addItem: true, pre: { N: 'Da, du kannst' }, post: havePost },
    '208': { addItem: true, pre: { N: 'Nimm, du kannst' }, post: havePost },
    '209': { addItem: true, pre: { N: 'Du kannst' }, post: getPost },
    '210': { addItem: true, pre: { N: 'Ja, du kannst' }, post: getPost },
    '211': { addItem: true, pre: { N: 'Sicher, du kannst' }, post: getPost },
    '212': { addItem: true, pre: { N: 'Gerne, du kannst' }, post: getPost },
    '213': { addItem: true, pre: { N: 'Sicherlich, du kannst' }, post: getPost },
    '214': { addItem: true, pre: { N: 'Klar, du kannst' }, post: getPost },
    '215': { addItem: true, pre: { N: 'Natürlich, du kannst' }, post: getPost },
    '216': { addItem: true, pre: { N: 'Da, du kannst' }, post: getPost },
    '217': { addItem: true, pre: { N: 'Nimm, du kannst' }, post: getPost },
    '218': { addItem: false, pre: { N: 'Hier hast du eine' }, post: sPost },
    '219': { addItem: false, pre: { N: 'Ja, hier hast du eine' }, post: sPost },
    '220': { addItem: false, pre: { N: 'Sicher, hier hast du eine' }, post: sPost },
    '221': { addItem: false, pre: { N: 'Gerne, hier hast du eine' }, post: sPost },
    '222': { addItem: false, pre: { N: 'Sicherlich, hier hast du eine' }, post: sPost },
    '223': { addItem: false, pre: { N: 'Klar, hier hast du eine' }, post: sPost },
    '224': { addItem: false, pre: { N: 'Natürlich, hier hast du eine' }, post: sPost },
    '225': { addItem: false, pre: { N: 'Da, hier hast du eine' }, post: sPost },
    '226': { addItem: false, pre: { N: 'Nimm, hier hast du eine' }, post: sPost },
    '227': { addItem: true, pre: { N: 'Hier hast du m' }, post: sPost },
    '228': { addItem: true, pre: { N: 'Ja, hier hast du m' }, post: sPost },
    '229': { addItem: true, pre: { N: 'Sicher, hier hast du m' }, post: sPost },
    '230': { addItem: true, pre: { N: 'Gerne, hier hast du m' }, post: sPost },
    '231': { addItem: true, pre: { N: 'Sicherlich, hier hast du m' }, post: sPost },
    '232': { addItem: true, pre: { N: 'Klar, hier hast du m' }, post: sPost },
    '233': { addItem: true, pre: { N: 'Natürlich, hier hast du m' }, post: sPost },
    '234': { addItem: true, pre: { N: 'Da, hier hast du m' }, post: sPost },
    '235': { addItem: true, pre: { N: 'Nimm, hier hast du m' }, post: sPost },
    '236': { addItem: false, pre: { N: 'Ich werde sie dir geben' }, post: sPost },
    '237': { addItem: false, pre: { N: 'Ja, ich werde sie dir geben' }, post: sPost },
    '238': { addItem: false, pre: { N: 'Sicher, ich werde sie dir geben' }, post: sPost },
    '239': { addItem: false, pre: { N: 'Gerne, ich werde sie dir geben' }, post: sPost },
    '240': { addItem: false, pre: { N: 'Sicherlich, ich werde sie dir geben' }, post: sPost },
    '241': { addItem: false, pre: { N: 'Klar, ich werde sie dir geben' }, post: sPost },
    '242': { addItem: false, pre: { N: 'Natürlich, ich werde sie dir geben' }, post: sPost },
    '243': { addItem: false, pre: { N: 'Da, ich werde sie dir geben' }, post: sPost },
    '244': { addItem: false, pre: { N: 'Nimm, ich werde sie dir geben' }, post: sPost },
    '245': { addItem: false, pre: { N: 'Werde ich machen' }, post: sPost },
    '246': { addItem: false, pre: { N: 'Ja, werde ich machen' }, post: sPost },
    '247': { addItem: false, pre: { N: 'Sicher, werde ich machen' }, post: sPost },
    '248': { addItem: false, pre: { N: 'Gerne, werde ich machen' }, post: sPost },
    '249': { addItem: false, pre: { N: 'Sicherlich, werde ich machen' }, post: sPost },
    '250': { addItem: false, pre: { N: 'Klar, werde ich machen' }, post: sPost },
    '251': { addItem: false, pre: { N: 'Natürlich, werde ich machen' }, post: sPost },
    '252': { addItem: false, pre: { N: 'Da, werde ich machen' }, post: sPost },
    '253': { addItem: false, pre: { N: 'Nimm, werde ich machen' }, post: sPost },
    '254': { addItem: false, pre: { N: 'Nimm meine' }, post: sPost },
    '255': { addItem: false, pre: { N: 'Ja, nimm meine' }, post: sPost },
    '256': { addItem: false, pre: { N: 'Sicher, nimm meine' }, post: sPost },
    '257': { addItem: false, pre: { N: 'Gerne, nimm meine' }, post: sPost },
    '258': { addItem: false, pre: { N: 'Sicherlich, nimm meine' }, post: sPost },
    '259': { addItem: false, pre: { N: 'Klar, nimm meine' }, post: sPost },
    '260': { addItem: false, pre: { N: 'Natürlich, nimm meine' }, post: sPost },
    '261': { addItem: false, pre: { N: 'Da, nimm meine' }, post: sPost },
    '262': { addItem: false, pre: { N: 'Nimm, nimm meine' }, post: sPost },
    '263': { addItem: false, pre: { N: 'Ich gebe dir meine' }, post: sPost },
    '264': { addItem: false, pre: { N: 'Ja, ich gebe dir meine' }, post: sPost },
    '265': { addItem: false, pre: { N: 'Sicher, ich gebe dir meine' }, post: sPost },
    '266': { addItem: false, pre: { N: 'Gerne, ich gebe dir meine' }, post: sPost },
    '267': { addItem: false, pre: { N: 'Sicherlich, ich gebe dir meine' }, post: sPost },
    '268': { addItem: false, pre: { N: 'Klar, ich gebe dir meine' }, post: sPost },
    '269': { addItem: false, pre: { N: 'Natürlich, ich gebe dir meine' }, post: sPost },
    '270': { addItem: false, pre: { N: 'Da, ich gebe dir meine' }, post: sPost },
    '271': { addItem: false, pre: { N: 'Nimm, ich gebe dir meine' }, post: sPost },
    '272': { addItem: false, pre: { N: 'Ich hätte eine' }, post: sPost },
    '273': { addItem: false, pre: { N: 'Ja, ich hätte eine' }, post: sPost },
    '274': { addItem: false, pre: { N: 'Sicher, ich hätte eine' }, post: sPost },
    '275': { addItem: false, pre: { N: 'Gerne, ich hätte eine' }, post: sPost },
    '276': { addItem: false, pre: { N: 'Sicherlich, ich hätte eine' }, post: sPost },
    '277': { addItem: false, pre: { N: 'Klar, ich hätte eine' }, post: sPost },
    '278': { addItem: false, pre: { N: 'Natürlich, ich hätte eine' }, post: sPost },
    '279': { addItem: false, pre: { N: 'Da, ich hätte eine' }, post: sPost },
    '280': { addItem: false, pre: { N: 'Nimm, ich hätte eine' }, post: sPost },
    '281': { addItem: false, pre: { N: 'Wenn du willst gebe ich dir meine' }, post: sPost },
    '282': { addItem: false, pre: { N: 'Ja, wenn du willst gebe ich dir meine' }, post: sPost },
    '283': { addItem: false, pre: { N: 'Sicher, wenn du willst gebe ich dir meine' }, post: sPost },
    '284': { addItem: false, pre: { N: 'Gerne, wenn du willst gebe ich dir meine' }, post: sPost },
    '285': { addItem: false, pre: { N: 'Sicherlich, wenn du willst gebe ich dir meine' }, post: sPost },
    '286': { addItem: false, pre: { N: 'Klar, wenn du willst gebe ich dir meine' }, post: sPost },
    '287': { addItem: false, pre: { N: 'Natürlich, wenn du willst gebe ich dir meine' }, post: sPost },
    '288': { addItem: false, pre: { N: 'Da, wenn du willst gebe ich dir meine' }, post: sPost },
    '289': { addItem: false, pre: { N: 'Nimm, wenn du willst gebe ich dir meine' }, post: sPost },
    '290': { addItem: false, pre: { N: 'Mache ich' }, post: sPost },
    '291': { addItem: false, pre: { N: 'Ja, mache ich' }, post: sPost },
    '292': { addItem: false, pre: { N: 'Sicher, mache ich' }, post: sPost },
    '293': { addItem: false, pre: { N: 'Gerne, mache ich' }, post: sPost },
    '294': { addItem: false, pre: { N: 'Sicherlich, mache ich' }, post: sPost },
    '295': { addItem: false, pre: { N: 'Klar, mache ich' }, post: sPost },
    '296': { addItem: false, pre: { N: 'Natürlich, mache ich' }, post: sPost },
    '297': { addItem: false, pre: { N: 'Da, mache ich' }, post: sPost },
    '298': { addItem: false, pre: { N: 'Nimm, mache ich' }, post: sPost },
    '299': { addItem: false, pre: { N: 'Leider kann ich dir nicht weiterhelfen' }, post: sPost },
    '300': { addItem: false, pre: { N: 'Nein, leider kann ich dir nicht weiterhelfen' }, post: sPost },
    '301': { addItem: false, pre: { N: 'Nee, leider kann ich dir nicht weiterhelfen' }, post: sPost },
    '302': { addItem: false, pre: { N: 'Nö, leider kann ich dir nicht weiterhelfen' }, post: sPost },
    '303': { addItem: false, pre: { N: 'Tut mir leid, leider kann ich dir nicht weiterhelfen' }, post: sPost },
    '304': { addItem: false, pre: { N: 'Leider nicht, leider kann ich dir nicht weiterhelfen' }, post: sPost },
    '305': { addItem: false, pre: { N: 'Leider kann ich dir nicht helfen' }, post: sPost },
    '306': { addItem: false, pre: { N: 'Nein, leider kann ich dir nicht helfen' }, post: sPost },
    '307': { addItem: false, pre: { N: 'Nee, leider kann ich dir nicht helfen' }, post: sPost },
    '308': { addItem: false, pre: { N: 'Nö, leider kann ich dir nicht helfen' }, post: sPost },
    '309': { addItem: false, pre: { N: 'Tut mir leid, leider kann ich dir nicht helfen' }, post: sPost },
    '310': { addItem: false, pre: { N: 'Leider nicht, leider kann ich dir nicht helfen' }, post: sPost },
    '311': { addItem: false, pre: { N: 'Du kannst keine haben' }, post: sPost },
    '312': { addItem: false, pre: { N: 'Nein, du kannst keine haben' }, post: sPost },
    '313': { addItem: false, pre: { N: 'Nee, du kannst keine haben' }, post: sPost },
    '314': { addItem: false, pre: { N: 'Nö, du kannst keine haben' }, post: sPost },
    '315': { addItem: false, pre: { N: 'Tut mir leid, du kannst keine haben' }, post: sPost },
    '316': { addItem: false, pre: { N: 'Leider nicht, du kannst keine haben' }, post: sPost },
    '317': { addItem: false, pre: { N: 'Du musst ziehen' }, post: sPost },
    '318': { addItem: false, pre: { N: 'Nein, du musst ziehen' }, post: sPost },
    '319': { addItem: false, pre: { N: 'Nee, du musst ziehen' }, post: sPost },
    '320': { addItem: false, pre: { N: 'Nö, du musst ziehen' }, post: sPost },
    '321': { addItem: false, pre: { N: 'Tut mir leid, du musst ziehen' }, post: sPost },
    '322': { addItem: false, pre: { N: 'Leider nicht, du musst ziehen' }, post: sPost },
    '323': { addItem: false, pre: { N: 'Du musst eine Karte ziehen' }, post: sPost },
    '324': { addItem: false, pre: { N: 'Nein, du musst eine Karte ziehen' }, post: sPost },
    '325': { addItem: false, pre: { N: 'Nee, du musst eine Karte ziehen' }, post: sPost },
    '326': { addItem: false, pre: { N: 'Nö, du musst eine Karte ziehen' }, post: sPost },
    '327': { addItem: false, pre: { N: 'Tut mir leid, du musst eine Karte ziehen' }, post: sPost },
    '328': { addItem: false, pre: { N: 'Leider nicht, du musst eine Karte ziehen' }, post: sPost },
    '329': { addItem: false, pre: { N: 'Du musst eine ziehen' }, post: sPost },
    '330': { addItem: false, pre: { N: 'Nein, du musst eine ziehen' }, post: sPost },
    '331': { addItem: false, pre: { N: 'Nee, du musst eine ziehen' }, post: sPost },
    '332': { addItem: false, pre: { N: 'Nö, du musst eine ziehen' }, post: sPost },
    '333': { addItem: false, pre: { N: 'Tut mir leid, du musst eine ziehen' }, post: sPost },
    '334': { addItem: false, pre: { N: 'Leider nicht, du musst eine ziehen' }, post: sPost },
    '335': { addItem: false, pre: { N: 'Das ist nicht möglich' }, post: sPost },
    '336': { addItem: false, pre: { N: 'Nein, das ist nicht möglich' }, post: sPost },
    '337': { addItem: false, pre: { N: 'Nee, das ist nicht möglich' }, post: sPost },
    '338': { addItem: false, pre: { N: 'Nö, das ist nicht möglich' }, post: sPost },
    '339': { addItem: false, pre: { N: 'Tut mir leid, das ist nicht möglich' }, post: sPost },
    '340': { addItem: false, pre: { N: 'Leider nicht, das ist nicht möglich' }, post: sPost },
  },
  n: {
    '1': { addItem: false, pre: { N: 'Nein' }, post: sPost },
    '2': { addItem: false, pre: { N: 'Nee' }, post: sPost },
    '3': { addItem: false, pre: { N: 'Nö' }, post: sPost },
    '4': { addItem: false, pre: { N: 'Tut mir leid' }, post: sPost },
    '5': { addItem: false, pre: { N: 'Echt nicht' }, post: sPost },
    '6': { addItem: false, pre: { N: 'Wirklich nicht' }, post: sPost },
    '8': { addItem: false, pre: { N: 'Leider nicht' }, post: sPost },
    '9': { addItem: false, pre: { N: 'Nein, leider nicht' }, post: sPost },
    '10': { addItem: false, pre: { N: 'Nee, leider nicht' }, post: sPost },
    '11': { addItem: false, pre: { N: 'Nö, leider nicht' }, post: sPost },
    '12': { addItem: false, pre: { N: 'Tut mir leid, leider nicht' }, post: sPost },
    '13': { addItem: false, pre: { N: 'Ich habe keine' }, post: sPost },
    '14': { addItem: false, pre: { N: 'Nein, ich habe keine' }, post: sPost },
    '15': { addItem: false, pre: { N: 'Nee, ich habe keine' }, post: sPost },
    '16': { addItem: false, pre: { N: 'Nö, ich habe keine' }, post: sPost },
    '18': { addItem: false, pre: { N: 'Tut mir leid, ich habe keine' }, post: sPost },
    '19': { addItem: false, pre: { N: 'Leider nicht, ich habe keine' }, post: sPost },
    '20': { addItem: true, pre: { N: 'Ich habe k' }, post: sPost },
    '21': { addItem: true, pre: { N: 'Nein, ich habe k' }, post: sPost },
    '22': { addItem: true, pre: { N: 'Nee, ich habe k' }, post: sPost },
    '23': { addItem: true, pre: { N: 'Nö, ich habe k' }, post: sPost },
    '24': { addItem: true, pre: { N: 'Tut mir leid, ich habe k' }, post: sPost },
    '25': { addItem: true, pre: { N: 'Leider nicht, ich habe k' }, post: sPost },
    '26': { addItem: false, pre: { N: 'Ich habe echt keine' }, post: sPost },
    '28': { addItem: false, pre: { N: 'Nein, ich habe echt keine' }, post: sPost },
    '29': { addItem: false, pre: { N: 'Nee, ich habe echt keine' }, post: sPost },
    '30': { addItem: false, pre: { N: 'Nö, ich habe echt keine' }, post: sPost },
    '31': { addItem: false, pre: { N: 'Tut mir leid, ich habe echt keine' }, post: sPost },
    '32': { addItem: false, pre: { N: 'Leider nicht, ich habe echt keine' }, post: sPost },
    '33': { addItem: true, pre: { N: 'Ich habe echt k' }, post: sPost },
    '34': { addItem: true, pre: { N: 'Nein, Ich habe wirklich k' }, post: sPost },
    '35': { addItem: true, pre: { N: 'Nee, Ich habe wirklich k' }, post: sPost },
    '36': { addItem: true, pre: { N: 'Nö, Ich habe wirklich k' }, post: sPost },
    '38': { addItem: true, pre: { N: 'Tut mir leid, Ich habe wirklich k' }, post: sPost },
    '39': { addItem: true, pre: { N: 'Leider nicht, Ich habe wirklich k' }, post: sPost },
    '40': { addItem: false, pre: { N: 'Ich habe wirklich keine' }, post: sPost },
    '41': { addItem: false, pre: { N: 'Nein, ich habe wirklich keine' }, post: sPost },
    '42': { addItem: false, pre: { N: 'Nee, ich habe wirklich keine' }, post: sPost },
    '43': { addItem: false, pre: { N: 'Nö, ich habe wirklich keine' }, post: sPost },
    '44': { addItem: false, pre: { N: 'Tut mir leid, ich habe wirklich keine' }, post: sPost },
    '45': { addItem: false, pre: { N: 'Leider nicht, ich habe wirklich keine' }, post: sPost },
    '46': { addItem: true, pre: { N: 'Ich habe wirklich k' }, post: sPost },
    '48': { addItem: true, pre: { N: 'Nein, Ich habe wirklich k' }, post: sPost },
    '49': { addItem: true, pre: { N: 'Nee, Ich habe wirklich k' }, post: sPost },
    '50': { addItem: true, pre: { N: 'Nö, Ich habe wirklich k' }, post: sPost },
    '51': { addItem: true, pre: { N: 'Tut mir leid, Ich habe wirklich k' }, post: sPost },
    '52': { addItem: true, pre: { N: 'Leider nicht, Ich habe wirklich k' }, post: sPost },
    '53': { addItem: false, pre: { N: 'Ich kann dir nicht helfen' }, post: sPost },
    '54': { addItem: false, pre: { N: 'Nein, ich kann dir nicht helfen' }, post: sPost },
    '55': { addItem: false, pre: { N: 'Nee, ich kann dir nicht helfen' }, post: sPost },
    '56': { addItem: false, pre: { N: 'Nö, ich kann dir nicht helfen' }, post: sPost },
    '58': { addItem: false, pre: { N: 'Tut mir leid, ich kann dir nicht helfen' }, post: sPost },
    '59': { addItem: false, pre: { N: 'Leider nicht, ich kann dir nicht helfen' }, post: sPost },
    '60': { addItem: false, pre: { N: 'Ich kann dir keine geben' }, post: sPost },
    '61': { addItem: false, pre: { N: 'Nein, ich kann dir keine geben' }, post: sPost },
    '62': { addItem: false, pre: { N: 'Nee, ich kann dir keine geben' }, post: sPost },
    '63': { addItem: false, pre: { N: 'Nö, ich kann dir keine geben' }, post: sPost },
    '64': { addItem: false, pre: { N: 'Tut mir leid, ich kann dir keine geben' }, post: sPost },
    '65': { addItem: false, pre: { N: 'Leider nicht, ich kann dir keine geben' }, post: sPost },
    '66': { addItem: true, pre: { N: 'Ich kann dir k' }, post: givePost },
    '68': { addItem: true, pre: { N: 'Nein, ich kann dir k' }, post: givePost },
    '69': { addItem: true, pre: { N: 'Nee, ich kann dir k' }, post: givePost },
    '70': { addItem: true, pre: { N: 'Nö, ich kann dir k' }, post: givePost },
    '71': { addItem: true, pre: { N: 'Tut mir leid, ich kann dir k' }, post: givePost },
    '72': { addItem: true, pre: { N: 'Leider nicht, ich kann dir k' }, post: givePost },
    '73': { addItem: false, pre: { N: 'Es tut mir leid, aber ich kann dir keine geben' }, post: sPost },
    '74': { addItem: false, pre: { N: 'Nein, es tut mir leid, aber ich kann dir keine geben' }, post: sPost },
    '75': { addItem: false, pre: { N: 'Nee, es tut mir leid, aber ich kann dir keine geben' }, post: sPost },
    '76': { addItem: false, pre: { N: 'Nö, es tut mir leid, aber ich kann dir keine geben' }, post: sPost },
    '78': { addItem: false, pre: { N: 'Leider nicht, es tut mir leid, aber ich kann dir keine geben' }, post: sPost },
    '79': { addItem: true, pre: { N: 'Es tut mir leid, aber ich kann dir k' }, post: givePost },
    '80': { addItem: true, pre: { N: 'Nein, es tut mir leid, aber ich kann dir k' }, post: givePost },
    '81': { addItem: true, pre: { N: 'Nee, es tut mir leid, aber ich kann dir k' }, post: givePost },
    '82': { addItem: true, pre: { N: 'Nö, es tut mir leid, aber ich kann dir k' }, post: givePost },
    '83': { addItem: true, pre: { N: 'Tut mir leid, es tut mir leid, aber ich kann dir k' }, post: givePost },
    '84': { addItem: true, pre: { N: 'Leider nicht, es tut mir leid, aber ich kann dir k' }, post: givePost },
    '85': { addItem: false, pre: { N: 'Kann ich nicht' }, post: sPost },
    '86': { addItem: false, pre: { N: 'Nein, kann ich nicht' }, post: sPost },
    '88': { addItem: false, pre: { N: 'Nee, kann ich nicht' }, post: sPost },
    '89': { addItem: false, pre: { N: 'Nö, kann ich nicht' }, post: sPost },
    '90': { addItem: false, pre: { N: 'Tut mir leid, kann ich nicht' }, post: sPost },
    '91': { addItem: false, pre: { N: 'Leider nicht, kann ich nicht' }, post: sPost },
    '92': { addItem: false, pre: { N: 'Kann ich dir nicht geben' }, post: sPost },
    '93': { addItem: false, pre: { N: 'Nein, kann ich dir nicht geben' }, post: sPost },
    '94': { addItem: false, pre: { N: 'Nee, kann ich dir nicht geben' }, post: sPost },
    '95': { addItem: false, pre: { N: 'Nö, kann ich dir nicht geben' }, post: sPost },
    '96': { addItem: false, pre: { N: 'Tut mir leid, kann ich dir nicht geben' }, post: sPost },
    '98': { addItem: false, pre: { N: 'Leider nicht, kann ich dir nicht geben' }, post: sPost },
    '99': { addItem: false, pre: { N: 'Leider kann ich dir nicht weiterhelfen' }, post: sPost },
    '100': { addItem: false, pre: { N: 'Nein, leider kann ich dir nicht weiterhelfen' }, post: sPost },
    '101': { addItem: false, pre: { N: 'Nee, leider kann ich dir nicht weiterhelfen' }, post: sPost },
    '102': { addItem: false, pre: { N: 'Nö, leider kann ich dir nicht weiterhelfen' }, post: sPost },
    '103': { addItem: false, pre: { N: 'Tut mir leid, leider kann ich dir nicht weiterhelfen' }, post: sPost },
    '104': { addItem: false, pre: { N: 'Leider nicht, leider kann ich dir nicht weiterhelfen' }, post: sPost },
    '105': { addItem: false, pre: { N: 'Leider kann ich dir nicht helfen' }, post: sPost },
    '106': { addItem: false, pre: { N: 'Nein, leider kann ich dir nicht helfen' }, post: sPost },
    '108': { addItem: false, pre: { N: 'Nee, leider kann ich dir nicht helfen' }, post: sPost },
    '109': { addItem: false, pre: { N: 'Nö, leider kann ich dir nicht helfen' }, post: sPost },
    '110': { addItem: false, pre: { N: 'Tut mir leid, leider kann ich dir nicht helfen' }, post: sPost },
    '111': { addItem: false, pre: { N: 'Leider nicht, leider kann ich dir nicht helfen' }, post: sPost },
    '112': { addItem: false, pre: { N: 'Du kannst keine haben' }, post: sPost },
    '113': { addItem: false, pre: { N: 'Nein, du kannst keine haben' }, post: sPost },
    '114': { addItem: false, pre: { N: 'Nee, du kannst keine haben' }, post: sPost },
    '115': { addItem: false, pre: { N: 'Nö, du kannst keine haben' }, post: sPost },
    '116': { addItem: false, pre: { N: 'Tut mir leid, du kannst keine haben' }, post: sPost },
    '118': { addItem: false, pre: { N: 'Leider nicht, du kannst keine haben' }, post: sPost },
    '119': { addItem: true, pre: { N: 'Du kannst k' }, post: havePost },
    '120': { addItem: true, pre: { N: 'Nein, du kannst k' }, post: havePost },
    '121': { addItem: true, pre: { N: 'Nee, du kannst k' }, post: havePost },
    '122': { addItem: true, pre: { N: 'Nö, du kannst k' }, post: havePost },
    '123': { addItem: true, pre: { N: 'Tut mir leid, du kannst k' }, post: havePost },
    '124': { addItem: true, pre: { N: 'Leider nicht, du kannst k' }, post: havePost },
    '125': { addItem: false, pre: { N: 'Du musst ziehen' }, post: sPost },
    '126': { addItem: false, pre: { N: 'Nein, du musst ziehen' }, post: sPost },
    '128': { addItem: false, pre: { N: 'Nee, du musst ziehen' }, post: sPost },
    '129': { addItem: false, pre: { N: 'Nö, du musst ziehen' }, post: sPost },
    '130': { addItem: false, pre: { N: 'Tut mir leid, du musst ziehen' }, post: sPost },
    '131': { addItem: false, pre: { N: 'Leider nicht, du musst ziehen' }, post: sPost },
    '132': { addItem: false, pre: { N: 'Du musst eine Karte ziehen' }, post: sPost },
    '133': { addItem: false, pre: { N: 'Nein, du musst eine Karte ziehen' }, post: sPost },
    '134': { addItem: false, pre: { N: 'Nee, du musst eine Karte ziehen' }, post: sPost },
    '135': { addItem: false, pre: { N: 'Nö, du musst eine Karte ziehen' }, post: sPost },
    '136': { addItem: false, pre: { N: 'Tut mir leid, du musst eine Karte ziehen' }, post: sPost },
    '138': { addItem: false, pre: { N: 'Leider nicht, du musst eine Karte ziehen' }, post: sPost },
    '139': { addItem: false, pre: { N: 'Du musst eine ziehen' }, post: sPost },
    '140': { addItem: false, pre: { N: 'Nein, du musst eine ziehen' }, post: sPost },
    '141': { addItem: false, pre: { N: 'Nee, du musst eine ziehen' }, post: sPost },
    '142': { addItem: false, pre: { N: 'Nö, du musst eine ziehen' }, post: sPost },
    '143': { addItem: false, pre: { N: 'Tut mir leid, du musst eine ziehen' }, post: sPost },
    '144': { addItem: false, pre: { N: 'Leider nicht, du musst eine ziehen' }, post: sPost },
    '145': { addItem: false, pre: { N: 'Das ist nicht möglich' }, post: sPost },
    '146': { addItem: false, pre: { N: 'Nein, das ist nicht möglich' }, post: sPost },
    '148': { addItem: false, pre: { N: 'Nee, das ist nicht möglich' }, post: sPost },
    '149': { addItem: false, pre: { N: 'Nö, das ist nicht möglich' }, post: sPost },
    '150': { addItem: false, pre: { N: 'Tut mir leid, das ist nicht möglich' }, post: sPost },
    '151': { addItem: false, pre: { N: 'Leider nicht, das ist nicht möglich' }, post: sPost },
  },
};

/** This a map of Request keys to all their valid Response keys */
export const germanGFReqResMap: GFReqResMap = {
  // VOCABULARY INTRODUCTION LEVEL (1) - Empty request for vocabulary learning
  '1': {
    y: ['1', '2', '3', '4', '5', '6', '7', '8', '12', '13', '14'],
    n: ['1', '2', '3', '4', '8', '9', '10', '11'],
  },

  // BASIC DIRECT REQUESTS (2-10)
  // "Ich will" - I want (direct)
  '2': {
    y: ['24', '25', '26', '27', '28', '29', '30', '31', '32', '51', '52', '53', '54', '55', '56'],
    n: ['13', '14', '15', '16', '18', '19', '20', '21', '22', '23', '24', '25'],
  },
  // "Hast du" - Do you have (casual)
  '3': {
    y: ['15', '16', '17', '18', '19', '20', '21', '22', '23', '33', '34', '35', '36', '37', '38'],
    n: ['13', '14', '15', '16', '18', '19', '40', '41', '42', '43', '44', '45'],
  },

  // "Ich möchte" - I would like (polite)
  '4': {
    y: ['42', '43', '44', '45', '46', '47', '48', '49', '50', '60', '61', '62', '63', '64', '65'],
    n: ['20', '21', '22', '23', '24', '25', '46', '48', '49', '50', '51', '52'],
  },

  // "Gibst du mir" - Will you give me (casual question)
  '5': {
    y: ['69', '70', '71', '72', '73', '74', '75', '76', '77', '78', '79', '80', '81', '82', '83'],
    n: ['60', '61', '62', '63', '64', '65', '66', '68', '69', '70', '71', '72'],
  },
  // "Gib mir" - Give me (imperative)
  '6': {
    y: ['1', '6', '12', '13', '14', '254', '255', '256', '257', '258', '259', '260', '261'],
    n: ['85', '86', '88', '89', '90', '91', '92', '93', '94', '95', '96'],
  },

  // "Ich brauche" - I need
  '7': {
    y: ['24', '25', '26', '27', '28', '29', '30', '31', '32', '78', '79', '80', '81', '82', '83'],
    n: ['13', '14', '15', '16', '18', '19', '53', '54', '55', '56', '58', '59'],
  },

  // "Ich bräuchte" - I would need (conditional)
  '8': {
    y: ['42', '43', '44', '45', '46', '47', '48', '49', '50', '272', '273', '274', '275', '276', '277'],
    n: ['20', '21', '22', '23', '24', '25', '66', '68', '69', '70', '71', '72'],
  },
  // "Ich hätte gerne" - I would like to have
  '9': {
    y: ['51', '52', '53', '54', '55', '56', '57', '58', '59', '272', '273', '274', '275', '276', '277'],
    n: ['20', '21', '22', '23', '24', '25', '73', '74', '75', '76', '78'],
  },

  // "Ich benötige" - I require (formal)
  '10': {
    y: ['24', '25', '26', '27', '28', '29', '30', '31', '32', '78', '79', '80', '81', '82', '83'],
    n: ['13', '14', '15', '16', '18', '19', '53', '54', '55', '56', '58', '59'],
  },

  // POLITE MODAL VERB CONSTRUCTIONS (11-25)
  // "Kann ich haben?" - Can I have?
  '11': {
    y: ['87', '88', '89', '90', '91', '92', '93', '94', '95', '132', '133', '134', '135', '136', '137'],
    n: ['85', '86', '88', '89', '90', '91', '119', '120', '121', '122', '123', '124'],
  },
  '12': {
    y: ['272', '273', '274', '275', '276', '277', '278', '279', '280', '42', '43', '44', '45', '46', '47'],
    n: ['20', '21', '22', '23', '24', '25', '46', '48', '49', '50', '51', '52'],
  },
  '13': {
    y: ['272', '273', '274', '275', '276', '277', '278', '279', '280', '42', '43', '44', '45', '46', '47'],
    n: ['20', '21', '22', '23', '24', '25', '46', '48', '49', '50', '51', '52'],
  },
  '14': {
    y: ['272', '273', '274', '275', '276', '277', '278', '279', '280', '42', '43', '44', '45', '46', '47'],
    n: ['20', '21', '22', '23', '24', '25', '46', '48', '49', '50', '51', '52'],
  },
  '15': {
    y: ['272', '273', '274', '275', '276', '277', '278', '279', '280', '42', '43', '44', '45', '46', '47'],
    n: ['20', '21', '22', '23', '24', '25', '46', '48', '49', '50', '51', '52'],
  },
  '16': {
    y: ['272', '273', '274', '275', '276', '277', '278', '279', '280', '42', '43', '44', '45', '46', '47'],
    n: ['20', '21', '22', '23', '24', '25', '46', '48', '49', '50', '51', '52'],
  },
  '17': {
    y: ['272', '273', '274', '275', '276', '277', '278', '279', '280', '42', '43', '44', '45', '46', '47'],
    n: ['20', '21', '22', '23', '24', '25', '46', '48', '49', '50', '51', '52'],
  },
  '18': {
    y: ['272', '273', '274', '275', '276', '277', '278', '279', '280', '42', '43', '44', '45', '46', '47'],
    n: ['20', '21', '22', '23', '24', '25', '46', '48', '49', '50', '51', '52'],
  },
  '19': {
    y: ['272', '273', '274', '275', '276', '277', '278', '279', '280', '42', '43', '44', '45', '46', '47'],
    n: ['20', '21', '22', '23', '24', '25', '46', '48', '49', '50', '51', '52'],
  },
  '20': {
    y: ['272', '273', '274', '275', '276', '277', '278', '279', '280', '42', '43', '44', '45', '46', '47'],
    n: ['20', '21', '22', '23', '24', '25', '46', '48', '49', '50', '51', '52'],
  },
  '21': {
    y: ['272', '273', '274', '275', '276', '277', '278', '279', '280', '42', '43', '44', '45', '46', '47'],
    n: ['20', '21', '22', '23', '24', '25', '46', '48', '49', '50', '51', '52'],
  },
  '22': {
    y: ['272', '273', '274', '275', '276', '277', '278', '279', '280', '42', '43', '44', '45', '46', '47'],
    n: ['20', '21', '22', '23', '24', '25', '46', '48', '49', '50', '51', '52'],
  },
  '23': {
    y: ['272', '273', '274', '275', '276', '277', '278', '279', '280', '42', '43', '44', '45', '46', '47'],
    n: ['20', '21', '22', '23', '24', '25', '46', '48', '49', '50', '51', '52'],
  },
  '24': {
    y: ['272', '273', '274', '275', '276', '277', '278', '279', '280', '42', '43', '44', '45', '46', '47'],
    n: ['20', '21', '22', '23', '24', '25', '46', '48', '49', '50', '51', '52'],
  },
  '25': {
    y: ['272', '273', '274', '275', '276', '277', '278', '279', '280', '42', '43', '44', '45', '46', '47'],
    n: ['20', '21', '22', '23', '24', '25', '46', '48', '49', '50', '51', '52'],
  },
  '26': {
    y: ['15', '16', '17', '18', '19', '20', '21', '22', '23', '69', '70', '71', '72', '73', '74'],
    n: ['13', '14', '15', '16', '18', '19', '60', '61', '62', '63', '64', '65'],
  },
  '27': {
    y: ['132', '133', '134', '135', '136', '137', '138', '139', '140', '175', '176', '177', '178', '179', '180'],
    n: ['112', '113', '114', '115', '116', '118', '119', '120', '121', '122', '123', '124'],
  },
  '28': {
    y: ['132', '133', '134', '135', '136', '137', '138', '139', '140', '175', '176', '177', '178', '179', '180'],
    n: ['112', '113', '114', '115', '116', '118', '119', '120', '121', '122', '123', '124'],
  },
  '29': {
    y: ['132', '133', '134', '135', '136', '137', '138', '139', '140', '175', '176', '177', '178', '179', '180'],
    n: ['112', '113', '114', '115', '116', '118', '119', '120', '121', '122', '123', '124'],
  },
  '30': {
    y: ['132', '133', '134', '135', '136', '137', '138', '139', '140', '175', '176', '177', '178', '179', '180'],
    n: ['112', '113', '114', '115', '116', '118', '119', '120', '121', '122', '123', '124'],
  },
  '31': {
    y: ['132', '133', '134', '135', '136', '137', '138', '139', '140', '175', '176', '177', '178', '179', '180'],
    n: ['112', '113', '114', '115', '116', '118', '119', '120', '121', '122', '123', '124'],
  },
  '32': {
    y: ['132', '133', '134', '135', '136', '137', '138', '139', '140', '175', '176', '177', '178', '179', '180'],
    n: ['112', '113', '114', '115', '116', '118', '119', '120', '121', '122', '123', '124'],
  },
  '33': {
    y: ['272', '273', '274', '275', '276', '277', '278', '279', '280', '42', '43', '44', '45', '46', '47'],
    n: ['20', '21', '22', '23', '24', '25', '46', '48', '49', '50', '51', '52'],
  },
  '34': {
    y: ['272', '273', '274', '275', '276', '277', '278', '279', '280', '42', '43', '44', '45', '46', '47'],
    n: ['20', '21', '22', '23', '24', '25', '46', '48', '49', '50', '51', '52'],
  },
  '35': {
    y: ['272', '273', '274', '275', '276', '277', '278', '279', '280', '42', '43', '44', '45', '46', '47'],
    n: ['20', '21', '22', '23', '24', '25', '46', '48', '49', '50', '51', '52'],
  },
  '36': {
    y: ['272', '273', '274', '275', '276', '277', '278', '279', '280', '42', '43', '44', '45', '46', '47'],
    n: ['20', '21', '22', '23', '24', '25', '46', '48', '49', '50', '51', '52'],
  },
  '37': {
    y: ['272', '273', '274', '275', '276', '277', '278', '279', '280', '42', '43', '44', '45', '46', '47'],
    n: ['20', '21', '22', '23', '24', '25', '46', '48', '49', '50', '51', '52'],
  },
  '38': {
    y: ['272', '273', '274', '275', '276', '277', '278', '279', '280', '42', '43', '44', '45', '46', '47'],
    n: ['20', '21', '22', '23', '24', '25', '46', '48', '49', '50', '51', '52'],
  },
  '39': {
    y: ['272', '273', '274', '275', '276', '277', '278', '279', '280', '42', '43', '44', '45', '46', '47'],
    n: ['20', '21', '22', '23', '24', '25', '46', '48', '49', '50', '51', '52'],
  },
  '40': {
    y: ['132', '133', '134', '135', '136', '137', '138', '139', '140', '175', '176', '177', '178', '179', '180'],
    n: ['112', '113', '114', '115', '116', '118', '119', '120', '121', '122', '123', '124'],
  },
  '41': {
    y: ['272', '273', '274', '275', '276', '277', '278', '279', '280', '42', '43', '44', '45', '46', '47'],
    n: ['20', '21', '22', '23', '24', '25', '46', '48', '49', '50', '51', '52'],
  },
  '42': {
    y: ['272', '273', '274', '275', '276', '277', '278', '279', '280', '42', '43', '44', '45', '46', '47'],
    n: ['20', '21', '22', '23', '24', '25', '46', '48', '49', '50', '51', '52'],
  },
  '43': {
    y: ['272', '273', '274', '275', '276', '277', '278', '279', '280', '42', '43', '44', '45', '46', '47'],
    n: ['20', '21', '22', '23', '24', '25', '46', '48', '49', '50', '51', '52'],
  },
  '44': {
    y: ['272', '273', '274', '275', '276', '277', '278', '279', '280', '42', '43', '44', '45', '46', '47'],
    n: ['20', '21', '22', '23', '24', '25', '46', '48', '49', '50', '51', '52'],
  },
  '45': {
    y: ['272', '273', '274', '275', '276', '277', '278', '279', '280', '42', '43', '44', '45', '46', '47'],
    n: ['20', '21', '22', '23', '24', '25', '46', '48', '49', '50', '51', '52'],
  },
  '46': {
    y: ['272', '273', '274', '275', '276', '277', '278', '279', '280', '42', '43', '44', '45', '46', '47'],
    n: ['20', '21', '22', '23', '24', '25', '46', '48', '49', '50', '51', '52'],
  },
  '47': {
    y: ['272', '273', '274', '275', '276', '277', '278', '279', '280', '42', '43', '44', '45', '46', '47'],
    n: ['20', '21', '22', '23', '24', '25', '46', '48', '49', '50', '51', '52'],
  },
  '48': {
    y: ['272', '273', '274', '275', '276', '277', '278', '279', '280', '42', '43', '44', '45', '46', '47'],
    n: ['20', '21', '22', '23', '24', '25', '46', '48', '49', '50', '51', '52'],
  },
  '49': {
    y: ['272', '273', '274', '275', '276', '277', '278', '279', '280', '42', '43', '44', '45', '46', '47'],
    n: ['20', '21', '22', '23', '24', '25', '46', '48', '49', '50', '51', '52'],
  },
  '50': {
    y: ['272', '273', '274', '275', '276', '277', '278', '279', '280', '42', '43', '44', '45', '46', '47'],
    n: ['20', '21', '22', '23', '24', '25', '46', '48', '49', '50', '51', '52'],
  },
  '51': {
    y: ['272', '273', '274', '275', '276', '277', '278', '279', '280', '281', '282', '283', '284', '285', '286'],
    n: ['99', '100', '101', '102', '103', '104', '105', '106', '108', '109', '110', '111'],
  },
  '52': {
    y: ['272', '273', '274', '275', '276', '277', '278', '279', '280', '281', '282', '283', '284', '285', '286'],
    n: ['99', '100', '101', '102', '103', '104', '105', '106', '108', '109', '110', '111'],
  },
  '53': {
    y: ['272', '273', '274', '275', '276', '277', '278', '279', '280', '42', '43', '44', '45', '46', '47'],
    n: ['20', '21', '22', '23', '24', '25', '53', '54', '55', '56', '58', '59'],
  },
  '54': {
    y: ['272', '273', '274', '275', '276', '277', '278', '279', '280', '42', '43', '44', '45', '46', '47'],
    n: ['20', '21', '22', '23', '24', '25', '53', '54', '55', '56', '58', '59'],
  },
  '55': {
    y: ['272', '273', '274', '275', '276', '277', '278', '279', '280', '42', '43', '44', '45', '46', '47'],
    n: ['20', '21', '22', '23', '24', '25', '53', '54', '55', '56', '58', '59'],
  },
  '56': {
    y: ['272', '273', '274', '275', '276', '277', '278', '279', '280', '42', '43', '44', '45', '46', '47'],
    n: ['20', '21', '22', '23', '24', '25', '53', '54', '55', '56', '58', '59'],
  },
  '57': {
    y: ['272', '273', '274', '275', '276', '277', '278', '279', '280', '42', '43', '44', '45', '46', '47'],
    n: ['20', '21', '22', '23', '24', '25', '53', '54', '55', '56', '58', '59'],
  },
  '58': {
    y: ['272', '273', '274', '275', '276', '277', '278', '279', '280', '42', '43', '44', '45', '46', '47'],
    n: ['20', '21', '22', '23', '24', '25', '53', '54', '55', '56', '58', '59'],
  },
  '59': {
    y: ['272', '273', '274', '275', '276', '277', '278', '279', '280', '42', '43', '44', '45', '46', '47'],
    n: ['20', '21', '22', '23', '24', '25', '53', '54', '55', '56', '58', '59'],
  },
  '60': {
    y: ['272', '273', '274', '275', '276', '277', '278', '279', '280', '42', '43', '44', '45', '46', '47'],
    n: ['20', '21', '22', '23', '24', '25', '53', '54', '55', '56', '58', '59'],
  },
  '61': {
    y: ['272', '273', '274', '275', '276', '277', '278', '279', '280', '42', '43', '44', '45', '46', '47'],
    n: ['20', '21', '22', '23', '24', '25', '53', '54', '55', '56', '58', '59'],
  },
  '62': {
    y: ['272', '273', '274', '275', '276', '277', '278', '279', '280', '42', '43', '44', '45', '46', '47'],
    n: ['20', '21', '22', '23', '24', '25', '53', '54', '55', '56', '58', '59'],
  },
  '63': {
    y: ['272', '273', '274', '275', '276', '277', '278', '279', '280', '42', '43', '44', '45', '46', '47'],
    n: ['20', '21', '22', '23', '24', '25', '53', '54', '55', '56', '58', '59'],
  },
  '64': {
    y: ['272', '273', '274', '275', '276', '277', '278', '279', '280', '42', '43', '44', '45', '46', '47'],
    n: ['20', '21', '22', '23', '24', '25', '53', '54', '55', '56', '58', '59'],
  },
  '65': {
    y: ['272', '273', '274', '275', '276', '277', '278', '279', '280', '42', '43', '44', '45', '46', '47'],
    n: ['20', '21', '22', '23', '24', '25', '53', '54', '55', '56', '58', '59'],
  },
  '66': {
    y: ['272', '273', '274', '275', '276', '277', '278', '279', '280', '42', '43', '44', '45', '46', '47'],
    n: ['20', '21', '22', '23', '24', '25', '53', '54', '55', '56', '58', '59'],
  },
  '67': {
    y: ['272', '273', '274', '275', '276', '277', '278', '279', '280', '42', '43', '44', '45', '46', '47'],
    n: ['20', '21', '22', '23', '24', '25', '53', '54', '55', '56', '58', '59'],
  },
  '68': {
    y: ['272', '273', '274', '275', '276', '277', '278', '279', '280', '42', '43', '44', '45', '46', '47'],
    n: ['20', '21', '22', '23', '24', '25', '53', '54', '55', '56', '58', '59'],
  },
  '69': {
    y: ['272', '273', '274', '275', '276', '277', '278', '279', '280', '42', '43', '44', '45', '46', '47'],
    n: ['20', '21', '22', '23', '24', '25', '53', '54', '55', '56', '58', '59'],
  },
  '70': {
    y: ['272', '273', '274', '275', '276', '277', '278', '279', '280', '42', '43', '44', '45', '46', '47'],
    n: ['20', '21', '22', '23', '24', '25', '53', '54', '55', '56', '58', '59'],
  },
  '71': {
    y: ['272', '273', '274', '275', '276', '277', '278', '279', '280', '42', '43', '44', '45', '46', '47'],
    n: ['20', '21', '22', '23', '24', '25', '53', '54', '55', '56', '58', '59'],
  },
  '72': {
    y: ['272', '273', '274', '275', '276', '277', '278', '279', '280', '42', '43', '44', '45', '46', '47'],
    n: ['20', '21', '22', '23', '24', '25', '53', '54', '55', '56', '58', '59'],
  },
  '73': {
    y: ['272', '273', '274', '275', '276', '277', '278', '279', '280', '42', '43', '44', '45', '46', '47'],
    n: ['20', '21', '22', '23', '24', '25', '53', '54', '55', '56', '58', '59'],
  },
  '74': {
    y: ['272', '273', '274', '275', '276', '277', '278', '279', '280', '42', '43', '44', '45', '46', '47'],
    n: ['20', '21', '22', '23', '24', '25', '53', '54', '55', '56', '58', '59'],
  },
  '75': {
    y: ['272', '273', '274', '275', '276', '277', '278', '279', '280', '42', '43', '44', '45', '46', '47'],
    n: ['20', '21', '22', '23', '24', '25', '53', '54', '55', '56', '58', '59'],
  },
  '76': {
    y: ['272', '273', '274', '275', '276', '277', '278', '279', '280', '42', '43', '44', '45', '46', '47'],
    n: ['20', '21', '22', '23', '24', '25', '53', '54', '55', '56', '58', '59'],
  },
  '77': {
    y: ['272', '273', '274', '275', '276', '277', '278', '279', '280', '42', '43', '44', '45', '46', '47'],
    n: ['20', '21', '22', '23', '24', '25', '53', '54', '55', '56', '58', '59'],
  },
  '78': {
    y: ['272', '273', '274', '275', '276', '277', '278', '279', '280', '42', '43', '44', '45', '46', '47'],
    n: ['20', '21', '22', '23', '24', '25', '53', '54', '55', '56', '58', '59'],
  },
  '79': {
    y: ['272', '273', '274', '275', '276', '277', '278', '279', '280', '42', '43', '44', '45', '46', '47'],
    n: ['20', '21', '22', '23', '24', '25', '53', '54', '55', '56', '58', '59'],
  },
  '80': {
    y: ['272', '273', '274', '275', '276', '277', '278', '279', '280', '42', '43', '44', '45', '46', '47'],
    n: ['20', '21', '22', '23', '24', '25', '53', '54', '55', '56', '58', '59'],
  },
  '81': {
    y: ['272', '273', '274', '275', '276', '277', '278', '279', '280', '42', '43', '44', '45', '46', '47'],
    n: ['20', '21', '22', '23', '24', '25', '53', '54', '55', '56', '58', '59'],
  },
  '82': {
    y: ['272', '273', '274', '275', '276', '277', '278', '279', '280', '42', '43', '44', '45', '46', '47'],
    n: ['20', '21', '22', '23', '24', '25', '53', '54', '55', '56', '58', '59'],
  },
  '83': {
    y: ['272', '273', '274', '275', '276', '277', '278', '279', '280', '42', '43', '44', '45', '46', '47'],
    n: ['20', '21', '22', '23', '24', '25', '53', '54', '55', '56', '58', '59'],
  },
  '84': {
    y: ['272', '273', '274', '275', '276', '277', '278', '279', '280', '42', '43', '44', '45', '46', '47'],
    n: ['20', '21', '22', '23', '24', '25', '53', '54', '55', '56', '58', '59'],
  },
  '85': {
    y: ['272', '273', '274', '275', '276', '277', '278', '279', '280', '42', '43', '44', '45', '46', '47'],
    n: ['20', '21', '22', '23', '24', '25', '53', '54', '55', '56', '58', '59'],
  },
  '86': {
    y: ['272', '273', '274', '275', '276', '277', '278', '279', '280', '42', '43', '44', '45', '46', '47'],
    n: ['20', '21', '22', '23', '24', '25', '53', '54', '55', '56', '58', '59'],
  },
  '87': {
    y: ['272', '273', '274', '275', '276', '277', '278', '279', '280', '42', '43', '44', '45', '46', '47'],
    n: ['20', '21', '22', '23', '24', '25', '53', '54', '55', '56', '58', '59'],
  },
  '88': {
    y: ['272', '273', '274', '275', '276', '277', '278', '279', '280', '42', '43', '44', '45', '46', '47'],
    n: ['20', '21', '22', '23', '24', '25', '53', '54', '55', '56', '58', '59'],
  },
  '89': {
    y: ['272', '273', '274', '275', '276', '277', '278', '279', '280', '42', '43', '44', '45', '46', '47'],
    n: ['20', '21', '22', '23', '24', '25', '53', '54', '55', '56', '58', '59'],
  },
  '90': {
    y: ['272', '273', '274', '275', '276', '277', '278', '279', '280', '42', '43', '44', '45', '46', '47'],
    n: ['20', '21', '22', '23', '24', '25', '53', '54', '55', '56', '58', '59'],
  },
  '91': {
    y: ['272', '273', '274', '275', '276', '277', '278', '279', '280', '42', '43', '44', '45', '46', '47'],
    n: ['20', '21', '22', '23', '24', '25', '53', '54', '55', '56', '58', '59'],
  },
  '92': {
    y: ['272', '273', '274', '275', '276', '277', '278', '279', '280', '42', '43', '44', '45', '46', '47'],
    n: ['20', '21', '22', '23', '24', '25', '53', '54', '55', '56', '58', '59'],
  },
  '93': {
    y: ['272', '273', '274', '275', '276', '277', '278', '279', '280', '42', '43', '44', '45', '46', '47'],
    n: ['20', '21', '22', '23', '24', '25', '53', '54', '55', '56', '58', '59'],
  },
  '94': {
    y: ['272', '273', '274', '275', '276', '277', '278', '279', '280', '42', '43', '44', '45', '46', '47'],
    n: ['20', '21', '22', '23', '24', '25', '53', '54', '55', '56', '58', '59'],
  },
  '95': {
    y: ['272', '273', '274', '275', '276', '277', '278', '279', '280', '42', '43', '44', '45', '46', '47'],
    n: ['20', '21', '22', '23', '24', '25', '53', '54', '55', '56', '58', '59'],
  },
  '96': {
    y: ['272', '273', '274', '275', '276', '277', '278', '279', '280', '42', '43', '44', '45', '46', '47'],
    n: ['20', '21', '22', '23', '24', '25', '53', '54', '55', '56', '58', '59'],
  },
  '97': {
    y: ['272', '273', '274', '275', '276', '277', '278', '279', '280', '42', '43', '44', '45', '46', '47'],
    n: ['20', '21', '22', '23', '24', '25', '53', '54', '55', '56', '58', '59'],
  },
  '98': {
    y: ['272', '273', '274', '275', '276', '277', '278', '279', '280', '42', '43', '44', '45', '46', '47'],
    n: ['20', '21', '22', '23', '24', '25', '53', '54', '55', '56', '58', '59'],
  },
  '99': {
    y: ['272', '273', '274', '275', '276', '277', '278', '279', '280', '42', '43', '44', '45', '46', '47'],
    n: ['20', '21', '22', '23', '24', '25', '53', '54', '55', '56', '58', '59'],
  },
  '100': {
    y: ['272', '273', '274', '275', '276', '277', '278', '279', '280', '42', '43', '44', '45', '46', '47'],
    n: ['20', '21', '22', '23', '24', '25', '53', '54', '55', '56', '58', '59'],
  },
};

/**
 * German Go Fish Levels - Scaffolding progression from basic to advanced
 * Every 5th level is a challenge level and should be empty
 * 2-3 responses per request type for optimal learning
 */
export const germanGFLevels: GFLevels = {
  // FOUNDATION LEVELS (1-4): Vocabulary and basic present tense

  // Level 1: Pure vocabulary introduction - empty request
  '1': {
    '1': { y: ['1', '2', '3'], n: ['1', '2'] },
  },

  // Level 2: Basic direct statement - "Ich will" (I want)
  '2': {
    '2': { y: ['24', '25', '26'], n: ['13', '14'] },
  },

  // Level 3: Simple present tense question - "Hast du" (Do you have)
  '3': {
    '3': { y: ['15', '16', '17'], n: ['13', '14', '15'] },
  },

  // Level 4: Polite request introduction - "Ich möchte" (I would like)
  '4': {
    '4': { y: ['42', '43', '44'], n: ['20', '21', '22'] },
  },

  // Level 5: Challenge level - empty
  '5': {},

  // MODAL VERB INTRODUCTION (6-9): Building on vocabulary with modal constructions

  // Level 6: First modal verb - "Kann ich haben?" (Can I have?)
  '6': {
    '11': { y: ['87', '88', '89'], n: ['85', '86', '88'] },
  },

  // Level 7: Conditional politeness - "Könnte ich haben?" (Could I have?)
  '7': {
    '12': { y: ['96', '97', '98'], n: ['85', '86', '88'] },
  },

  // Level 8: Imperative form - "Gib mir" (Give me) + recycling modal
  '8': {
    '6': { y: ['1', '6', '12'], n: ['85', '86'] },
    '11': { y: ['87', '88'], n: ['85', '86'] },
  },

  // Level 9: Need expressions - "Ich brauche" (I need) + recycling
  '9': {
    '7': { y: ['24', '25', '26'], n: ['13', '14', '15'] },
    '3': { y: ['15', '16'], n: ['13', '14'] },
  },

  // Level 10: Challenge level - empty
  '10': {},

  // POLITE CONSTRUCTIONS (11-14): Advanced politeness and conditionals

  // Level 11: Conditional need - "Ich bräuchte" (I would need)
  '11': {
    '8': { y: ['42', '43', '44'], n: ['20', '21', '22'] },
  },

  // Level 12: Polite preference - "Ich hätte gerne" (I would like to have)
  '12': {
    '9': { y: ['51', '52', '53'], n: ['20', '21', '22'] },
  },

  // Level 13: Question with giving - "Gibst du mir" (Will you give me) + recycling
  '13': {
    '5': { y: ['69', '70', '71'], n: ['60', '61', '62'] },
    '8': { y: ['42', '43'], n: ['20', '21'] },
  },

  // Level 14: Permission request - "Darf ich haben?" (May I have?) + recycling
  '14': {
    '18': { y: ['87', '88', '89'], n: ['85', '86', '88'] },
    '9': { y: ['51', '52'], n: ['20', '21'] },
  },

  // Level 15: Challenge level - empty
  '15': {},

  // FORMALITY PATTERNS (16-19): Du/Sie distinctions and complex politeness

  // Level 16: Formal modal - "Können Sie mir geben?" (Can you give me - formal)
  '16': {
    '21': { y: ['69', '70', '71'], n: ['60', '61', '62'] },
  },

  // Level 17: Formal conditional - "Könnten Sie mir geben?" (Could you give me - formal)
  '17': {
    '22': { y: ['78', '79', '80'], n: ['66', '68', '69'] },
  },

  // Level 18: Contextual requests - "Kann ich bekommen falls du eine hast?" + recycling
  '18': {
    '14': { y: ['15', '16', '17'], n: ['13', '14', '15'] },
    '21': { y: ['69', '70'], n: ['60', '61'] },
  },

  // Level 19: Advanced politeness - "Dürfte ich haben?" (Might I have?) + recycling
  '19': {
    '19': { y: ['96', '97', '98'], n: ['85', '86', '88'] },
    '17': { y: ['236', '237'], n: ['73', '74'] },
  },

  // Level 20: Challenge level - empty
  '20': {},

  // SUBJUNCTIVE AND HYPOTHETICAL (21-24): Advanced German constructions

  // Level 21: Subjunctive II - "Hätten Sie" (Would you have - formal)
  '21': {
    '41': { y: ['272', '273', '274'], n: ['20', '21', '22'] },
  },

  // Level 22: Informal subjunctive - "Hättest du" (Would you have - informal)
  '22': {
    '42': { y: ['272', '273', '274'], n: ['20', '21', '22'] },
  },

  // Level 23: Conditional with context - "Falls Sie haben sollten" + recycling
  '23': {
    '53': { y: ['15', '16', '17'], n: ['13', '14', '15'] },
    '41': { y: ['272', '273'], n: ['20', '21'] },
  },

  // Level 24: Gratitude conditional - "Ich wäre Ihnen dankbar" + recycling
  '24': {
    '51': { y: ['272', '273', '274'], n: ['99', '100', '101'] },
    '42': { y: ['272', '273'], n: ['20', '21'] },
  },

  // Level 25: Challenge level - empty
  '25': {},

  // MASTER LEVEL (26-29): Idiomatic and sophisticated expressions

  // Level 26: Contextual giving - "Gibst du mir falls du eine hast?" + advanced recycling
  '26': {
    '26': { y: ['15', '16', '17'], n: ['13', '14', '15'] },
    '51': { y: ['272', '273'], n: ['99', '100'] },
  },

  // Level 27: Permission with politeness - "Lässt du mich bitte haben?" + recycling
  '27': {
    '27': { y: ['132', '133', '134'], n: ['112', '113', '114'] },
    '53': { y: ['15', '16'], n: ['13', '14'] },
  },

  // Level 28: Advanced need expressions - "Ich könnte noch gebrauchen" + recycling
  '28': {
    '32': { y: ['24', '25', '26'], n: ['13', '14', '15'] },
    '27': { y: ['132', '133'], n: ['112', '113'] },
  },

  // Level 29: Master level - Complex formal request + multiple recycling
  '29': {
    '71': { y: ['96', '97', '98'], n: ['145', '146', '148'] },
    '32': { y: ['24', '25'], n: ['13', '14'] },
    '51': { y: ['272', '273'], n: ['99', '100'] },
  },

  // Level 30: Challenge level - empty
  '30': {},
};
