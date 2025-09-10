import { GFLevels, GFReqResMap, IResponses, Requests } from '@/src/ts/types/GoFish';
import { enQP, enQPost, enSP, enSPost, nullPost, qPost, sPost } from '../sentenceEnders';

/**
 * English Go Fish Requests - Progressive complexity from basic to advanced
 * Follows English grammar rules: cases, formality levels, modal verbs, conditional statements, hypothetical questions, direct appeals, hedging, indirect expressions of need, suggestions, pseudo-questions, assertions, declarations of intent, very polite and formal requests, strategic and game-oriented requests, expressions of urgency, complex conditional statements, hypothetical questions, direct appeals, speculative requests, exchange proposals
 */
export const englishReq: Requests = {
  '1': { pre: { N: '' }, post: enQPost },
  '2': { pre: { N: 'I want' }, post: enSPost },
  '3': { pre: { N: 'I would like' }, post: enSPost },
  '4': { pre: { N: 'Do you have' }, post: qPost },
  '5': { pre: { N: 'Can I have' }, post: enQPost },
  '6': { pre: { N: 'Give me' }, post: enSPost },
  '7': { pre: { N: 'Can you give me' }, post: enQPost },
  '8': { pre: { N: 'Pass me' }, post: enSPost },
  '9': { pre: { N: 'Can you pass me' }, post: enQPost },
  '10': { pre: { N: 'Hand me' }, post: enSPost },
  '11': { pre: { N: 'Can you hand me' }, post: enQPost },
  '12': { pre: { N: 'If you have' }, post: { N: [', then give it to me.', ', then give it to me, please.', ', then please give it to me.'] } },
  '13': { pre: { N: 'If you have' }, post: { N: [', then let me have it.', ', then let me have it, please.', ', then please let me have it.'] } },
  '14': { pre: { N: 'I need' }, post: { N: ['to make a pair.', 'to make a pair, please.'] } },
  '15': { pre: { N: 'I need' }, post: { N: ['to get a pair.', 'to get a pair, please.'] } },
  '16': { pre: { N: 'I need to get' }, post: { N: ['to make a pair.', 'to make a pair, please.'] } },
  '17': { pre: { N: 'See if you have' }, post: { N: [...enSP, 'for me.', 'for me, please.'] } },
  '18': { pre: { N: "Let's see if you have" }, post: { N: [...enSP, 'for me.', 'for me, please.'] } },
  '19': { pre: { N: 'Can you see if you have' }, post: { N: [...enQP, 'for me?', 'for me, please?'] } },
  '20': { pre: { N: "See if you've got" }, post: { N: [...enSP, 'for me.', 'for me, please.'] } },
  '21': { pre: { N: "Let's see if you've got" }, post: { N: [...enSP, 'for me.', 'for me, please.'] } },
  '22': { pre: { N: "Can you see if you've got" }, post: { N: [...enQP, 'for me?', 'for me, please?'] } },
  '23': { pre: { N: '' }, post: { N: ['would be great.', 'would be great, thanks.'] } },
  '24': { pre: { N: '' }, post: { N: ['would do the trick.'] } },
  '25': { pre: { N: 'Maybe you have' }, post: qPost },
  '26': { pre: { N: 'You have' }, post: { N: [', right?', ', correct?', 'for me, right?', 'for me, correct?', "don't you?", "for me, don't you?"] } },
  '27': { pre: { N: "You've got" }, post: { N: [', right?', ', correct?', 'for me, right?', 'for me, correct?', "don't you?", "for me, don't you?"] } },
  '28': { pre: { N: "I'm pretty sure that you have" }, post: { N: ['.', 'for me.'] } },
  '29': { pre: { N: "I'm pretty sure that you've got" }, post: { N: ['.', 'for me.'] } },
  '30': { pre: { N: 'I think you have' }, post: sPost },
  '31': { pre: { N: "I think you've got" }, post: sPost },
  '32': { pre: { N: 'I believe you have' }, post: sPost },
  '33': { pre: { N: "I believe you've got" }, post: sPost },
  '34': { pre: { N: 'Let me have' }, post: enSPost },
  '35': { pre: { N: 'Let me get' }, post: enSPost },
  '36': { pre: { N: 'Can I get' }, post: enQPost },
  '37': { pre: { N: 'I am looking for' }, post: sPost },
  '38': { pre: { N: 'I was looking for' }, post: sPost },
  '39': { pre: { N: 'I am searching for' }, post: sPost },
  '40': { pre: { N: 'I am trying to find' }, post: sPost },
  '41': { pre: { N: 'I need to find' }, post: sPost },
  '42': { pre: { N: "I'll take" }, post: { N: ['.', 'from you'] } },

  // More complex and polite requests
  '43': { pre: { N: 'Would you mind if I take' }, post: enQPost },
  '44': { pre: { N: 'Would it be possible to get' }, post: enQPost },
  '45': { pre: { N: 'I was wondering if you have' }, post: qPost },
  '46': { pre: { N: 'I was hoping you might have' }, post: sPost },
  '47': { pre: { N: 'Do you happen to have' }, post: qPost },
  '48': { pre: { N: 'By any chance, do you have' }, post: qPost },
  '49': { pre: { N: 'Could I possibly have' }, post: enQPost },
  '50': { pre: { N: 'Would you be willing to share' }, post: enQPost },

  // Conditional and hypothesis-based requests
  '51': { pre: { N: 'If you could spare' }, post: { N: [', I would appreciate it.', ', that would be great.'] } },
  '52': { pre: { N: 'In case you have' }, post: { N: [', I would like to have it.', ', could I have it?'] } },
  '53': { pre: { N: 'Assuming you have' }, post: { N: [', would you give it to me?', ', I would like it.'] } },
  '54': { pre: { N: 'On the off chance you have' }, post: { N: [', may I have it?', ', could you pass it to me?'] } },

  // Hedging and indirect expressions of need
  '55': { pre: { N: 'I could really use' }, post: { N: ['right now.', 'for my collection.'] } },
  '56': { pre: { N: "I'm in need of" }, post: { N: ['to complete my set.', 'at the moment.'] } },
  '57': { pre: { N: 'It would help me a lot if you have' }, post: sPost },
  '58': { pre: { N: 'I would be grateful if you could give me' }, post: sPost },

  // Suggestions and pseudo-questions
  '59': { pre: { N: 'How about giving me' }, post: qPost },
  '60': { pre: { N: 'What do you say to lending me' }, post: qPost },
  '61': { pre: { N: 'Perhaps you could spare' }, post: qPost },
  '62': { pre: { N: 'Maybe you would consider sharing' }, post: qPost },

  // Assertions and declarations of intent
  '63': { pre: { N: "I'm going to ask for" }, post: sPost },
  '64': { pre: { N: 'My next request is for' }, post: sPost },
  '65': { pre: { N: "I'm certain you must have" }, post: sPost },
  '66': { pre: { N: 'I suspect you might be holding' }, post: sPost },

  // Very polite and formal requests
  '67': { pre: { N: 'Would you be so kind as to provide me with' }, post: enQPost },
  '68': { pre: { N: 'I would be most appreciative if you could share' }, post: { N: ['with me.'] } },
  '69': { pre: { N: 'If it would not be too much trouble, could I have' }, post: enQPost },
  '70': { pre: { N: 'At your convenience, might I request' }, post: enQPost },

  // Strategic and game-oriented requests
  '71': { pre: { N: 'For my winning strategy, I need' }, post: sPost },
  '72': { pre: { N: 'To complete my pair, I require' }, post: sPost },
  '73': { pre: { N: 'My game plan depends on getting' }, post: sPost },
  '74': { pre: { N: 'For my next move, I need you to give me' }, post: sPost },

  // Expressions of urgency
  '75': { pre: { N: 'I urgently need' }, post: { N: ['to win this game.', 'right away.'] } },
  '76': { pre: { N: "I can't proceed without" }, post: { N: ['from you.', 'in my hand.'] } },
  '77': { pre: { N: "I'm desperate for" }, post: { N: ['to complete my strategy.'] } },
  '78': { pre: { N: 'Time is running out, so I need' }, post: { N: ['quickly.', 'now.'] } },

  // Complex conditional statements
  '79': { pre: { N: 'Should you happen to possess' }, post: { N: [', I would be grateful to receive it.'] } },
  '80': { pre: { N: 'In the event that you are holding' }, post: { N: [', I would appreciate it being transferred to me.'] } },

  // Hypothetical questions
  '81': { pre: { N: 'What if I asked you for' }, post: qPost },
  '82': { pre: { N: 'How would you respond if I requested' }, post: qPost },

  // Direct appeals
  '83': { pre: { N: 'Please tell me if you have' }, post: sPost },
  '84': { pre: { N: 'I really need to know if you have' }, post: sPost },

  // Rhetorical questions
  '85': { pre: { N: "You wouldn't happen to have" }, post: { N: [', would you?'] } },
  '86': { pre: { N: 'Is there any possibility you have' }, post: qPost },

  // Speculative requests
  '87': { pre: { N: 'If I were to guess what you have, I would say' }, post: sPost },
  '88': { pre: { N: 'I have a feeling you might be holding' }, post: sPost },

  // Exchange proposals
  '89': { pre: { N: 'Would you be willing to part with' }, post: enQPost },
  '90': { pre: { N: 'How about you surrender' }, post: { N: ['?', 'to me?'] } },
};

