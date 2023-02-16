import React from 'react';

import s from './styles';
import { assets } from '../../assets';
import OptionsButton from '../../components/OptionsButton';
import Screen from '../../components/Screen';
import ScreenHeader from '../../components/ScreenHeader';
import Text, { FontEnum } from '../../components/Text';
import { useAppContext } from '../../contexts/appContext/AppContextProvider';
import { ScreenName } from '../../contexts/appContext/IAppContext';
import { IScreenNavigationProps } from '../screenTypes';

const OptionsResetScreen = ({ navigation }: IScreenNavigationProps): JSX.Element => {
    const { resetProfile } = useAppContext();

    const handleReset = (): void => {
        resetProfile();
        navigation.navigate(ScreenName.Start);
    };

    return (
        <Screen darkScreen style={s.options_screen}>
            <ScreenHeader
                showLeftButton
                navLeft={() => navigation.navigate(ScreenName.Start)}
                navLeftIcon={assets.buttons.backIconDark}
                showTitle
                title={'Options'}
                titleOffset={80}
            />
            <Text style={s.message}>{'Reset Profile and Progress?'}</Text>
            <Text fontFam={FontEnum.alfa} style={s.sub_message}>
                {'WARNING: This will reset all progress and achievements, and cannot be undone.'}
            </Text>
            <OptionsButton onPress={handleReset} style={s.button_text} btnText={'RESET'} />
        </Screen>
    );
};

export default OptionsResetScreen;
