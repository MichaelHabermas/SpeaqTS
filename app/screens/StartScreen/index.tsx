import React from 'react';
import { Image, ImageStyle, StyleProp } from 'react-native';

import s from './styles';
import { assets } from '../../assets';
import { ButtonMain } from '../../components/ButtonMain';
import Screen from '../../components/Screen';
import ScreenHeader from '../../components/ScreenHeader';
import { useAppContext } from '../../contexts/appContext/AppContextProvider';
import { ScreenName } from '../../contexts/appContext/IAppContext';
import { IScreenNavigationProps } from '../screenTypes';

const StartScreen = (props: IScreenNavigationProps): JSX.Element => {
    const { navigation } = props;
    s;

    const { isProfileCreated } = useAppContext();

    const { OptionsReset, UserProfile, LevelSelect } = ScreenName;

    return (
        <Screen style={s.start_screen}>
            <ScreenHeader
                showLeftButton
                navLeft={(): void => {
                    navigation.navigate(OptionsReset);
                }}
                navLeftIcon={assets.buttons.optionsIconLight}
                // TODO: this is where the store btn will go
            />

            {/* TODO: 1 look at the way style is cast, and maybe find a better way */}

            <Image source={assets.menuAssets.speaqLogo} style={s.logo as StyleProp<ImageStyle>} />
            <ButtonMain
                title={'Start'}
                onPress={(): void => {
                    navigation.navigate(isProfileCreated ? LevelSelect : UserProfile);
                }}
            />
        </Screen>
    );
};

export default StartScreen;
