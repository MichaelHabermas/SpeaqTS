import { assets } from '../assets';
import { Gender } from '../ts/enums/Gender';
import { Language } from '../ts/enums/Language';
import { ICharacter } from '../ts/interfaces/ICharacter';
import { PollyVoice } from '../utils/polly/PollyVoice';

export const characters: readonly ICharacter[] = [
    {
        id: 'Toby',
        name: {
            [Language.English]: 'Toby',
            [Language.Spanish]: 'José',
            [Language.French]: 'François',
            [Language.Italian]: 'Mattia',
            [Language.German]: 'Siegfried',
            [Language.Russian]: 'Борис',
        },
        image: assets.charBubbles.toby,
        gender: Gender.Male,
        voice: {
            [Language.English]: PollyVoice.Matthew,
            [Language.French]: PollyVoice.Remi,
            [Language.German]: PollyVoice.Hans,
            [Language.Italian]: PollyVoice.Giorgio,
            [Language.Russian]: PollyVoice.Maxim,
            [Language.Spanish]: PollyVoice.Pedro,
        }
    },
    {
        id: 'Sasha',
        name: {
            [Language.English]: 'Sasha',
            [Language.Spanish]: 'Guadalupe',
            [Language.French]: 'Sacha',
            [Language.Italian]: 'Francesca',
            [Language.German]: 'Zelda',
            [Language.Russian]: 'Наташа',
        },
        image: assets.charBubbles.sasha,
        gender: Gender.Female,
        voice: {
            [Language.English]: PollyVoice.Kendra,
            [Language.French]: PollyVoice.Lea,
            [Language.German]: PollyVoice.Vicki,
            [Language.Italian]: PollyVoice.Carla,
            [Language.Russian]: PollyVoice.Tatyana,
            [Language.Spanish]: PollyVoice.Mia,
        }
    },
    {
        id: 'Steven',
        name: {
            [Language.English]: 'Steven',
            [Language.Spanish]: 'Manuel',
            [Language.French]: 'Pierre',
            [Language.Italian]: 'Giovanni',
            [Language.German]: 'Jürgen',
            [Language.Russian]: 'Гриша',
        },
        image: assets.charBubbles.steven,
        gender: Gender.Male,
        voice: {
            [Language.English]: PollyVoice.Stephen,
            [Language.French]: PollyVoice.Mathieu,
            [Language.German]: PollyVoice.Daniel,
            [Language.Italian]: PollyVoice.Adriano,
            [Language.Russian]: PollyVoice.Maxim,
            [Language.Spanish]: PollyVoice.Andres,
        }
    },
    {
        id: 'Andrea',
        name: {
            [Language.English]: 'Andrea',
            [Language.Spanish]: 'Andrea',
            [Language.French]: 'Amélie',
            [Language.Italian]: 'Bella',
            [Language.German]: 'Hilde',
            [Language.Russian]: 'Anastassia',
        },
        image: assets.charBubbles.andrea,
        gender: Gender.Female,
        voice: {
            [Language.English]: PollyVoice.Kimberly,
            [Language.French]: PollyVoice.Celine,
            [Language.German]: PollyVoice.Marlene,
            [Language.Italian]: PollyVoice.Bianca,
            [Language.Russian]: PollyVoice.Tatyana,
            [Language.Spanish]: PollyVoice.Lupe,
        }
    },
    {
        id: 'Jessica',
        name: {
            [Language.English]: 'Jessica',
            [Language.Spanish]: 'Lucia',
            [Language.French]: 'Camille',
            [Language.Italian]: 'Giorgia',
            [Language.German]: 'Gretchen',
            [Language.Russian]: 'Оксана',
        },
        image: assets.charBubbles.jessica,
        gender: Gender.Female,
        voice: {
            [Language.English]: PollyVoice.Joanna,
            [Language.French]: PollyVoice.Lea,
            [Language.German]: PollyVoice.Hannah,
            [Language.Italian]: PollyVoice.Bianca,
            [Language.Russian]: PollyVoice.Tatyana,
            [Language.Spanish]: PollyVoice.Penelope,
        }
    },
] as const;
