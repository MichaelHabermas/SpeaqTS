import { ReactElement } from 'react';
import { View } from 'react-native';

import s from './../StartScreen/styles';
import { assets } from '../../assets';
import { ButtonMain } from '../../components/ButtonMain';
import { Screen } from '../../components/Screen';
import { ScreenHeader } from '../../components/ScreenHeader';
import { useAppContext } from '../../contexts/appContext/AppContextProvider';
import { IScreenNavigationProps } from '../../navigation/navigationTypes';
import { ScreenName } from '../../ts/enums/ScreenName';
import { useAudio } from '../../utils/audioLogic/useAudio';
import { PollyVoice } from '../../utils/polly/PollyVoice';

export const TestScreen = (props: IScreenNavigationProps): ReactElement => {
    const { navigation } = props;

    const { unlockAllLevelOptions } = useAppContext();
    const { handlePlayAudio } = useAudio();

    return (
        <Screen style={s.start_screen}>
            <ScreenHeader
                showLeftButton
                navLeft={(): boolean => navigation.navigate(ScreenName.Start)}
                navLeftIcon={assets.buttons.optionsIconLight}
            />
            <View style={{ marginTop: 100 }}>
                <ButtonMain
                    textKey={'test'}
                    onPress={(): Promise<void> => handlePlayAudio('Hello, this is just test.', PollyVoice.Joanna)}
                />
                <ButtonMain textKey={'unlock_levels'} onPress={unlockAllLevelOptions} />
            </View>
        </Screen>
    );
};
