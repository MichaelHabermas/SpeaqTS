import { ReactElement, useState } from 'react';
import { View } from 'react-native';

import s from './../StartScreen/styles';
import { assets } from '../../assets';
import { ButtonMain } from '../../components/ButtonMain';
import { Screen } from '../../components/Screen';
import { ScreenHeader } from '../../components/ScreenHeader';
import Text from '../../components/Text';
import { useAppContext } from '../../contexts/appContext/AppContextProvider';
import { IScreenNavigationProps } from '../../navigation/navigationTypes';
import { ScreenName } from '../../ts/enums/ScreenName';
import { useAudio } from '../../utils/audioLogic/useAudio';
import { PollyVoice } from '../../utils/polly/PollyVoice';

export const TestScreen = (props: IScreenNavigationProps): ReactElement => {
    const { navigation } = props;

    const { unlockAllLevelOptions } = useAppContext();
    const { handlePlayAudio, testAudioConnection } = useAudio();

    const [test, setRes] = useState<string>('');

    const handleTestConnection = async (): Promise<void> => {
        setRes(await testAudioConnection());
    };

    const handleTestPlay = (): void => {
        handlePlayAudio('Everything is Awesome.', PollyVoice.Kendra);
    };

    return (
        <Screen style={s.start_screen}>
            <ScreenHeader
                showLeftButton
                navLeft={(): boolean => navigation.navigate(ScreenName.Start)}
                navLeftIcon={assets.buttons.optionsIconLight}
            />
            <View style={{ marginTop: 100, gap: 10 }}>
                <ButtonMain textKey={'test'} onPress={handleTestPlay} />
                <ButtonMain textKey={'test_connections'} onPress={handleTestConnection} />
                <Text>{test}</Text>
                <ButtonMain textKey={'unlock_levels'} onPress={unlockAllLevelOptions} />
            </View>
        </Screen>
    );
};
