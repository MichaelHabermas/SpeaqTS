import React, { useContext, useEffect, useState } from 'react';
import { View } from 'react-native';

import { assets } from '../assets';
import DeckSelectionContainer from '../components/DeckSelectionContainer';
import LevelSelectionContainer from '../components/LevelSelectionContainer';
import MenuButton from '../components/MenuButton';
import Screen from '../components/Screen';
import ScreenHeader from '../components/ScreenHeader';
import AppContext from '../contexts/appContext/appContext';
import { IAppContext, IGameLevel, ScreenName } from '../contexts/appContext/IAppContext';
import { IScreenNavigationProps } from './screenTypes';

// TODO: this isn't right, fix this whole dang thing
const levelOptionsTest: IGameLevel[] = [
    { level: 1, unlocked: true, completed: false, isSelected: false },
    { level: 2, unlocked: true, completed: false, isSelected: false },
    { level: 3, unlocked: true, completed: false, isSelected: false },
    { level: 4, unlocked: true, completed: false, isSelected: false },
    { level: 5, unlocked: true, completed: false, isSelected: false },
    { level: 6, unlocked: true, completed: false, isSelected: false },
    { level: 7, unlocked: true, completed: false, isSelected: false },
    { level: 8, unlocked: true, completed: false, isSelected: false },
    { level: 9, unlocked: true, completed: false, isSelected: false },
    { level: 10, unlocked: true, completed: false, isSelected: false },
    { level: 11, unlocked: true, completed: false, isSelected: false },
    { level: 12, unlocked: true, completed: false, isSelected: false },
    { level: 13, unlocked: true, completed: false, isSelected: false },
    { level: 14, unlocked: true, completed: false, isSelected: false },
    { level: 15, unlocked: true, completed: false, isSelected: false },
];

const LevelSelectScreen = ({ navigation }: IScreenNavigationProps): JSX.Element => {
    const { gameSettings, setGameSettings, styles, deckOptions, handleDeckSelection } =
        useContext<IAppContext>(AppContext);

    // Level or Deck (coming soon game choice)
    const [menuChoice, setMenuChoice] = useState<boolean>(true);

    // TODO: these should be renamed;  options, choices, but not cards
    const [levelOptions, setLevelOptions] = useState<IGameLevel[]>(levelOptionsTest);

    useEffect(() => {
        handleLevelSelection(gameSettings.currentLevel);
    }, []);

    const handleGoBack = (): void => {
        navigation.navigate(ScreenName.Start);
    };

    const handleLevelSelection = (level: number): void => {
        setLevelOptions(
            levelOptions.map((card) => {
                return card.level === level ? { ...card, isSelected: true } : { ...card, isSelected: false };
            }),
        );
        setGameSettings({ ...gameSettings, currentLevel: level });
    };

    const handleSaveCurrentGameSettings = (): void => {
        if (gameSettings.currentDeckName) {
            navigation.navigate(ScreenName.GamePlay);
        }
    };

    return (
        <Screen darkScreen>
            <ScreenHeader
                showLeftButton
                navLeft={handleGoBack}
                navLeftIcon={assets.buttons.backIconDark}
                showRightButton={!!gameSettings.currentLevel && !!gameSettings.currentDeckName}
                navRight={handleSaveCurrentGameSettings}
                navRightIcon={assets.buttons.forwardIconDark}
                showTitle
                title={'Level Select'}
            />
            <View style={styles.selections}>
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