export const englishRes: IResponses = {
  y: {
    '1': { addItem: false, pre: { N: 'Yes' }, post: nullPost },
    '2': { addItem: false, pre: { N: 'OK' }, post: nullPost },
    '3': { addItem: false, pre: { N: 'Sure' }, post: sPost },
    '4': { addItem: false, pre: { N: 'Of course' }, post: { N: ['!'] } },
    '5': { addItem: false, pre: { N: 'I will' }, post: { N: ['!'] } },
    '6': { addItem: false, pre: { N: 'No problem' }, post: sPost },
    '7': { addItem: false, pre: { N: 'I do' }, post: sPost },
    '8': { addItem: false, pre: { N: 'Yes, I do' }, post: sPost },
    '9': { addItem: false, pre: { N: 'I have one' }, post: sPost },
    '10': { addItem: false, pre: { N: 'Yes, I have one' }, post: sPost },
    '11': { addItem: false, pre: { N: 'Ok, I have one' }, post: sPost },
    '12': { addItem: false, pre: { N: 'You can have one' }, post: sPost },
    '13': { addItem: false, pre: { N: 'Yes, you can have one' }, post: sPost },
    '14': { addItem: false, pre: { N: 'Ok, you can have one' }, post: sPost },
    '15': { addItem: true, pre: { N: 'I have' }, post: sPost },
    '16': { addItem: true, pre: { N: 'Yes, I have' }, post: sPost },
    '17': { addItem: true, pre: { N: 'Ok, I have' }, post: sPost },
    '18': { addItem: true, pre: { N: 'You can have' }, post: sPost },
    '19': { addItem: true, pre: { N: 'Yes, you can have' }, post: sPost },
    '20': { addItem: true, pre: { N: 'Ok, you can have' }, post: sPost },
    '21': { addItem: true, pre: { N: 'Here is' }, post: sPost },
    '22': { addItem: true, pre: { N: 'Yes, here is' }, post: sPost },
    '23': { addItem: true, pre: { N: 'OK, here is' }, post: sPost },
    '24': { addItem: true, pre: { N: "Here's" }, post: sPost },
    '25': { addItem: true, pre: { N: "Yes, here's" }, post: sPost },
    '26': { addItem: true, pre: { N: "Ok, here's" }, post: sPost },
    '27': { addItem: false, pre: { N: 'Here it is' }, post: sPost },
    '28': { addItem: false, pre: { N: 'Yes, here it is' }, post: sPost },
    '29': { addItem: false, pre: { N: 'Ok, here it is' }, post: sPost },
    '30': { addItem: false, pre: { N: 'Here you go' }, post: sPost },
    '31': { addItem: false, pre: { N: 'Yes, here you go' }, post: sPost },
    '32': { addItem: false, pre: { N: 'Ok, here you go' }, post: sPost },
    '33': { addItem: false, pre: { N: 'You can' }, post: sPost },
    '34': { addItem: false, pre: { N: 'Yes, you can' }, post: sPost },
    '35': { addItem: false, pre: { N: 'I can' }, post: sPost },
    '36': { addItem: false, pre: { N: 'I can help you' }, post: { N: ['.', 'with that.'] } },
    '37': { addItem: false, pre: { N: 'Yes, I can' }, post: sPost },
    '38': { addItem: false, pre: { N: 'This will help you' }, post: sPost },
    '39': { addItem: false, pre: { N: 'I can give you one' }, post: sPost },
    '40': { addItem: false, pre: { N: 'Yes, I can give you one' }, post: sPost },
    '41': { addItem: false, pre: { N: 'Ok, I can give you one' }, post: sPost },
    '42': { addItem: true, pre: { N: 'I can give you' }, post: sPost },
    '43': { addItem: true, pre: { N: 'Ok, I can give you' }, post: sPost },
    '44': { addItem: true, pre: { N: 'Yes, I can give you' }, post: sPost },
    '45': { addItem: false, pre: { N: 'I have something to help you' }, post: sPost },
    '46': { addItem: false, pre: { N: 'I have something that can help you' }, post: sPost },
    '47': { addItem: false, pre: { N: 'I have something that will help you' }, post: sPost },
    '48': { addItem: false, pre: { N: 'I have it' }, post: sPost },
    '49': { addItem: false, pre: { N: 'Yes, I have it' }, post: sPost },
    '50': { addItem: false, pre: { N: 'Ok, I have it' }, post: sPost },
    '51': { addItem: false, pre: { N: 'You can have it' }, post: sPost },
    '52': { addItem: false, pre: { N: 'Yes, you can have it' }, post: sPost },
    '53': { addItem: false, pre: { N: 'Ok, you can have it' }, post: sPost },
    '54': { addItem: false, pre: { N: 'I can help you with it' }, post: sPost },
    '55': { addItem: false, pre: { N: 'Yes, I can help you with it' }, post: sPost },
    '56': { addItem: false, pre: { N: 'Ok, I can help you with it' }, post: sPost },
    '57': { addItem: false, pre: { N: 'I can give it to you' }, post: sPost },
    '58': { addItem: false, pre: { N: 'Yes, I can give it to you' }, post: sPost },
    '59': { addItem: false, pre: { N: 'Ok, I can give it to you' }, post: sPost },
    '60': { addItem: true, pre: { N: 'I can give' }, post: { N: ['to you.'] } },
    '61': { addItem: true, pre: { N: 'Yes, I can give' }, post: { N: ['to you.'] } },
    '62': { addItem: true, pre: { N: 'Ok, I can give' }, post: { N: ['to you.'] } },
    '63': { addItem: false, pre: { N: 'Take it' }, post: sPost },
    '64': { addItem: false, pre: { N: 'Ok, take it' }, post: sPost },
    '65': { addItem: false, pre: { N: 'Yes, take it' }, post: sPost },
    '66': { addItem: false, pre: { N: 'Here, take' }, post: { N: ['it.', 'this.'] } },
    '67': { addItem: false, pre: { N: 'Not at all' }, post: sPost },
    '68': { addItem: false, pre: { N: 'Be my guest' }, post: sPost },
    '69': { addItem: false, pre: { N: "I'd be happy to" }, post: sPost },
  },
  n: {
    '1': { addItem: false, pre: { N: 'No' }, post: nullPost },
    '2': { addItem: false, pre: { N: 'Sorry' }, post: nullPost },
    '3': { addItem: false, pre: { N: 'Sorry, no' }, post: sPost },
    '4': { addItem: false, pre: { N: 'I do not' }, post: sPost },
    '5': { addItem: false, pre: { N: "I don't" }, post: sPost },
    '6': { addItem: false, pre: { N: "No, I don't" }, post: sPost },
    '7': { addItem: false, pre: { N: 'No, I do not' }, post: sPost },
    '8': { addItem: false, pre: { N: "Sorry, I don't" }, post: sPost },
    '9': { addItem: false, pre: { N: 'Sorry, I do not' }, post: sPost },
    '10': { addItem: true, pre: { N: "I don't have" }, post: sPost },
    '11': { addItem: true, pre: { N: "No, I don't have" }, post: sPost },
    '12': { addItem: true, pre: { N: "Sorry, I don't have" }, post: sPost },
    '13': { addItem: false, pre: { N: "I don't have one" }, post: sPost },
    '14': { addItem: false, pre: { N: "No, I don't have one" }, post: sPost },
    '15': { addItem: false, pre: { N: "Sorry, I don't have one" }, post: sPost },
    '16': { addItem: false, pre: { N: "I don't have any" }, post: sPost },
    '17': { addItem: false, pre: { N: "No, I don't have any" }, post: sPost },
    '18': { addItem: false, pre: { N: "Sorry, I don't have any" }, post: sPost },
    '19': { addItem: false, pre: { N: "You can't" }, post: sPost },
    '20': { addItem: false, pre: { N: 'You cannot' }, post: sPost },
    '21': { addItem: false, pre: { N: "No, you can't" }, post: sPost },
    '22': { addItem: false, pre: { N: 'No, you cannot' }, post: sPost },
    '23': { addItem: false, pre: { N: "Sorry, you can't" }, post: sPost },
    '24': { addItem: false, pre: { N: 'Sorry, you cannot' }, post: sPost },
    '25': { addItem: true, pre: { N: "You can't have" }, post: sPost },
    '26': { addItem: true, pre: { N: "No, you can't have" }, post: sPost },
    '27': { addItem: true, pre: { N: "Sorry, you can't have" }, post: sPost },
    '28': { addItem: false, pre: { N: "You can't have one" }, post: sPost },
    '29': { addItem: false, pre: { N: "No, you can't have one" }, post: sPost },
    '30': { addItem: false, pre: { N: "Sorry, you can't have one" }, post: sPost },
    '31': { addItem: false, pre: { N: "You can't have any" }, post: sPost },
    '32': { addItem: false, pre: { N: "No, you can't have any" }, post: sPost },
    '33': { addItem: false, pre: { N: "Sorry, you can't have any" }, post: sPost },
    '34': { addItem: false, pre: { N: "I can't" }, post: sPost },
    '35': { addItem: false, pre: { N: 'I cannot' }, post: sPost },
    '36': { addItem: false, pre: { N: "No, I can't " }, post: sPost },
    '37': { addItem: false, pre: { N: 'No, I cannot' }, post: sPost },
    '38': { addItem: false, pre: { N: "Sorry, I can't" }, post: sPost },
    '39': { addItem: false, pre: { N: 'Sorry, I cannot' }, post: sPost },
    '40': { addItem: true, pre: { N: "I can't give you" }, post: sPost },
    '41': { addItem: true, pre: { N: "No, I can't give you" }, post: sPost },
    '42': { addItem: true, pre: { N: "Sorry, I can't give you" }, post: sPost },
    '43': { addItem: false, pre: { N: "I can't give you one" }, post: sPost },
    '44': { addItem: false, pre: { N: "No, I can't give you one" }, post: sPost },
    '45': { addItem: false, pre: { N: "Sorry, I can't give you one" }, post: sPost },
    '46': { addItem: false, pre: { N: "I can't give you any" }, post: sPost },
    '47': { addItem: false, pre: { N: "No, I can't give you any" }, post: sPost },
    '48': { addItem: false, pre: { N: "Sorry, I can't give you any" }, post: sPost },
    '49': { addItem: false, pre: { N: "I can't help you" }, post: sPost },
    '50': { addItem: false, pre: { N: "No, I can't help you" }, post: sPost },
    '51': { addItem: false, pre: { N: "Sorry, I can't help you" }, post: sPost },
    '52': { addItem: false, pre: { N: "I can't help you with that" }, post: sPost },
    '53': { addItem: false, pre: { N: "No, I can't help you with that" }, post: sPost },
    '54': { addItem: false, pre: { N: "Sorry, I can't help you with that" }, post: sPost },
    '55': { addItem: false, pre: { N: "I can't help you right now" }, post: sPost },
    '56': { addItem: false, pre: { N: "No, I can't help you right now" }, post: sPost },
    '57': { addItem: false, pre: { N: "Sorry, I can't help you right now" }, post: sPost },
    '58': { addItem: false, pre: { N: "I can't, because I don't have" }, post: sPost },
    '59': { addItem: false, pre: { N: "No, I can't, because I don't have" }, post: sPost },
    '60': { addItem: false, pre: { N: 'If I could help you, then I would' }, post: sPost },
    '61': { addItem: false, pre: { N: "I don't have anything that will help you" }, post: sPost },
    '62': { addItem: false, pre: { N: "Sorry, I don't have anything that will help you" }, post: sPost },
    '63': { addItem: false, pre: { N: "That's not going to happen" }, post: sPost },
    '64': { addItem: false, pre: { N: "Sorry, that's not going to happen" }, post: sPost },
    '65': { addItem: true, pre: { N: "I can't, because I don't have" }, post: sPost },
    '66': { addItem: false, pre: { N: "I can't, because I don't have any" }, post: sPost },
    '67': { addItem: false, pre: { N: "I can't, because I don't have one" }, post: sPost },
    '68': { addItem: false, pre: { N: 'I would if I could' }, post: sPost },
    '69': { addItem: false, pre: { N: "I don't have it" }, post: sPost },
    '70': { addItem: false, pre: { N: "No, I don't have it" }, post: sPost },
    '71': { addItem: false, pre: { N: "Sorry, I don't have it" }, post: sPost },
    '72': { addItem: false, pre: { N: "You can't have it" }, post: sPost },
    '73': { addItem: false, pre: { N: "No, you can't have it" }, post: sPost },
    '74': { addItem: false, pre: { N: 'Sorry, you can have it' }, post: sPost },
    '75': { addItem: false, pre: { N: "I can't help you with it" }, post: sPost },
    '76': { addItem: false, pre: { N: "No, I can't help you with it" }, post: sPost },
    '77': { addItem: false, pre: { N: "Sorry, I can't help you with it" }, post: sPost },
    '78': { addItem: false, pre: { N: "I can't give it to you" }, post: sPost },
    '79': { addItem: false, pre: { N: "No, I can't give it to you" }, post: sPost },
    '80': { addItem: false, pre: { N: "Sorry, I can't give it to you" }, post: sPost },
    '81': { addItem: false, pre: { N: "I can't give you one" }, post: sPost },
    '82': { addItem: false, pre: { N: "No, I can't give you one" }, post: sPost },
    '83': { addItem: false, pre: { N: "Sorry, I can't give you one" }, post: sPost },
    '84': { addItem: false, pre: { N: "I'm afraid I can't do that" }, post: sPost },
    '85': { addItem: false, pre: { N: "I'd rather not" }, post: sPost },
    '86': { addItem: false, pre: { N: 'Sorry, I need it' }, post: sPost },
  },
};

