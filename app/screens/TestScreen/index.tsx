import React from 'react';
import { View } from 'react-native';

import { assets } from './../../assets';
import { ButtonMain } from './../../components/ButtonMain';
import { Screen } from './../../components/Screen';
import { ScreenHeader } from './../../components/ScreenHeader';
import { ScreenName } from './../../ts/enums/ScreenName';
import { useAudio } from './../../utils/audioLogic/useAudio';
import { IScreenNavigationProps } from './../screenTypes';
import s from './../StartScreen/styles';
import { PollyVoice } from '../../utils/polly/PollyVoice';

export const TestScreen = (props: IScreenNavigationProps): JSX.Element => {
    const { navigation } = props;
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
                    text={'TEST'}
                    onPress={(): Promise<void> => handlePlayAudio('Hello, this is just test.', PollyVoice.Joanna)}
                />
            </View>
            
        </Screen>
    );
};
