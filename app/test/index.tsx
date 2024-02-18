import { useRouter } from 'expo-router';
import { ReactElement, useEffect, useState } from 'react';
import { View } from 'react-native';
import s from '@/app/start/_styles';
import { assets } from '@/assets';
import { ButtonMain } from '@/components/ButtonMain';
import { Screen } from '@/components/Screen';
import { ScreenHeader } from '@/components/ScreenHeader';
import AppText from '@/components/Text';
import { useAppContext } from '@/contexts/appContext/AppContextProvider';
import { ScreenName } from '@/ts/enums/ScreenName';
import { useAudio } from '@/utils/audioLogic/useAudio';
import { PollyVoice } from '@/utils/polly/PollyVoice';

const TestScreen = (): ReactElement => {
    const router = useRouter();
    const { unlockAllLevelOptions } = useAppContext();
    const { handlePlayAudio, testAudioConnection } = useAudio();

    const [test, setRes] = useState<string>('');

    const handleTestConnection = async (): Promise<void> => {
        setRes(await testAudioConnection());
    };

    const handleTestPlay = (): void => {
        handlePlayAudio('Everything is Awesome.', PollyVoice.Kendra);
    };

    useEffect(() => {
        console.log('TestScreen');
    }, []);

    return (
        <Screen style={s.start_screen}>
            <ScreenHeader
                showLeftButton
                navLeft={(): void => router.push(ScreenName.Start)}
                navLeftIcon={assets.buttons.optionsIconLight}
            />
            <View style={{ marginTop: 100, gap: 10 }}>
                <ButtonMain textKey={'test'} onPress={handleTestPlay} />
                <ButtonMain textKey={'test_connections'} onPress={handleTestConnection} />
                <AppText>{test}</AppText>
                <ButtonMain textKey={'unlock_levels'} onPress={unlockAllLevelOptions} />
            </View>
        </Screen>
    );
};

export default TestScreen;
