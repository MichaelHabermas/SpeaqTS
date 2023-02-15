import React from 'react';

import { assets } from '../../assets';
import ButtonMain from '../../components/ButtonMain';
import Screen from '../../components/Screen';
import ScreenHeader from '../../components/ScreenHeader';
import Text from '../../components/Text';
import { useAppContext } from '../../contexts/appContext/AppContextProvider';
import { ScreenName } from '../../contexts/appContext/IAppContext';
import { IScreenNavigationProps } from '../screenTypes';

const SentenceHelpScreen = ({ navigation }: IScreenNavigationProps) => {
    const { styles } = useAppContext();

    return (
        <Screen darkScreen style={styles.optionsScreen}>
            <ScreenHeader
                showLeftButton={true}
                navLeft={() => navigation.goBack()}
                navLeftIcon={assets.buttons.backIconDark}
                showTitle
                title={'Level 1'}
                titleOffset={80}
            />
            <Text style={styles.optionsScreenMessage}>{'Dame ____, per favore. = Give me _____, please.'}</Text>
            <ButtonMain
                onPress={() => navigation.navigate(ScreenName.Start)}
                // style={styles.buttonText}
                title={'Continue'}
            />
        </Screen>
    );
};

export default SentenceHelpScreen;
