import { GoFishLevels, GoFishReqResMap, IResponses } from '@/ts/types/GoFish';

export const englishRes: IResponses = {
    y: {
        '1': { addItem: false, pre: { N: 'Yes' }, post: { N: [''] } },
        '2': { addItem: false, pre: { N: 'OK' }, post: { N: [''] } },
        '3': { addItem: false, pre: { N: 'Sure' }, post: { N: ['.'] } },
        '4': { addItem: false, pre: { N: 'Of course' }, post: { N: ['!'] } },
        '5': { addItem: false, pre: { N: 'I will' }, post: { N: ['!'] } },
        '6': { addItem: false, pre: { N: 'No problem' }, post: { N: ['.'] } },
        '7': { addItem: false, pre: { N: 'I do' }, post: { N: ['.'] } },
        '8': { addItem: false, pre: { N: 'Yes, I do' }, post: { N: ['.'] } },
        '9': { addItem: false, pre: { N: 'I have one' }, post: { N: ['.'] } },
        '10': { addItem: false, pre: { N: 'Yes, I have one' }, post: { N: ['.'] } },
        '11': { addItem: false, pre: { N: 'Ok, I have one' }, post: { N: ['.'] } },
        '12': { addItem: false, pre: { N: 'You can have one' }, post: { N: ['.'] } },
        '13': { addItem: false, pre: { N: 'Yes, you can have one' }, post: { N: ['.'] } },
        '14': { addItem: false, pre: { N: 'Ok, you can have one' }, post: { N: ['.'] } },
        '15': { addItem: true, pre: { N: 'I have' }, post: { N: ['.'] } },
        '16': { addItem: true, pre: { N: 'Yes, I have' }, post: { N: ['.'] } },
        '17': { addItem: true, pre: { N: 'Ok, I have' }, post: { N: ['.'] } },
        '18': { addItem: true, pre: { N: 'You can have' }, post: { N: ['.'] } },
        '19': { addItem: true, pre: { N: 'Yes, you can have' }, post: { N: ['.'] } },
        '20': { addItem: true, pre: { N: 'Ok, you can have' }, post: { N: ['.'] } },
        '21': { addItem: true, pre: { N: 'Here is' }, post: { N: ['.'] } },
        '22': { addItem: true, pre: { N: 'Yes, here is' }, post: { N: ['.'] } },
        '23': { addItem: true, pre: { N: 'OK, here is' }, post: { N: ['.'] } },
        '24': { addItem: true, pre: { N: 'Here\'s' }, post: { N: ['.'] } },
        '25': { addItem: true, pre: { N: 'Yes, here\'s' }, post: { N: ['.'] } },
        '26': { addItem: true, pre: { N: 'Ok, here\'s' }, post: { N: ['.'] } },
        '27': { addItem: false, pre: { N: 'Here it is' }, post: { N: ['.'] } },
        '28': { addItem: false, pre: { N: 'Yes, here it is' }, post: { N: ['.'] } },
        '29': { addItem: false, pre: { N: 'Ok, here it is' }, post: { N: ['.'] } },
        '30': { addItem: false, pre: { N: 'Here you go' }, post: { N: ['.'] } },
        '31': { addItem: false, pre: { N: 'Yes, here you go' }, post: { N: ['.'] } },
        '32': { addItem: false, pre: { N: 'Ok, here you go' }, post: { N: ['.'] } },
        '33': { addItem: false, pre: { N: 'You can' }, post: { N: ['.'] } },
        '34': { addItem: false, pre: { N: 'Yes, you can' }, post: { N: ['.'] } },
        '35': { addItem: false, pre: { N: 'I can' }, post: { N: ['.'] } },
        '36': { addItem: false, pre: { N: 'I can help you' }, post: { N: ['.', 'with that.'] } },
        '37': { addItem: false, pre: { N: 'Yes, I can' }, post: { N: ['.'] } },
        '38': { addItem: false, pre: { N: 'This will help you' }, post: { N: ['.'] } },
        '39': { addItem: false, pre: { N: 'I can give you one' }, post: { N: ['.'] } },
        '40': { addItem: false, pre: { N: 'Yes, I can give you one' }, post: { N: ['.'] } },
        '41': { addItem: false, pre: { N: 'Ok, I can give you one' }, post: { N: ['.'] } },
        '42': { addItem: true, pre: { N: 'I can give you' }, post: { N: ['.'] } },
        '43': { addItem: true, pre: { N: 'Ok, I can give you' }, post: { N: ['.'] } },
        '44': { addItem: true, pre: { N: 'Yes, I can give you' }, post: { N: ['.'] } },
        '45': { addItem: false, pre: { N: 'I have something to help you' }, post: { N: ['.'] } },
        '46': { addItem: false, pre: { N: 'I have something that can help you' }, post: { N: ['.'] } },
        '47': { addItem: false, pre: { N: 'I have something that will help you' }, post: { N: ['.'] } },
        '48': { addItem: false, pre: { N: 'I have it' }, post: { N: ['.'] } },
        '49': { addItem: false, pre: { N: 'Yes, I have it' }, post: { N: ['.'] } },
        '50': { addItem: false, pre: { N: 'Ok, I have it' }, post: { N: ['.'] } },
        '51': { addItem: false, pre: { N: 'You can have it' }, post: { N: ['.'] } },
        '52': { addItem: false, pre: { N: 'Yes, you can have it' }, post: { N: ['.'] } },
        '53': { addItem: false, pre: { N: 'Ok, you can have it' }, post: { N: ['.'] } },
        '54': { addItem: false, pre: { N: 'I can help you with it' }, post: { N: ['.'] } },
        '55': { addItem: false, pre: { N: 'Yes, I can help you with it' }, post: { N: ['.'] } },
        '56': { addItem: false, pre: { N: 'Ok, I can help you with it' }, post: { N: ['.'] } },
        '57': { addItem: false, pre: { N: 'I can give it to you' }, post: { N: ['.'] } },
        '58': { addItem: false, pre: { N: 'Yes, I can give it to you' }, post: { N: ['.'] } },
        '59': { addItem: false, pre: { N: 'Ok, I can give it to you' }, post: { N: ['.'] } },
        '60': { addItem: true, pre: { N: 'I can give' }, post: { N: ['to you.'] } },
        '61': { addItem: true, pre: { N: 'Yes, I can give' }, post: { N: ['to you.'] } },
        '62': { addItem: true, pre: { N: 'Ok, I can give' }, post: { N: ['to you.'] } },
        '63': { addItem: false, pre: { N: 'Take it' }, post: { N: ['.'] } },
        '64': { addItem: false, pre: { N: 'Ok, take it' }, post: { N: ['.'] } },
        '65': { addItem: false, pre: { N: 'Yes, take it' }, post: { N: ['.'] } },
        '66': { addItem: false, pre: { N: 'Here, take' }, post: { N: ['it.', 'this.'] } },
    },
    n: {
        '1': { addItem: false, pre: { N: 'No' }, post: { N: [''] } },
        '2': { addItem: false, pre: { N: 'Sorry' }, post: { N: [''] } },
        '3': { addItem: false, pre: { N: 'Sorry, No' }, post: { N: ['.'] } },
        '4': { addItem: false, pre: { N: 'Take a card' }, post: { N: ['.'] } },
        '5': { addItem: false, pre: { N: 'No, take a card' }, post: { N: ['.'] } },
        '6': { addItem: false, pre: { N: 'Sorry, take a card' }, post: { N: ['.'] } },
        '7': { addItem: false, pre: { N: 'I do not' }, post: { N: ['.'] } },
        '8': { addItem: false, pre: { N: 'I don\'t' }, post: { N: ['.'] } },
        '9': { addItem: false, pre: { N: 'No, I don\'t' }, post: { N: ['.'] } },
        '10': { addItem: false, pre: { N: 'No, I do not' }, post: { N: ['.'] } },
        '11': { addItem: false, pre: { N: 'Sorry, I don\'t' }, post: { N: ['.'] } },
        '12': { addItem: false, pre: { N: 'Sorry, I do not' }, post: { N: ['.'] } },
        '13': { addItem: true, pre: { N: 'I don\'t have' }, post: { N: ['.'] } },
        '14': { addItem: true, pre: { N: 'No, I don\'t have' }, post: { N: ['.'] } },
        '15': { addItem: true, pre: { N: 'Sorry, I don\'t have' }, post: { N: ['.'] } },
        '16': { addItem: false, pre: { N: 'I don\'t have one' }, post: { N: ['.'] } },
        '17': { addItem: false, pre: { N: 'No, I don\'t have one' }, post: { N: ['.'] } },
        '18': { addItem: false, pre: { N: 'Sorry, I don\'t have one' }, post: { N: ['.'] } },
        '19': { addItem: false, pre: { N: 'I don\'t have any' }, post: { N: ['.'] } },
        '20': { addItem: false, pre: { N: 'No, I don\'t have any' }, post: { N: ['.'] } },
        '21': { addItem: false, pre: { N: 'Sorry, I don\'t have any' }, post: { N: ['.'] } },
        '22': { addItem: false, pre: { N: 'You can\'t' }, post: { N: ['.'] } },
        '23': { addItem: false, pre: { N: 'You cannot' }, post: { N: ['.'] } },
        '24': { addItem: false, pre: { N: 'No, you can\'t' }, post: { N: ['.'] } },
        '25': { addItem: false, pre: { N: 'No, you cannot' }, post: { N: ['.'] } },
        '26': { addItem: false, pre: { N: 'Sorry, you can\'t' }, post: { N: ['.'] } },
        '27': { addItem: false, pre: { N: 'Sorry, you cannot' }, post: { N: ['.'] } },
        '28': { addItem: true, pre: { N: 'You can\'t have' }, post: { N: ['.'] } },
        '29': { addItem: true, pre: { N: 'No, you can\'t have' }, post: { N: ['.'] } },
        '30': { addItem: true, pre: { N: 'Sorry, you can\'t have' }, post: { N: ['.'] } },
        '31': { addItem: false, pre: { N: 'You can\'t have one' }, post: { N: ['.'] } },
        '32': { addItem: false, pre: { N: 'No, you can\'t have one' }, post: { N: ['.'] } },
        '33': { addItem: false, pre: { N: 'Sorry, you can\'t have one' }, post: { N: ['.'] } },
        '34': { addItem: false, pre: { N: 'You can\'t have any' }, post: { N: ['.'] } },
        '35': { addItem: false, pre: { N: 'No, you can\'t have any' }, post: { N: ['.'] } },
        '36': { addItem: false, pre: { N: 'Sorry, you can\'t have any' }, post: { N: ['.'] } },
        '37': { addItem: false, pre: { N: 'I can\'t' }, post: { N: ['.'] } },
        '38': { addItem: false, pre: { N: 'I cannot' }, post: { N: ['.'] } },
        '39': { addItem: false, pre: { N: 'No, I can\'t ' }, post: { N: ['.'] } },
        '40': { addItem: false, pre: { N: 'No, I cannot' }, post: { N: ['.'] } },
        '41': { addItem: false, pre: { N: 'Sorry, I can\'t' }, post: { N: ['.'] } },
        '42': { addItem: false, pre: { N: 'Sorry, I cannot' }, post: { N: ['.'] } },
        '43': { addItem: true, pre: { N: 'I can\'t give you' }, post: { N: ['.'] } },
        '44': { addItem: true, pre: { N: 'No, I can\'t give you' }, post: { N: ['.'] } },
        '45': { addItem: true, pre: { N: 'Sorry, I can\'t give you' }, post: { N: ['.'] } },
        '46': { addItem: false, pre: { N: 'I can\'t give you one' }, post: { N: ['.'] } },
        '47': { addItem: false, pre: { N: 'No, I can\'t give you one' }, post: { N: ['.'] } },
        '48': { addItem: false, pre: { N: 'Sorry, I can\'t give you one' }, post: { N: ['.'] } },
        '49': { addItem: false, pre: { N: 'I can\'t give you any' }, post: { N: ['.'] } },
        '50': { addItem: false, pre: { N: 'No, I can\'t give you any' }, post: { N: ['.'] } },
        '51': { addItem: false, pre: { N: 'Sorry, I can\'t give you any' }, post: { N: ['.'] } },
        '52': { addItem: false, pre: { N: 'I can\'t help you' }, post: { N: ['.'] } },
        '53': { addItem: false, pre: { N: 'No, I can\'t help you' }, post: { N: ['.'] } },
        '54': { addItem: false, pre: { N: 'Sorry, I can\'t help you' }, post: { N: ['.'] } },
        '55': { addItem: false, pre: { N: 'I can\'t help you with that' }, post: { N: ['.'] } },
        '56': { addItem: false, pre: { N: 'No, I can\'t help you with that' }, post: { N: ['.'] } },
        '57': { addItem: false, pre: { N: 'Sorry, I can\'t help you with that' }, post: { N: ['.'] } },
        '58': { addItem: false, pre: { N: 'I can\'t help you right now' }, post: { N: ['.'] } },
        '59': { addItem: false, pre: { N: 'No, I can\'t help you right now' }, post: { N: ['.'] } },
        '60': { addItem: false, pre: { N: 'Sorry, I can\'t help you right now' }, post: { N: ['.'] } },
        '61': { addItem: false, pre: { N: 'If I could, then I would' }, post: { N: ['.'] } },
        '62': { addItem: false, pre: { N: 'If I could help you, I would' }, post: { N: ['.'] } },
        '63': { addItem: false, pre: { N: 'If I could help you, then I would' }, post: { N: ['.'] } },
        '64': { addItem: false, pre: { N: 'I don\'t have anything that will help you' }, post: { N: ['.'] } },
        '65': { addItem: false, pre: { N: 'Sorry, I don\'t have anything that will help you' }, post: { N: ['.'] } },
        '66': { addItem: false, pre: { N: 'That\'s not going to happen' }, post: { N: ['.'] } },
        '67': { addItem: false, pre: { N: 'Sorry, that\'s not going to happen' }, post: { N: ['.'] } },
        '68': { addItem: true, pre: { N: 'I can\'t, because I don\'t have' }, post: { N: ['.'] } },
        '69': { addItem: false, pre: { N: 'I can\'t, because I don\'t have any' }, post: { N: ['.'] } },
        '70': { addItem: false, pre: { N: 'I can\'t, because I don\'t have one' }, post: { N: ['.'] } },
        '71': { addItem: false, pre: { N: 'I can\'t, so take a card' }, post: { N: ['.'] } },
        '72': { addItem: false, pre: { N: 'I would if I could' }, post: { N: ['.'] } },
        '73': { addItem: false, pre: { N: 'I don\'t have it' }, post: { N: ['.'] } },
        '74': { addItem: false, pre: { N: 'No, I don\'t have it' }, post: { N: ['.'] } },
        '75': { addItem: false, pre: { N: 'Sorry, I don\'t have it' }, post: { N: ['.'] } },
        '76': { addItem: false, pre: { N: 'You can\'t have it' }, post: { N: ['.'] } },
        '77': { addItem: false, pre: { N: 'No, you can\'t have it' }, post: { N: ['.'] } },
        '78': { addItem: false, pre: { N: 'Sorry, you can have it' }, post: { N: ['.'] } },
        '79': { addItem: false, pre: { N: 'I can\'t help you with it' }, post: { N: ['.'] } },
        '80': { addItem: false, pre: { N: 'No, I can\'t help you with it' }, post: { N: ['.'] } },
        '81': { addItem: false, pre: { N: 'Sorry, I can\'t help you with it' }, post: { N: ['.'] } },
        '82': { addItem: false, pre: { N: 'I can\'t give it to you' }, post: { N: ['.'] } },
        '83': { addItem: false, pre: { N: 'No, I can\'t give it to you' }, post: { N: ['.'] } },
        '84': { addItem: false, pre: { N: 'Sorry, I can\'t give it to you' }, post: { N: ['.'] } },
        '85': { addItem: false, pre: { N: 'I can\'t give you one' }, post: { N: ['.'] } },
        '86': { addItem: false, pre: { N: 'No, I can\'t give you one' }, post: { N: ['.'] } },
        '87': { addItem: false, pre: { N: 'Sorry, I can\'t give you one' }, post: { N: ['.'] } },
    }
};

