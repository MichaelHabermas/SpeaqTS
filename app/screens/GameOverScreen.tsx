import React, { useContext } from 'react';
import { View } from 'react-native';

import NavButtonSection from '../components/NavButtonSection';
import Screen from '../components/Screen';
import Text from '../components/Text';
import AppContext from '../contexts/appContext/appContext';
import { IAppContext } from '../contexts/appContext/IAppContext';
import { IScreenNavigationProps } from './screenTypes';

const GameOverScreen = ({ navigation }: IScreenNavigationProps): JSX.Element => {
    const { gameSettings, styles, userProfile } = useContext<IAppContext>(AppContext);

    /**
     * TODO: this screen needs a LOT of work
     * 1. list needed work
     * 2. style it
     * 3. scoring
     * 4. ...
     **/
    return (
        <Screen darkScreen>
            <View style={styles.gameOverTextContainer}>
                <Text style={styles.gameOverText}>{`Level ${gameSettings.currentLevel} Complete!`}</Text>
                <Text style={styles.gameOverText}>{`Language: ${userProfile.languageToLearn}`}</Text>
                <Text style={styles.gameOverText}>{`Deck: ${gameSettings.currentDeckName}`}</Text>
                <Text style={styles.gameOverText}>{`Next Level: ${gameSettings?.currentLevel ?? 1 + 1}`}</Text>
            </View>
            <NavButtonSection navigation={navigation} />
        </Screen>
    );
};

export default GameOverScreen;
