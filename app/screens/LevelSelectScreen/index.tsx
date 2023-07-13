import React, { useState } from 'react';
import { Image, View } from 'react-native';

import s from './styles';
import { assets } from '../../assets';
import { DeckSelectionContainer } from '../../components/DeckSelectionContainer';
import { LevelSelectionContainer } from '../../components/LevelSelectionContainer';
import { MenuButton } from '../../components/MenuButton';
import { Screen } from '../../components/Screen';
import { ScreenHeader } from '../../components/ScreenHeader';
import { useAppContext } from '../../contexts/appContext/AppContextProvider';
import { ScreenName } from '../../ts/enums/ScreenName';
import { useStorage } from '../../utils/appStorage/useStorage';
import { IScreenNavigationProps } from '../screenTypes';

export const LevelSelectScreen = ({ navigation }: IScreenNavigationProps): JSX.Element => {
    const { gameSettings } = useAppContext();
    // const { languageFilesLoaded } = useStorage();

    // Level or Deck (TODO: coming soon game choice, will need to change)
    const [menuChoice, setMenuChoice] = useState<boolean>(true);

    const handleGoBack = (): void => {
        navigation.navigate(ScreenName.Start);
    };

    // if (!languageFilesLoaded) { // TODO: this is a placeholder, will need to change, make a component
    //     return (<Screen darkScreen>
    //         <Image source={assets.menuAssets.betaTitle} />
    //     </Screen>);
    // }

    return (
        <Screen darkScreen>
            <ScreenHeader
                showLeftButton
                navLeft={handleGoBack}
                navLeftIcon={assets.buttons.backIconDark}
                showRightButton={!!gameSettings.currentLevel && !!gameSettings.currentDeckName}
                navRight={(): boolean => navigation.navigate(ScreenName.GamePlay)}
                navRightIcon={assets.buttons.forwardIconDark}
                showTitle
                title={'Level Select'}
            />
            <View style={s.selections}>
                <MenuButton chosen={menuChoice} onPress={(): void => setMenuChoice(true)} title={'Level'} />
                <MenuButton chosen={!menuChoice} onPress={(): void => setMenuChoice(false)} title={'Deck'} />
            </View>
            {menuChoice ? <LevelSelectionContainer /> : <DeckSelectionContainer />}
        </Screen>
    );
};
