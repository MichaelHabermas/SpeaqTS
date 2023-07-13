// import { assets } from '../../assets';
// import { Language } from '../../ts/enums/Language';
// import { ICard } from '../../ts/interfaces/ICard';

// import { deckShuffle } from '.';


// describe('Sanity Test: Utils', () => {
//     it('Is Running', () => {
//         const test1 = 1;
//         expect(test1).toBe(1);
//         expect(test1).not.toBe(2);
//     });
// });

// describe('deckShuffle', () => {
//     // create a sample deck with some cards flipped
//     const sampleDeck: ICard[] = [
//         {
//             id: '1',
//             image: assets.cards.food1.bread,
//             isFlipped: false,
//             languages: {
//                 [Language.English]: 'a loaf of bread',
//                 [Language.Spanish]: 'una barra de pan',
//                 [Language.French]: 'une pâte de pain',
//                 [Language.Italian]: 'una fetta di pane',
//                 [Language.German]: 'ein Teig',
//                 [Language.Russian]: 'буханка хлеба',
//             },
//         },
//         {
//             id: '2',
//             image: assets.cards.food1.cheese,
//             isFlipped: false,
//             languages: {
//                 [Language.English]: 'a piece of cheese',
//                 [Language.Spanish]: 'un pedazo de queso',
//                 [Language.French]: 'un morceau de fromage',
//                 [Language.Italian]: 'una fetta di formaggio',
//                 [Language.German]: 'ein Stück Käse',
//                 [Language.Russian]: 'кусок сыра',
//             },
//         },
//         {
//             id: '3',
//             image: assets.cards.food1.chicken,
//             isFlipped: false,
//             languages: {
//                 [Language.English]: 'a piece of chicken',
//                 [Language.Spanish]: 'un trozo de pollo',
//                 [Language.French]: 'un morceau de poulet',
//                 [Language.Italian]: 'una fetta di pollo',
//                 [Language.German]: 'ein Stück Käse',
//                 [Language.Russian]: 'кусок сыра',
//             },
//         },
//     ];

//     it('should return a new array with all cards un-flipped and shuffled by the shuffler function', () => {
//         const shuffledDeck = deckShuffle(sampleDeck);
//         expect(shuffledDeck).not.toBe(sampleDeck); // check that a new array is returned
//         expect(shuffledDeck.every((card) => !card.isFlipped)).toBe(true); // check that all cards are un-flipped
//     });
// });