/** This a map of Request keys to all their valid Response keys */
export const englishGFReqResMap: GFReqResMap = {
  // Plain request
  '1': { y: ['1', '3', '4', '6'], n: ['1', '2', '3'] },

  // "I want"
  '2': { y: ['15', '16', '17', '21', '22', '23', '24', '25', '26', '30'], n: ['10', '11', '12', '13', '14', '15'] },

  // "I would like"
  '3': { y: ['15', '16', '17', '18', '19', '20', '21', '22', '23'], n: ['10', '11', '12', '13', '14', '15'] },

  // "Do you have"
  '4': { y: ['7', '8', '9', '10', '11', '15', '16', '17'], n: ['4', '5', '6', '7', '8', '9', '10', '11', '12'] },

  // "Can I have"
  '5': { y: ['12', '13', '14', '33', '34', '51', '52', '53'], n: ['19', '20', '21', '22', '23', '24', '28', '29', '30'] },

  // "Give me"
  '6': { y: ['21', '22', '23', '24', '25', '26', '30', '63', '64', '65'], n: ['10', '11', '12', '40', '41', '42'] },

  // "Can you give me"
  '7': { y: ['35', '36', '37', '39', '40', '41', '42', '43', '44'], n: ['34', '35', '36', '37', '38', '39', '40', '41', '42'] },

  // "Pass me"
  '8': { y: ['21', '22', '23', '24', '25', '26', '30', '31', '32'], n: ['10', '11', '12', '13', '14', '15'] },

  // "Can you pass me"
  '9': { y: ['36', '37', '42', '43', '44', '57', '58', '59'], n: ['40', '41', '42', '43', '44', '45'] },

  // "Hand me"
  '10': { y: ['21', '22', '23', '24', '25', '26', '30', '31', '32'], n: ['10', '11', '12', '13', '14', '15'] },

  // "Can you hand me"
  '11': { y: ['36', '37', '42', '43', '44', '57', '58', '59'], n: ['40', '41', '42', '43', '44', '45'] },

  // "If you have...then give it to me"
  '12': { y: ['1', '2', '3', '15', '16', '17', '48', '49', '50'], n: ['58', '65', '69', '70', '71'] },

  // "If you have...then let me have it"
  '13': { y: ['1', '2', '3', '15', '16', '17', '48', '49', '50'], n: ['58', '65', '69', '70', '71'] },

  // "I need...to make a pair"
  '14': { y: ['36', '37', '38', '42', '43', '44', '45', '46', '47'], n: ['10', '11', '12', '61', '62'] },

  // "I need...to get a pair"
  '15': { y: ['36', '37', '38', '42', '43', '44', '45', '46', '47'], n: ['10', '11', '12', '61', '62'] },

  // "I need to get...to make a pair"
  '16': { y: ['36', '37', '38', '42', '43', '44', '45', '46', '47'], n: ['10', '11', '12', '61', '62'] },

  // "See if you have"
  '17': { y: ['1', '3', '15', '16', '17', '18', '19', '20'], n: ['1', '3', '10', '11', '12'] },

  // "Let's see if you have"
  '18': { y: ['1', '3', '15', '16', '17', '18', '19', '20'], n: ['1', '3', '10', '11', '12'] },

  // "Can you see if you have"
  '19': { y: ['1', '3', '36', '37', '38', '42', '43', '44'], n: ['1', '3', '10', '11', '12'] },

  // "See if you've got"
  '20': { y: ['1', '3', '15', '16', '17', '18', '19', '20'], n: ['1', '3', '10', '11', '12'] },

  // "Let's see if you've got"
  '21': { y: ['1', '3', '15', '16', '17', '18', '19', '20'], n: ['1', '3', '10', '11', '12'] },

  // "Can you see if you've got"
  '22': { y: ['1', '3', '36', '37', '38', '42', '43', '44'], n: ['1', '3', '10', '11', '12'] },

  // "[item] would be great"
  '23': { y: ['1', '3', '4', '6', '15', '16', '17'], n: ['1', '3', '10', '11', '12'] },

  // "[item] would do the trick"
  '24': { y: ['1', '3', '4', '6', '15', '16', '17'], n: ['1', '3', '10', '11', '12'] },

  // "Maybe you have"
  '25': { y: ['1', '3', '7', '8', '9', '15', '16', '17'], n: ['1', '3', '10', '11', '12'] },

  // "You have...right?"
  '26': { y: ['7', '8', '9', '15', '16', '17'], n: ['4', '5', '6', '7', '8', '9', '69', '70', '71'] },

  // "You've got...don't you?"
  '27': { y: ['7', '8', '9', '15', '16', '17'], n: ['4', '5', '6', '7', '8', '9', '69', '70', '71'] },

  // "I'm pretty sure that you have"
  '28': { y: ['1', '3', '7', '8', '9', '15', '16', '17'], n: ['1', '3', '10', '11', '12'] },

  // "I'm pretty sure that you've got"
  '29': { y: ['1', '3', '7', '8', '9', '15', '16', '17'], n: ['1', '3', '10', '11', '12'] },

  // "I think you have"
  '30': { y: ['1', '3', '7', '8', '9', '15', '16', '17'], n: ['1', '3', '10', '11', '12'] },

  // "I think you've got"
  '31': { y: ['1', '3', '7', '8', '9', '15', '16', '17'], n: ['1', '3', '10', '11', '12'] },

  // "I believe you have"
  '32': { y: ['1', '3', '7', '8', '9', '15', '16', '17'], n: ['1', '3', '10', '11', '12'] },

  // "I believe you've got"
  '33': { y: ['1', '3', '7', '8', '9', '15', '16', '17'], n: ['1', '3', '10', '11', '12'] },

  // "Let me have"
  '34': { y: ['12', '13', '14', '51', '52', '53'], n: ['19', '20', '21', '22', '72', '73'] },

  // "Let me get"
  '35': { y: ['12', '13', '14', '51', '52', '53'], n: ['19', '20', '21', '22', '72', '73'] },

  // "Can I get"
  '36': { y: ['12', '13', '14', '33', '34', '51', '52', '53'], n: ['19', '20', '21', '22', '72', '73'] },

  // "I am looking for"
  '37': { y: ['15', '16', '17', '36', '37', '38', '45', '46', '47'], n: ['10', '11', '12', '61', '62'] },

  // "I was looking for"
  '38': { y: ['15', '16', '17', '36', '37', '38', '45', '46', '47'], n: ['10', '11', '12', '61', '62'] },

  // "I am searching for"
  '39': { y: ['15', '16', '17', '36', '37', '38', '45', '46', '47'], n: ['10', '11', '12', '61', '62'] },

  // "I am trying to find"
  '40': { y: ['15', '16', '17', '36', '37', '38', '45', '46', '47'], n: ['10', '11', '12', '61', '62'] },

  // "I need to find"
  '41': { y: ['15', '16', '17', '36', '37', '38', '45', '46', '47'], n: ['10', '11', '12', '61', '62'] },

  // "I'll take"
  '42': { y: ['15', '16', '17', '18', '19', '20', '21', '22', '23'], n: ['10', '11', '12', '13', '14', '15'] },

  // "Would you mind if I take"
  '43': { y: ['2', '3', '4', '6', '30', '57', '67', '68', '69'], n: ['2', '3', '38', '39', '72', '84', '85', '86'] },

  // "Would it be possible to get"
  '44': { y: ['1', '2', '3', '4', '15', '16', '17', '21', '22', '23', '35', '37'], n: ['2', '3', '34', '35', '38', '39', '49', '50', '51'] },

  // "I was wondering if you have"
  '45': { y: ['7', '8', '9', '10', '15', '16', '17', '48', '49', '50'], n: ['4', '5', '6', '7', '10', '11', '12', '13', '14', '15', '69', '70', '71'] },

  // "I was hoping you might have"
  '46': { y: ['7', '8', '9', '10', '15', '16', '17', '38', '48', '49', '50'], n: ['4', '5', '6', '7', '10', '11', '12', '13', '14', '15', '61', '62'] },

  // "Do you happen to have"
  '47': { y: ['7', '8', '9', '10', '11', '15', '16', '17'], n: ['4', '5', '6', '7', '8', '9', '10', '11', '12'] },

  // "By any chance, do you have"
  '48': { y: ['7', '8', '9', '10', '11', '15', '16', '17'], n: ['4', '5', '6', '7', '8', '9', '10', '11', '12'] },

  // "Could I possibly have"
  '49': { y: ['12', '13', '14', '33', '34', '51', '52', '53', '68', '69'], n: ['19', '20', '21', '22', '23', '24', '72', '73', '74'] },

  // "Would you be willing to share"
  '50': { y: ['3', '4', '5', '6', '35', '36', '37', '39', '40', '41', '57', '58', '59', '69'], n: ['34', '35', '38', '39', '49', '50', '51', '85', '86'] },

  // "If you could spare... I would appreciate it."
  '51': { y: ['2', '3', '4', '6', '21', '22', '23', '30', '31', '32'], n: ['2', '3', '38', '39', '51', '54', '57'] },

  // "In case you have..., could I have it?"
  '52': { y: ['1', '3', '7', '8', '9', '10', '12', '13', '14'], n: ['1', '3', '4', '5', '6', '13', '14', '15'] },

  // "Assuming you have..., would you give it to me?"
  '53': { y: ['1', '3', '7', '8', '9', '10', '57', '58', '59'], n: ['4', '5', '6', '78', '79', '80'] },

  // "On the off chance you have..., may I have it?"
  '54': { y: ['1', '3', '7', '8', '9', '10', '12', '13', '14', '51', '52', '53'], n: ['4', '5', '6', '13', '14', '15', '72', '73', '74'] },

  // "I could really use"
  '55': { y: ['36', '37', '38', '45', '46', '47'], n: ['49', '50', '51', '52', '53', '54', '61', '62'] },

  // "I'm in need of"
  '56': { y: ['36', '37', '38', '45', '46', '47'], n: ['49', '50', '51', '52', '53', '54', '61', '62'] },

  // "It would help me a lot if you have"
  '57': { y: ['36', '37', '38', '45', '46', '47', '54', '55', '56'], n: ['49', '50', '51', '52', '53', '54', '61', '62'] },

  // "I would be grateful if you could give me"
  '58': { y: ['2', '3', '4', '6', '21', '22', '23', '57', '58', '59'], n: ['38', '39', '40', '41', '42', '49', '50', '51'] },

  // "How about giving me"
  '59': { y: ['2', '3', '4', '6'], n: ['1', '2', '3', '63', '64'] },

  // "What do you say to lending me"
  '60': { y: ['2', '3', '4', '6', '30'], n: ['1', '2', '3', '63', '64'] },

  // "Perhaps you could spare"
  '61': { y: ['2', '3', '4', '6', '30', '39', '40', '41'], n: ['2', '3', '38', '39', '49', '50', '51'] },

  // "Maybe you would consider sharing"
  '62': { y: ['2', '3', '4', '6', '30', '39', '40', '41', '69'], n: ['2', '3', '38', '39', '49', '50', '51', '85', '86'] },

  // "I'm going to ask for"
  '63': { y: ['2', '27', '28', '29', '30', '31', '32'], n: ['2', '3', '13', '14', '15'] },

  // "My next request is for"
  '64': { y: ['2', '27', '28', '29', '30', '31', '32'], n: ['2', '3', '13', '14', '15'] },

  // "I'm certain you must have"
  '65': { y: ['7', '8', '9', '10', '15', '16', '17'], n: ['4', '5', '6', '13', '14', '15'] },

  // "I suspect you might be holding"
  '66': { y: ['7', '8', '9', '10', '15', '16', '17', '48', '49', '50'], n: ['4', '5', '6', '13', '14', '15', '69', '70', '71'] },

  // "Would you be so kind as to provide me with"
  '67': { y: ['3', '4', '5', '6', '68', '69'], n: ['2', '3', '38', '39', '84'] },

  // "I would be most appreciative if you could share"
  '68': { y: ['3', '4', '5', '6', '68', '69'], n: ['2', '3', '38', '39', '84', '85'] },

  // "If it would not be too much trouble, could I have"
  '69': { y: ['3', '4', '6', '30', '31', '32', '67', '68'], n: ['2', '3', '38', '39', '52', '53', '54'] },

  // "At your convenience, might I request"
  '70': { y: ['3', '4', '6', '30', '31', '32', '67', '68'], n: ['2', '3', '38', '39', '55', '56', '57'] },

  // "For my winning strategy, I need"
  '71': { y: ['36', '37', '38', '45', '46', '47'], n: ['49', '50', '51', '52', '53', '54', '61', '62'] },

  // "To complete my pair, I require"
  '72': { y: ['36', '37', '38', '45', '46', '47'], n: ['49', '50', '51', '52', '53', '54', '61', '62'] },

  // "My game plan depends on getting"
  '73': { y: ['36', '37', '38', '45', '46', '47'], n: ['49', '50', '51', '52', '53', '54', '61', '62'] },

  // "For my next move, I need you to give me"
  '74': { y: ['2', '3', '30', '31', '32', '39', '40', '41'], n: ['2', '3', '38', '39', '40', '41', '42'] },

  // "I urgently need"
  '75': { y: ['2', '3', '21', '22', '23', '30', '31', '32'], n: ['2', '3', '55', '56', '57'] },

  // "I can't proceed without"
  '76': { y: ['36', '38', '45', '46', '47'], n: ['49', '50', '51', '52', '53', '54', '61', '62'] },

  // "I'm desperate for"
  '77': { y: ['36', '38', '45', '46', '47'], n: ['49', '50', '51', '52', '53', '54', '61', '62'] },

  // "Time is running out, so I need"
  '78': { y: ['2', '3', '21', '22', '23', '30', '31', '32'], n: ['2', '3', '55', '56', '57'] },

  // "Should you happen to possess"
  '79': { y: ['7', '8', '9', '10', '15', '16', '17', '48', '49', '50'], n: ['4', '5', '6', '13', '14', '15', '69', '70', '71'] },

  // "In the event that you are holding"
  '80': { y: ['7', '8', '9', '10', '15', '16', '17', '48', '49', '50'], n: ['4', '5', '6', '13', '14', '15', '69', '70', '71'] },

  // "What if I asked you for"
  '81': { y: ['2', '3', '4', '6', '30', '31', '32'], n: ['60', '68', '75', '76', '77'] },

  // "How would you respond if I requested"
  '82': { y: ['57', '58', '59', '60', '61', '62', '69'], n: ['78', '79', '80', '81', '82', '83'] },

  // "Please tell me if you have"
  '83': { y: ['7', '8', '9', '10', '15', '16', '17'], n: ['4', '5', '6', '10', '11', '12'] },

  // "I really need to know if you have"
  '84': { y: ['7', '8', '9', '10', '15', '16', '17'], n: ['4', '5', '6', '10', '11', '12'] },

  // "You wouldn't happen to have..., would you?"
  '85': { y: ['7', '8', '9', '10', '15', '16', '17', '48', '49', '50'], n: ['4', '5', '6', '13', '14', '15', '69', '70', '71'] },

  // "Is there any possibility you have"
  '86': { y: ['7', '8', '9', '10', '15', '16', '17', '48', '49', '50'], n: ['4', '5', '6', '13', '14', '15', '69', '70', '71'] },

  // "If I were to guess what you have, I would say"
  '87': { y: ['7', '8', '9', '10', '15', '16', '17'], n: ['4', '5', '6', '13', '14', '15'] },

  // "I have a feeling you might be holding"
  '88': { y: ['7', '8', '9', '10', '15', '16', '17'], n: ['4', '5', '6', '13', '14', '15'] },

  // "Would you be willing to part with"
  '89': { y: ['3', '4', '6', '30', '31', '32', '68', '69'], n: ['2', '3', '85', '86'] },

  // "How about you surrender"
  '90': { y: ['2', '3', '30', '31', '32'], n: ['63', '64'] },
};

