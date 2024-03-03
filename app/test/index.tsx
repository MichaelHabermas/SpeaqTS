import { useRouter } from 'expo-router';
import { ReactElement, useState } from 'react';
import { View } from 'react-native';
import s from '@/app/start/_styles';
import { assets } from '@/assets';
import { ButtonMain } from '@/components/ButtonMain';
import { Screen } from '@/components/Screen';
import { ScreenHeader } from '@/components/ScreenHeader';
import AppText from '@/components/Text';
import { useAppContext } from '@/contexts/appContext/AppContextProvider';
import { ScreenName } from '@/ts/enums/ScreenName';
import { PollyVoice } from '@/utils/polly/PollyVoice';
import { useAudioContext } from '@/contexts/audioContext/AudioContextProvider';

const TestScreen = (): ReactElement => {
    const router = useRouter();
    const { unlockAllLevelOptions, gameSettings, userProfile } = useAppContext();
    const { handlePlayAudio, testAudioConnection } = useAudioContext();

    const [testConnectionResponse, setTestConnectionResponse] = useState<string>('');
    const [audioErrorMessage, setAudioErrorMessage] = useState<string>('');

    const handleTestConnection = async (): Promise<void> => {
        const audioTestResponse = await testAudioConnection();
        setTestConnectionResponse(audioTestResponse ?? '');
    };

    const handleTestPlay = (): void => {
        if (!gameSettings.currentGame || !userProfile.languageToLearn) {
            setAudioErrorMessage('CurrentGame and/or LanguageToLearn not set.');
            return;
        } else if (audioErrorMessage) {
            setAudioErrorMessage('');
        }

        handlePlayAudio("Everything is Awesome. Everything is cool when you're part of a team", PollyVoice.Kendra);
    };

    return (
        <Screen style={s.start_screen}>
            <ScreenHeader
                showLeftButton
                navLeft={(): void => router.push(ScreenName.Start)}
                navLeftIcon={assets.buttons.optionsIconLight}
            />
            <View style={{ marginTop: 100, gap: 10 }}>
                <ButtonMain textKey={'test'} onPress={handleTestPlay} />
                <AppText>{audioErrorMessage}</AppText>
                <ButtonMain textKey={'test_connections'} onPress={handleTestConnection} />
                <AppText>{testConnectionResponse}</AppText>
                <ButtonMain textKey={'unlock_levels'} onPress={unlockAllLevelOptions} />
            </View>
        </Screen>
    );
};

export default TestScreen;
