import React, { useContext } from 'react';
import { Image, View } from 'react-native';

import { assets } from '../assets';
import NavButtonSection from '../components/NavButtonSection';
import Screen from '../components/Screen';
import Text from '../components/Text';
import TriStarContainer from '../components/TriStarContainer';
import AppContext from '../contexts/appContext/appContext';
import { IAppContext } from '../contexts/appContext/IAppContext';
import { IScreenNavigationProps } from './screenTypes';

const GameOverScreen = ({ navigation }: IScreenNavigationProps): JSX.Element => {
    const { gameSettings, styles } = useContext<IAppContext>(AppContext);

    /**
     * TODO: this screen needs a LOT of work
     * 1. list needed work
     * 2. style it
     * 3. scoring
     * 4. ...
     **/
    return (
        <Screen darkScreen>
            <View style={styles.gameOverInfoContainer}>
                <View style={styles.bannerContainer}>
                    <Image source={assets.menuAssets.blueBanner} style={styles.blueBanner} />
                    <View style={styles.bannerTextContainer}>
                        <Text style={styles.bannerText}>{`Level ${gameSettings.currentLevel}`}</Text>
                        <Text style={styles.bannerText}>{'Complete!'}</Text>
                    </View>
                </View>
                <TriStarContainer />
                <View style={styles.gameOverTextContainer}>
                    <Text style={styles.gameOverText}>{`Deck: ${gameSettings.currentDeckName}`}</Text>
                    <Text style={styles.gameOverText}>{`Next Level: ${gameSettings?.currentLevel ?? 1 + 1}`}</Text>
                </View>
            </View>
            <NavButtonSection navigation={navigation} />
        </Screen>
    );
};

export default GameOverScreen;
