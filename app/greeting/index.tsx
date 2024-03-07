import { ReactElement, useEffect, useState } from 'react';
import { View } from 'react-native';
import s from './_styles';
import { Screen } from '@/components/Screen';
import { useAppContext } from '@/contexts/appContext/AppContextProvider';
import { CommencementBubble } from '@/components/speechBubbles/CommencementBubble';
import { useRouter } from 'expo-router';
import { ScreenName } from '@/ts/enums/ScreenName';
import { ICommencementChars } from '@/ts/interfaces/ICommencementChars';
import { createIncidentalBubbleChars } from '@/components/speechBubbles/createIncidentalBubbleChars';
import { openers } from '@/data/incidentals/openers';
import { useAudioContext } from '@/contexts/audioContext/AudioContextProvider';

const Greeting = (): ReactElement => {
    const router = useRouter();
    const { gameSettings, userProfile } = useAppContext();
    const { isAudioCleared } = useAudioContext();

    const [showSecondBubble, setShowSecondBubble] = useState<boolean>(false);
    const [canProgress, setCanProgress] = useState<boolean>(false);
    const [bubbleChars] = useState<ICommencementChars>(createIncidentalBubbleChars(userProfile, gameSettings.currentLevel, openers));
    
    useEffect(() => {
        // TODO: not bad, can do better. Maybe gather into a hook
        setTimeout(() => setShowSecondBubble(true), 3000);
    }, []);

    useEffect(() => {
        setCanProgress(true);
    }, [showSecondBubble]);

    useEffect(() => {
        if (isAudioCleared && canProgress) {
            setTimeout(() => router.replace(ScreenName.GamePlay), 1000);
        }
    }, [canProgress, isAudioCleared]);

    return (
        <Screen style={s.start_screen}>
            <View style={s.bubblesContainer}>
                <CommencementBubble bubbleChar={bubbleChars.first} />
                {showSecondBubble && <CommencementBubble bubbleChar={bubbleChars.second} isReversed />}
            </View>
        </Screen>
    );
};

export default Greeting;
