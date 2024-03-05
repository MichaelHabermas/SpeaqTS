import { ReactElement, useEffect, useState } from 'react';
import { View } from 'react-native';
import s from './_styles';
import { Screen } from '@/components/Screen';
import { useAppContext } from '@/contexts/appContext/AppContextProvider';
import { CommencementBubble, ICommencementChar } from '@/components/CommencementBubble';
import { getRandomArrayElement } from '@/utils/gameLogic';
import { characters } from '@/data/characters';
import { ICharacter } from '@/ts/interfaces/ICharacter';
import { getIncidental } from '@/utils/getIncidental';
import { openers } from '@/data/incidentals/openers';
import { Gender } from '@/ts/enums/Gender';
import { IUserProfile } from '@/ts/interfaces/IUserProfile';
import { useRouter } from 'expo-router';
import { ScreenName } from '@/ts/enums/ScreenName';
import { ButtonMain } from '@/components/ButtonMain';

interface ICommencementChars {
    first: ICommencementChar;
    second: ICommencementChar;
}

const getBubbleText = (userProfile: IUserProfile, gameLevel: number | null, speakerGender: Gender): string => {
    const { languageToLearn, userGender } = userProfile;
    if (!languageToLearn || !gameLevel) {
        throw new Error('Missing languageToLearn || currentLevel');
    }

    return getIncidental({
        incidentals: openers,
        language: languageToLearn,
        speakerGender,
        userGender,
        gameLevel,
    });
};

const createBubbleChars = (userProfile: IUserProfile, gameLevel: number | null): ICommencementChars => {
    const first: ICharacter = getRandomArrayElement(characters);
    const second: ICharacter = getRandomArrayElement(characters.filter(({ id }) => first.id !== id));
    const firstBubbleText: string = getBubbleText(userProfile, gameLevel, first.gender);
    const secondBubbleText: string = getBubbleText(userProfile, gameLevel, second.gender);

    return {
        first: { char: first, text: firstBubbleText },
        second: { char: second, text: secondBubbleText },
    };
};

const Greeting = (): ReactElement => {
    const router = useRouter();
    const { gameSettings, userProfile } = useAppContext();
    // const { handlePlayAudio } = useAudioContext();

    const [showSecondBubble, setShowSecondBubble] = useState<boolean>(false);
    const [bubbleChars] = useState<ICommencementChars>(createBubbleChars(userProfile, gameSettings.currentLevel));
    
    useEffect(() => {
        // TODO: do better
        setTimeout(() => setShowSecondBubble(true), 2000);
    }, []);

    return (
        <Screen style={s.start_screen}>
            <View style={s.bubblesContainer}>
                <CommencementBubble bubbleChar={bubbleChars.first} />
                {showSecondBubble && <CommencementBubble bubbleChar={bubbleChars.second} isReversed />}
            </View>
            <ButtonMain onPress={(): void => router.replace(ScreenName.GamePlay)} textKey={'continue'} />
        </Screen>
    );
};

export default Greeting;
