import { IIncidentals } from '@/data/incidentals/types';
import { Gender } from '@/ts/enums/Gender';
import { IUserProfile } from '@/ts/interfaces/IUserProfile';
import { getIncidental } from '@/utils/getIncidental';

export const getIncidentalBubbleText = (userProfile: IUserProfile, gameLevel: number | null, speakerGender: Gender, incidentals: IIncidentals): string => {
    const { languageToLearn, userGender } = userProfile;
    if (!languageToLearn || !gameLevel) {
        throw new Error('Missing languageToLearn || currentLevel');
    }

    return getIncidental({ incidentals, languageToLearn, speakerGender, userGender, gameLevel });
};
