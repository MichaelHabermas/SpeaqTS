import React, { useContext, useEffect, useState } from 'react';
import { View } from 'react-native';

import { assets } from '../assets';
import DeckSelectionContainer from '../components/DeckSelectionContainer';
import LevelSelectionContainer from '../components/LevelSelectionContainer';
import MenuButton from '../components/MenuButton';
import Screen from '../components/Screen';
import ScreenHeader from '../components/ScreenHeader';
import AppContext from '../contexts/appContext/appContext';
import { DeckName, IAppContext, IGameDeck, IGameLevel, ScreenName } from '../contexts/appContext/IAppContext';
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
const deckOptionsTest: IGameDeck[] = [
    { name: DeckName.Numbers1, unlocked: true, completed: false, isSelected: false },
    { name: DeckName.Numbers2, unlocked: true, completed: false, isSelected: false },
    { name: DeckName.Numbers3, unlocked: true, completed: false, isSelected: false },
    { name: DeckName.Food1, unlocked: true, completed: false, isSelected: false },
    { name: DeckName.Animals1, unlocked: true, completed: false, isSelected: false },
    { name: DeckName.Feelings1, unlocked: true, completed: false, isSelected: false },
    {
        name: DeckName.Prepositions1,
        unlocked: true,
        completed: false,
        isSelected: false,
    },
    {
        name: DeckName.ShapesAndColors1,
        unlocked: true,
        completed: false,
        isSelected: false,
    },
];

const LevelSelectScreen = ({ navigation }: IScreenNavigationProps): JSX.Element => {
    const { gameSettings, setGameSettings, styles } = useContext<IAppContext>(AppContext);

    // Level or Deck (coming soon game choice)
    const [menuChoice, setMenuChoice] = useState<boolean>(true);

    // TODO: these should be renamed;  options, choices, but not cards
    const [levelOptions, setLevelOptions] = useState<IGameLevel[]>(levelOptionsTest);
    const [deckOptions, setDeckOptions] = useState<IGameDeck[]>(deckOptionsTest);

    useEffect(() => {
        handleLevelSelection(gameSettings.currentLevel);
        // needed because of the way the local temp data is structured
        if (gameSettings.currentDeckName) {
            handleDeckSelection(gameSettings.currentDeckName);
        }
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

    const handleDeckSelection = (deckName: DeckName): void => {
        setDeckOptions(
            deckOptions.map((deck) => {
                return deck.name === deckName ? { ...deck, isSelected: true } : { ...deck, isSelected: false };
            }),
        );
        setGameSettings({ ...gameSettings, currentDeckName: deckName });
    };

    const handleSaveCurrentGameSettings = (): void => {
        if (gameSettings.currentDeckName) {
            // what do I do with this?
            // dispatch(setCurrentGame(newGameSettings));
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
                <MenuButton
                    chosen={menuChoice}
                    onPress={() => setMenuChoice(true)}
                    // TODO: style not currently used, fix it
                    style={styles.selectionItem}
                    title={'Level'}
                />
                <MenuButton
                    chosen={!menuChoice}
                    onPress={() => setMenuChoice(false)}
                    // TODO: style not currently used, fix it
                    style={styles.selectionItem}
                    title={'Deck'}
                />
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