/**
 * export const englishReq: Requests
 * Not typing this allows the levels inference in GoFishRequestMap, but we lose type safety on the IRequest object
 */
export const englishReq = {
    '1': { pre: { N: '' }, post: { N: ['', ', please'] } },
    '2': { pre: { N: 'I want' }, post: { N: ['.', ', please.'] } },
    '3': { pre: { N: 'I would like' }, post: { N: ['.', ', please.'] } },
    '4': { pre: { N: 'Do you have' }, post: { N: ['?'] } },
    '5': { pre: { N: 'Can I have' }, post: { N: ['?', ', please?'] } },
    '6': { pre: { N: 'Give me' }, post: { N: ['.', ', please.'] } },
    '7': { pre: { N: 'Can you give me' }, post: { N: ['?', ', please?'] } },
    '8': { pre: { N: 'Pass me' }, post: { N: ['.', ', please.'] } },
    '9': { pre: { N: 'Can you pass me' }, post: { N: ['?', ', please?'] } },
    '10': { pre: { N: 'Hand me' }, post: { N: ['.', ', please.'] } },
    '11': { pre: { N: 'Can you hand me' }, post: { N: ['?', ', please?'] } },
    '12': { pre: { N: 'If you have' }, post: { N: [', then give it to me.', ', then give it to me, please.', ', then please give it to me.'] } },
    '13': { pre: { N: 'If you have' }, post: { N: [', then let me have it.', ', then let me have it, please.', ', then please let me have it.'] } },
    '14': { pre: { N: 'I need' }, post: { N: ['to make a pair.', 'to make a pair, please.'] } },
    '15': { pre: { N: 'I need' }, post: { N: ['to get a pair.', 'to get a pair, please.'] } },
    '16': { pre: { N: 'I need to get' }, post: { N: ['to make a pair.', 'to make a pair, please.'] } },

    '17': { pre: { N: 'See if you have' }, post: { N: ['.', ', please.', 'for me.', 'for me, please.'] } },
    '18': { pre: { N: 'Let\'s see if you have' }, post: { N: ['.', ', please.', 'for me.', 'for me, please.'] } },
    '19': { pre: { N: 'Can you see if you have' }, post: { N: ['?', ', please?', 'for me?', 'for me, please?'] } },
    '20': { pre: { N: 'See if you\'ve got' }, post: { N: ['.', ', please.', 'for me.', 'for me, please.'] } },
    '21': { pre: { N: 'Let\'s see if you\'ve got' }, post: { N: ['.', ', please.', 'for me.', 'for me, please.'] } },
    '22': { pre: { N: 'Can you see if you\'ve got' }, post: { N: ['?', ', please?', 'for me?', 'for me, please?'] } },
    '23': { pre: { N: '' }, post: { N: ['would be great.', 'would be great, thanks.'] } },
    '24': { pre: { N: '' }, post: { N: ['would do the trick.'] } },
    '25': { pre: { N: 'Maybe you have' }, post: { N: ['?'] } },
    '26': { pre: { N: 'You have' }, post: { N: [', right?', ', correct?', 'for me, right?', 'for me, correct?', 'don\'t you?', 'for me, don\'t you?'] } },
    '27': { pre: { N: 'You\'ve got' }, post: { N: [', right?', ', correct?', 'for me, right?', 'for me, correct?', 'don\'t you?', 'for me, don\'t you?'] } },
    '28': { pre: { N: 'I\'m pretty sure that you have' }, post: { N: ['.', 'for me.'] } },
    '29': { pre: { N: 'I\'m pretty sure that you\'ve got' }, post: { N: ['.', 'for me.'] } },
    '30': { pre: { N: 'I think you have' }, post: { N: ['.'] } },
    '31': { pre: { N: 'I think you\'ve got' }, post: { N: ['.'] } },
    '32': { pre: { N: 'I believe you have' }, post: { N: ['.'] } },
    '33': { pre: { N: 'I believe you\'ve got' }, post: { N: ['.'] } },

    '34': { pre: { N: 'Let me have' }, post: { N: ['.', ', please.'] } },
    '35': { pre: { N: 'Let me get' }, post: { N: ['.', ', please.'] } },

    '36': { pre: { N: 'Can I get' }, post: { N: ['?', ', please?'] } },
    '37': { pre: { N: 'I am looking for' }, post: { N: ['.'] } },
    '38': { pre: { N: 'I was looking for' }, post: { N: ['.'] } },
    '39': { pre: { N: 'I am searching for' }, post: { N: ['.'] } },
    '40': { pre: { N: 'I am trying to find' }, post: { N: ['.'] } },
    '41': { pre: { N: 'I need to find' }, post: { N: ['.'] } },
    '42': { pre: { N: 'I\'ll take' }, post: { N: ['.', 'from you'] } },
};

