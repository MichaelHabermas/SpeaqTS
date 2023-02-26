import React from 'react';

import s from './styles';
import { assets } from '../../assets';
import { OptionsButton } from '../../components/OptionsButton';
import { Screen } from '../../components/Screen';
import { ScreenHeader } from '../../components/ScreenHeader';
import Text, { FontEnum } from '../../components/Text';
import { ScreenName } from '../../contexts/appContext/IAppContext';
import { IScreenNavigationProps } from '../screenTypes';

export const OptionsScreen = ({ navigation }: IScreenNavigationProps): JSX.Element => {
    return (
        <Screen darkScreen style={s.options_screen}>
            <ScreenHeader
                showLeftButton
                navLeft={(): boolean => navigation.goBack()}
                navLeftIcon={assets.buttons.backIconDark}
                showTitle
                title={'Options'}
                titleOffset={80}
            />
            <Text style={s.options_screen_message}>{'Exit to Home?'}</Text>
            <Text fontFam={FontEnum.alfa} style={s.options_screen_sub_message}>
                {'all progress this session will be lost'}
            </Text>
            <OptionsButton
                onPress={(): boolean => navigation.navigate(ScreenName.Start)}
                style={s.button_text}
                btnText={'EXIT'}
            />
        </Screen>
    );
};
