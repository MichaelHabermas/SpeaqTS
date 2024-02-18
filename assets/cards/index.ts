import { animals1 } from './animals1';
import cBack from './card_back.png';
import cFront from './card_front.png';
import { feelings1 } from './feelings1';
import { food1 } from './food1';
import { numbers1 } from './numbers1';
import { numbers2 } from './numbers2';
import { numbers3 } from './numbers3';
import { prepositions1 } from './prepositions';
import { shapesAndColors1 } from './shapesAndColors1';

const otherCards = {
    cBack,
    cFront,
} as const;

export const cards = {
    otherCards,
    animals1,
    feelings1,
    numbers1,
    numbers2,
    numbers3,
    prepositions1,
    shapesAndColors1,
    food1,
} as const;
