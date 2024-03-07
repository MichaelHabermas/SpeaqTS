import { characters } from '@/data/characters';
import { IUserProfile } from '@/ts/interfaces/IUserProfile';
import { getRandomArrayElement } from '@/utils/gameLogic';
import { getIncidentalBubbleText } from './getIncidentalBubbleText';
import { ICharacter } from '@/ts/interfaces/ICharacter';
import { IIncidentals } from '@/data/incidentals/types';
import { ICommencementChars } from '@/ts/interfaces/ICommencementChars';

export const createIncidentalBubbleChars = (userProfile: IUserProfile, gameLevel: number | null, incidentals: IIncidentals): ICommencementChars => {
    const first: ICharacter = getRandomArrayElement(characters);
    const second: ICharacter = getRandomArrayElement(characters.filter(({ id }) => first.id !== id));
    const firstBubbleText: string = getIncidentalBubbleText(userProfile, gameLevel, first.gender, incidentals);
    const secondBubbleText: string = getIncidentalBubbleText(userProfile, gameLevel, second.gender, incidentals);

    return {
        first: { char: first, text: firstBubbleText },
        second: { char: second, text: secondBubbleText },
    };
};
