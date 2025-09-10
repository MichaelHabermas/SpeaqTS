import { assets } from '@/src/assets';
import { Gender } from '@/src/ts/enums/Gender';
import { Language } from '@/src/ts/enums/Language';
import { CharacterVoice, ICharacter } from '@/src/ts/interfaces/ICharacter';
import { PollyVoice } from '@/src/utils/polly/PollyVoice';

export const maleVoices: CharacterVoice = {
  [Language.English]: PollyVoice.Matthew,
  [Language.French]: PollyVoice.Remi,
  [Language.German]: PollyVoice.Hans,
  [Language.Italian]: PollyVoice.Giorgio,
  [Language.Russian]: PollyVoice.Maxim,
  [Language.Spanish]: PollyVoice.Pedro,
};
export const femaleVoices: CharacterVoice = {
  [Language.English]: PollyVoice.Kendra,
  [Language.French]: PollyVoice.Lea,
  [Language.German]: PollyVoice.Vicki,
  [Language.Italian]: PollyVoice.Carla,
  [Language.Russian]: PollyVoice.Tatyana,
  [Language.Spanish]: PollyVoice.Mia,
};

export const characters: ICharacter[] = [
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
    bubble: assets.chars.bubbles.jessica,
    icon: assets.chars.icons.jessica,
    gender: Gender.Female,
    charVoice: femaleVoices,
  },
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
    bubble: assets.chars.bubbles.toby,
    icon: assets.chars.icons.toby,
    gender: Gender.Male,
    charVoice: maleVoices,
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
    bubble: assets.chars.bubbles.sasha,
    icon: assets.chars.icons.sasha,
    gender: Gender.Female,
    charVoice: femaleVoices,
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
    bubble: assets.chars.bubbles.steven,
    icon: assets.chars.icons.steven,
    gender: Gender.Male,
    charVoice: maleVoices,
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
    bubble: assets.chars.bubbles.andrea,
    icon: assets.chars.icons.andrea,
    gender: Gender.Female,
    charVoice: femaleVoices,
  },
] as const;
