import React, { useState } from 'react';
import { View } from 'react-native';

import s from './styles';
import { assets } from '../../assets';
import DeckSelectionContainer from '../../components/DeckSelectionContainer';
import LevelSelectionContainer from '../../components/LevelSelectionContainer';
import MenuButton from '../../components/MenuButton';
import Screen from '../../components/Screen';
import ScreenHeader from '../../components/ScreenHeader';
import { useAppContext } from '../../contexts/appContext/AppContextProvider';
import { ScreenName } from '../../contexts/appContext/IAppContext';
import { IScreenNavigationProps } from '../screenTypes';

const LevelSelectScreen = ({ navigation }: IScreenNavigationProps): JSX.Element => {
    const { gameSettings, deckOptions, handleDeckSelection, handleLevelSelection, levelOptions } =
        useAppContext();

    // Level or Deck (TODO: coming soon game choice, will need to change)
    const [menuChoice, setMenuChoice] = useState<boolean>(true);

    const handleGoBack = (): void => {
        navigation.navigate(ScreenName.Start);
    };

    return (
        <Screen darkScreen>
            <ScreenHeader
                showLeftButton
                navLeft={handleGoBack}
                navLeftIcon={assets.buttons.backIconDark}
                showRightButton={!!gameSettings.currentLevel && !!gameSettings.currentDeckName}
                navRight={() => navigation.navigate(ScreenName.GamePlay)}
                navRightIcon={assets.buttons.forwardIconDark}
                showTitle
                title={'Level Select'}
            />
            <View style={s.selections}>
                <MenuButton chosen={menuChoice} onPress={() => setMenuChoice(true)} title={'Level'} />
                <MenuButton chosen={!menuChoice} onPress={() => setMenuChoice(false)} title={'Deck'} />
            </View>
            {menuChoice ? (
                <LevelSelectionContainer levelCards={levelOptions} handleLevelSelection={handleLevelSelection} />
            ) : (
                <DeckSelectionContainer deckCards={deckOptions} handleDeckSelection={handleDeckSelection} />
            )}
        </Screen>
    );
};

export default LevelSelectScreen;
