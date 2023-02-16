import React from 'react';
import { Image, View } from 'react-native';

import s from './styles';
import { assets } from '../../assets';
import NavButtonSection from '../../components/NavButtonSection';
import Screen from '../../components/Screen';
import Text from '../../components/Text';
import TriStarContainer from '../../components/TriStarContainer';
import { useAppContext } from '../../contexts/appContext/AppContextProvider';
import { IScreenNavigationProps } from '../screenTypes';

const GameOverScreen = ({ navigation }: IScreenNavigationProps): JSX.Element => {
    const { gameSettings } = useAppContext();

    /**
     * TODO: this screen needs a LOT of work
     * 1. list needed work
     * 2. style it
     * 3. scoring
     * 4. ...
     **/
    return (
        <Screen darkScreen>
            <View style={s.game_over_info_container}>
                <View style={s.banner_container}>
                    <Image source={assets.menuAssets.blueBanner} style={s.blue_banner} />
                    <View style={s.banner_text_container}>
                        <Text style={s.banner_text}>{`Level ${gameSettings.currentLevel}`}</Text>
                        <Text style={s.banner_text}>{'Complete!'}</Text>
                    </View>
                </View>
                <TriStarContainer />
                <View style={s.game_over_text_container}>
                    <Text style={s.game_over_text}>{`Deck: ${gameSettings.currentDeckName}`}</Text>
                    <Text style={s.game_over_text}>{`Next Level: ${(gameSettings?.currentLevel ?? 1) + 1}`}</Text>
                </View>
            </View>
            <NavButtonSection navigation={navigation} />
        </Screen>
    );
};

export default GameOverScreen;