export const englishGFReqResMap: GoFishReqResMap<typeof englishReq, typeof englishRes> = {
    '1': {
        default: { y: ['1', '3'], n: ['1', '2'] },
        y: [],
        n: []
    },
    '2': {
        default: { y: [], n: [] },
        y: [],
        n: []
    },
    '3': {
        default: { y: [], n: [] },
        y: [],
        n: []
    },
    '4': {
        default: { y: [], n: [] },
        y: [],
        n: []
    },
    '5': {
        default: { y: [], n: [] },
        y: [],
        n: []
    },
    '6': {
        default: { y: [], n: [] },
        y: [],
        n: []
    },
    '7': {
        default: { y: [], n: [] },
        y: [],
        n: []
    },
    '8': {
        default: { y: [], n: [] },
        y: [],
        n: []
    },
    '9': {
        default: { y: [], n: [] },
        y: [],
        n: []
    },
    '10': {
        default: { y: [], n: [] },
        y: [],
        n: []
    },
    '11': {
        default: { y: [], n: [] },
        y: [],
        n: []
    },
    '12': {
        default: { y: [], n: [] },
        y: [],
        n: []
    },
    '13': {
        default: { y: [], n: [] },
        y: [],
        n: []
    },
    '14': {
        default: { y: [], n: [] },
        y: [],
        n: []
    },
    '15': {
        default: { y: [], n: [] },
        y: [],
        n: []
    },
    '16': {
        default: { y: [], n: [] },
        y: [],
        n: []
    },
    '17': {
        default: { y: [], n: [] },
        y: [],
        n: []
    },
    '18': {
        default: { y: [], n: [] },
        y: [],
        n: []
    },
    '19': {
        default: { y: [], n: [] },
        y: [],
        n: []
    },
    '20': {
        default: { y: [], n: [] },
        y: [],
        n: []
    },
    '21': {
        default: { y: [], n: [] },
        y: [],
        n: []
    },
    '22': {
        default: { y: [], n: [] },
        y: [],
        n: []
    },
    '23': {
        default: { y: [], n: [] },
        y: [],
        n: []
    },
    '24': {
        default: { y: [], n: [] },
        y: [],
        n: []
    },
    '25': {
        default: { y: [], n: [] },
        y: [],
        n: []
    },
    '26': {
        default: { y: [], n: [] },
        y: [],
        n: []
    },
    '27': {
        default: { y: [], n: [] },
        y: [],
        n: []
    },
    '28': {
        default: { y: [], n: [] },
        y: [],
        n: []
    },
    '29': {
        default: { y: [], n: [] },
        y: [],
        n: []
    },
    '30': {
        default: { y: [], n: [] },
        y: [],
        n: []
    },
    '31': {
        default: { y: [], n: [] },
        y: [],
        n: []
    },
    '32': {
        default: { y: [], n: [] },
        y: [],
        n: []
    },
    '33': {
        default: { y: [], n: [] },
        y: [],
        n: []
    },
    '34': {
        default: { y: [], n: [] },
        y: [],
        n: []
    },
    '35': {
        default: { y: [], n: [] },
        y: [],
        n: []
    },
    '36': {
        default: { y: [], n: [] },
        y: [],
        n: []
    },
    '37': {
        default: { y: [], n: [] },
        y: [],
        n: []
    },
    '38': {
        default: { y: [], n: [] },
        y: [],
        n: []
    },
    '39': {
        default: { y: [], n: [] },
        y: [],
        n: []
    },
    '40': {
        default: { y: [], n: [] },
        y: [],
        n: []
    },
    '41': {
        default: { y: [], n: [] },
        y: [],
        n: []
    },
    '42': {
        default: { y: [], n: [] },
        y: [],
        n: []
    },
};

/**
 * [Level #]: Request ID[] (englishReq)
 * Every 5th level is a challenge level, and should be empty (as well as the Sandbox level)
 */
export const englishGFLevels: GoFishLevels<typeof englishGFReqResMap> = {
    '1': ['1'],
    '2': ['2'],
    '3': ['2'],
    '4': ['4'],
    '5': [],
    '6': ['4'],
    '7': ['5'],
    '8': ['5'],
    '9': ['6'],
    '10': [],
    '11': ['7'],
    '12': ['34', '35'],
    '13': ['3'],
    '14': ['14', '15', '16'],
    '15': [],
    '16': ['36'],
    '17': ['12', '13'],
    '18': ['8', '10'],
    '19': ['9', '11'],
    '20': [],
    'Sandbox': [],
};
