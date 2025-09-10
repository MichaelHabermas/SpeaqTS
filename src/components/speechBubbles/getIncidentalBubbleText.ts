import { IIncidentals } from '@/src/data/incidentals/types';
import { Gender } from '@/src/ts/enums/Gender';
import { IUserProfile } from '@/src/ts/interfaces/IUserProfile';
import { CHOOSE_OPTION_TRANSLATION_KEY } from '@/src/utils/constants';
import { getIncidental } from '@/src/utils/getIncidental';

export const getIncidentalBubbleText = (userProfile: IUserProfile, gameLevel: number | null, speakerGender: Gender, incidentals: IIncidentals): string => {
  const { languageToLearn, userGender } = userProfile;
  if (!languageToLearn || !gameLevel || languageToLearn === CHOOSE_OPTION_TRANSLATION_KEY) {
    throw new Error('Missing languageToLearn or currentLevel: getIncidentalBubbleText');
  }

  return getIncidental({ incidentals, languageToLearn, speakerGender, userGender, gameLevel });
};
