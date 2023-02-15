import React, { useContext } from 'react';

import { assets } from '../assets';
import OptionsButton from '../components/OptionsButton';
import Screen from '../components/Screen';
import ScreenHeader from '../components/ScreenHeader';
import Text, { FontEnum } from '../components/Text';
import AppContext from '../contexts/appContext/appContext';
import { IAppContext, ScreenName } from '../contexts/appContext/IAppContext';
import { IScreenNavigationProps } from './screenTypes';

const OptionsScreen = ({ navigation }: IScreenNavigationProps) => {
    const { styles } = useContext<IAppContext>(AppContext);

    return (
        <Screen darkScreen style={styles.optionsScreen}>
            <ScreenHeader
                showLeftButton
                navLeft={() => navigation.goBack()}
                navLeftIcon={assets.buttons.backIconDark}
                showTitle
                title={'Options'}
                titleOffset={80}
            />
            <Text style={styles.optionsScreenMessage}>{'Exit to Home?'}</Text>
            <Text fontFam={FontEnum.alfa} style={styles.optionsScreenSubMessage}>
                {'all progress this session will be lost'}
            </Text>
            <OptionsButton
                onPress={() => navigation.navigate(ScreenName.Start)}
                style={styles.buttonText}
                btnText={'EXIT'}
            />
        </Screen>
    );
};

export default OptionsScreen;
