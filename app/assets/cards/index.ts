import { ImageSourcePropType } from 'react-native';
import { animals1 } from "./animals1";
import { feelings1 } from "./feelings1";
import { numbers1 } from "./numbers1";
import { numbers2 } from "./numbers2";
import { numbers3 } from "./numbers3";
import { prepositions1 } from "./prepositions";
import { shapesAndColors1 } from "./shapesAndColors1";
import { food1 } from "./food1";

const cBack: ImageSourcePropType = require('./card_back.png');
const cFront: ImageSourcePropType = require('./card_front.png');

const otherCards = {
    cBack,
    cFront,
};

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
};