/**
 * These are the defaults for each level.
 * Every 5th level is a challenge level, and should be empty (as well as the Sandbox level)
 * We teach the defaults, but will accept any appropriate responses mapped in the englishGFReqResMap
 */
export const englishGFLevels: GFLevels = {
  '1': { '1': { y: ['1', '3'], n: ['1'] } },
  '2': { '2': { y: ['26', '30'], n: ['2'] } },
  '3': { '2': { y: ['21'], n: ['1', '2', '3'] } },
  '4': { '4': { y: ['7', '8'], n: ['7', '8', '9', '10'] } },
  '5': {},
  '6': { '4': { y: ['15', '16'], n: ['13', '14'] } },
  '7': { '5': { y: ['33', '34'], n: ['24', '25', '26', '27'] } },
  '8': { '5': { y: ['18', '19'], n: ['28', '29'] } },
  '9': { '6': { y: ['39', '41'], n: ['37', '39', '41', '16', '17'] } },
  '10': {},
  '11': { '7': { y: ['42', '44'], n: ['43', '44', '45'] } },

  // New progressive levels
  '12': { '3': { y: ['15', '16', '17'], n: ['10', '11', '12'] } },
  '13': { '8': { y: ['21', '22', '23'], n: ['10', '11', '12'] } },
  '14': { '9': { y: ['36', '37', '42'], n: ['40', '41', '42'] } },
  '15': {},
  '16': { '12': { y: ['1', '3', '15'], n: ['58', '65'] } },
  '17': { '13': { y: ['1', '3', '48'], n: ['69', '70', '71'] } },
  '18': { '17': { y: ['1', '3', '15'], n: ['1', '3', '10'] } },
  '19': { '19': { y: ['1', '3', '36'], n: ['1', '3', '10'] } },
  '20': {},
  '21': { '23': { y: ['1', '3', '4'], n: ['1', '3'] } },
  '22': { '24': { y: ['1', '3', '4'], n: ['1', '3'] } },
  '23': { '25': { y: ['1', '3', '7'], n: ['1', '3', '10'] } },
  '24': { '26': { y: ['7', '8', '9'], n: ['4', '5', '6'] } },
  '25': {},
  '26': { '28': { y: ['1', '3', '7'], n: ['1', '3', '10'] } },
  '27': { '30': { y: ['1', '3', '7'], n: ['1', '3', '10'] } },
  '28': { '34': { y: ['12', '13', '14'], n: ['19', '20', '21'] } },
  '29': { '36': { y: ['12', '13', '14'], n: ['19', '20', '21'] } },
  '30': {},
  '31': { '14': { y: ['36', '37', '38'], n: ['10', '11', '12'] } },
  '32': { '37': { y: ['15', '16', '17'], n: ['10', '11', '12'] } },
  '33': { '38': { y: ['15', '16', '17'], n: ['10', '11', '12'] } },
  '34': { '39': { y: ['15', '16', '17'], n: ['10', '11', '12'] } },
  '35': {},
  '36': { '40': { y: ['15', '16', '17'], n: ['10', '11', '12'] } },
  '37': { '41': { y: ['15', '16', '17'], n: ['10', '11', '12'] } },
  '38': { '42': { y: ['15', '16', '17'], n: ['10', '11', '12'] } },
  '39': {
    '32': { y: ['1', '3', '7'], n: ['1', '3', '10'] },
    '33': { y: ['1', '3', '7'], n: ['1', '3', '10'] },
  },
  '40': {},
  '41': {
    '20': { y: ['1', '3', '15'], n: ['1', '3', '10'] },
    '21': { y: ['1', '3', '15'], n: ['1', '3', '10'] },
  },
  '42': {
    '10': { y: ['21', '22', '23'], n: ['10', '11', '12'] },
    '11': { y: ['36', '37', '42'], n: ['40', '41', '42'] },
  },
  '43': {
    '18': { y: ['1', '3', '15'], n: ['1', '3', '10'] },
    '22': { y: ['1', '3', '36'], n: ['1', '3', '10'] },
  },
  '44': {
    '27': { y: ['7', '8', '9'], n: ['4', '5', '6'] },
    '31': { y: ['1', '3', '7'], n: ['1', '3', '10'] },
  },
  '45': {},
  '46': {
    '29': { y: ['1', '3', '7'], n: ['1', '3', '10'] },
    '35': { y: ['12', '13', '14'], n: ['19', '20', '21'] },
  },
  '47': {
    '15': { y: ['36', '37', '38'], n: ['10', '11', '12'] },
    '16': { y: ['36', '37', '38'], n: ['10', '11', '12'] },
  },
  '48': {
    '6': { y: ['21', '22', '23'], n: ['10', '11', '12'] },
    '9': { y: ['36', '37', '42'], n: ['40', '41', '42'] },
  },
  '49': {
    '7': { y: ['35', '36', '37'], n: ['34', '35', '36'] },
    '11': { y: ['36', '37', '42'], n: ['40', '41', '42'] },
  },
  '50': {},

  // More complex and polite requests
  '51': {
    '43': { y: ['2', '3', '67', '68', '69'], n: ['84', '85', '86'] },
    '44': { y: ['1', '2', '15'], n: ['34', '38'] },
  },
  '52': {
    '45': { y: ['7', '8', '9'], n: ['4', '5', '6'] },
    '47': { y: ['7', '8', '9'], n: ['4', '5', '6'] },
  },
  '53': {
    '49': { y: ['12', '13', '68', '69'], n: ['19', '20', '72'] },
    '50': { y: ['3', '4', '69'], n: ['85', '86'] },
  },
  '54': {
    '51': { y: ['2', '3', '30'], n: ['2', '3', '51'] },
    '52': { y: ['1', '3', '7'], n: ['1', '3', '4'] },
  },
  '55': {},

  // Conditional, hedging, and indirect requests
  '56': {
    '53': { y: ['1', '3', '57'], n: ['4', '78', '79'] },
    '54': { y: ['1', '3', '12'], n: ['4', '5', '13'] },
  },
  '57': {
    '55': { y: ['36', '37', '38'], n: ['49', '50', '51'] },
    '56': { y: ['36', '37', '38'], n: ['49', '50', '51'] },
  },
  '58': {
    '57': { y: ['36', '54', '55'], n: ['49', '50', '61'] },
    '58': { y: ['2', '3', '57', '58'], n: ['38', '39', '40'] },
  },
  '59': {
    '59': { y: ['2', '3', '4'], n: ['1', '2', '63'] },
    '60': { y: ['2', '3', '30'], n: ['1', '2', '63'] },
  },
  '60': {},

  // Suggestions and assertions
  '61': {
    '61': { y: ['2', '3', '30'], n: ['2', '3', '38'] },
    '62': { y: ['2', '3', '69'], n: ['2', '3', '85'] },
  },
  '62': {
    '63': { y: ['2', '27', '28'], n: ['2', '3', '13'] },
    '64': { y: ['2', '27', '28'], n: ['2', '3', '13'] },
  },
  '63': {
    '65': { y: ['7', '8', '9'], n: ['4', '5', '6'] },
    '66': { y: ['7', '8', '15'], n: ['4', '5', '13'] },
  },
  '64': {
    '67': { y: ['3', '4', '68', '69'], n: ['2', '3', '84'] },
    '68': { y: ['3', '4', '68', '69'], n: ['2', '3', '85'] },
  },
  '65': {},

  // Formal, game-oriented, and urgency requests
  '66': {
    '69': { y: ['3', '4', '67'], n: ['2', '3', '52'] },
    '70': { y: ['3', '4', '67'], n: ['2', '3', '55'] },
  },
  '67': {
    '71': { y: ['36', '37', '38'], n: ['49', '50', '51'] },
    '72': { y: ['36', '37', '38'], n: ['49', '50', '51'] },
  },
  '68': {
    '73': { y: ['36', '37', '38'], n: ['49', '50', '51'] },
    '74': { y: ['2', '3', '30'], n: ['2', '3', '38'] },
  },
  '69': {
    '75': { y: ['2', '3', '21'], n: ['2', '3', '55'] },
    '78': { y: ['2', '3', '21'], n: ['2', '3', '55'] },
  },
  '70': {},

  // Urgency, conditional, and hypothetical requests
  '71': {
    '76': { y: ['36', '38', '45'], n: ['49', '50', '51'] },
    '77': { y: ['36', '38', '45'], n: ['49', '50', '51'] },
  },
  '72': {
    '79': { y: ['7', '8', '15'], n: ['4', '5', '13'] },
    '80': { y: ['7', '8', '15'], n: ['4', '5', '13'] },
  },
  '73': {
    '81': { y: ['2', '3', '4'], n: ['60', '68', '75'] },
    '82': { y: ['57', '58', '59'], n: ['78', '79', '80'] },
  },
  '74': {
    '83': { y: ['7', '8', '9'], n: ['4', '5', '6'] },
    '84': { y: ['7', '8', '9'], n: ['4', '5', '6'] },
  },
  '75': {},

  // Rhetorical, speculative and exchange requests
  '76': {
    '85': { y: ['7', '8', '15'], n: ['4', '5', '13'] },
    '86': { y: ['7', '8', '15'], n: ['4', '5', '13'] },
  },
  '77': {
    '87': { y: ['7', '8', '15'], n: ['4', '5', '13'] },
    '88': { y: ['7', '8', '15'], n: ['4', '5', '13'] },
  },
  '78': {
    '89': { y: ['3', '4', '68'], n: ['2', '3', '85'] },
    '90': { y: ['2', '3', '30'], n: ['63', '64'] },
  },
  '79': {
    '46': { y: ['7', '8', '15'], n: ['4', '5', '13'] },
    '48': { y: ['7', '8', '15'], n: ['4', '5', '6'] },
  },
  '80': {},
};
