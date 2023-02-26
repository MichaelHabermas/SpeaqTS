import React from 'react';

import s from './styles';
import { assets } from '../../assets';
import { ButtonMain } from '../../components/ButtonMain';
import { Screen } from '../../components/Screen';
import { ScreenHeader } from '../../components/ScreenHeader';
import Text from '../../components/Text';
import { ScreenName } from '../../contexts/appContext/IAppContext';
import { IScreenNavigationProps } from '../screenTypes';

export const SentenceHelpScreen = ({ navigation }: IScreenNavigationProps): JSX.Element => {
    return (
        <Screen darkScreen style={s.options_screen}>
            <ScreenHeader
                showLeftButton={true}
                navLeft={(): boolean => navigation.goBack()}
                navLeftIcon={assets.buttons.backIconDark}
                showTitle
                title={'Level 1'}
                titleOffset={80}
            />
            <Text style={s.options_screen_message}>{'Dame ____, per favore. = Give me _____, please.'}</Text>
            <ButtonMain
                onPress={(): boolean => navigation.navigate(ScreenName.Start)}
                // style={s.button_text}
                title={'Continue'}
            />
        </Screen>
    );
};
