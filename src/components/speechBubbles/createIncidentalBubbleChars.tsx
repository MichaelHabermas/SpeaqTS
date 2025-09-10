import { IUserProfile } from '@/src/ts/interfaces/IUserProfile';
import { getRandomArrayElement } from '@/src/utils/gameLogic';
import { getIncidentalBubbleText } from './getIncidentalBubbleText';
import { IGameCharacter } from '@/src/ts/interfaces/ICharacter';
import { IIncidentals } from '@/src/data/incidentals/types';
import { ICommencementChars } from '@/src/ts/interfaces/ICommencementChars';

export const createIncidentalBubbleChars = (
  userProfile: IUserProfile,
  gameLevel: number | null,
  incidentals: IIncidentals,
  gameChars: IGameCharacter[],
): ICommencementChars => {
  const availableChars: IGameCharacter[] = gameChars.filter((char) => char.id !== userProfile.playerChar.id);
  const first: IGameCharacter = getRandomArrayElement(availableChars);
  const second: IGameCharacter = getRandomArrayElement(availableChars.filter(({ id }) => first.id !== id));
  const firstBubbleText: string = getIncidentalBubbleText(userProfile, gameLevel, first.gender, incidentals);
  const secondBubbleText: string = getIncidentalBubbleText(userProfile, gameLevel, second.gender, incidentals);

  return {
    first: { char: first, text: firstBubbleText },
    second: { char: second, text: secondBubbleText },
  };
};
