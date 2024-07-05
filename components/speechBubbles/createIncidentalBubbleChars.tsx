import { characters } from '@/data/characters';
import { IUserProfile } from '@/ts/interfaces/IUserProfile';
import { getRandomArrayElement } from '@/utils/gameLogic';
import { getIncidentalBubbleText } from './getIncidentalBubbleText';
import { ICharacter } from '@/ts/interfaces/ICharacter';
import { IIncidentals } from '@/data/incidentals/types';
import { ICommencementChars } from '@/ts/interfaces/ICommencementChars';

export const createIncidentalBubbleChars = (userProfile: IUserProfile, gameLevel: number | null, incidentals: IIncidentals): ICommencementChars => {
  const availableChars: ICharacter[] = characters.filter((char) => char.id !== userProfile.playerChar.id);
  const first: ICharacter = getRandomArrayElement(availableChars);
  const second: ICharacter = getRandomArrayElement(availableChars.filter(({ id }) => first.id !== id));
  const firstBubbleText: string = getIncidentalBubbleText(userProfile, gameLevel, first.gender, incidentals);
  const secondBubbleText: string = getIncidentalBubbleText(userProfile, gameLevel, second.gender, incidentals);

  return {
    first: { char: first, text: firstBubbleText },
    second: { char: second, text: secondBubbleText },
  };
};
