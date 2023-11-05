import { Image, ImageStyle, StyleProp } from 'react-native';

import s from './styles';
import { assets } from '../../assets';
import { ButtonMain } from '../../components/ButtonMain';
import { Screen } from '../../components/Screen';
import { ScreenHeader } from '../../components/ScreenHeader';
import { useAppContext } from '../../contexts/appContext/AppContextProvider';
import { ScreenName } from '../../ts/enums/ScreenName';
import { IScreenNavigationProps } from '../screenTypes';

export const StartScreen = (props: IScreenNavigationProps): JSX.Element => {
    const { navigation } = props;

    const { isProfileCreated } = useAppContext();

    // TODO: fix this thrown error? Is it even a problem?
    const showTestButton = process.env.NODE_ENV === 'development';
    const { OptionsReset, UserProfile, LevelSelect, Test } = ScreenName;

    // TODO: 1 look at the way style is cast (as StyleProp<ImageStyle>), and maybe find a better way?
    return (
        <Screen style={s.start_screen}>
            <ScreenHeader
                showLeftButton
                navLeft={(): boolean => navigation.navigate(OptionsReset)}
                navLeftIcon={assets.buttons.optionsIconLight}
                // TODO: this is where the store btn will go
            />

            <Image source={assets.menuAssets.betaTitle} style={s.logo as StyleProp<ImageStyle>} />
            <ButtonMain
                textKey={'start'}
                onPress={(): boolean => navigation.navigate(isProfileCreated ? LevelSelect : UserProfile)}
            />
            {showTestButton && <ButtonMain textKey={'test'} onPress={(): boolean => navigation.navigate(Test)} />}
        </Screen>
    );
};
