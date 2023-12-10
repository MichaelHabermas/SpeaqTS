import { Image, View } from 'react-native';
import shopIconLight from '../../assets/buttons/shop_icon_light.png';

import s from './styles';
import { assets } from '../../assets';
import { ButtonMain } from '../../components/ButtonMain';
import { Screen } from '../../components/Screen';
import { ScreenHeader } from '../../components/ScreenHeader';
import { useAppContext } from '../../contexts/appContext/AppContextProvider';
import { IScreenNavigationProps } from '../../navigation/navigationTypes';
import { ScreenName } from '../../ts/enums/ScreenName';
import { imageStyleProps } from '../../ts/types/imageStyleProps';

export const StartScreen = (props: IScreenNavigationProps): JSX.Element => {
    const { navigation } = props;

    const { isProfileCreated } = useAppContext();
    const { OptionsReset, UserProfile, LevelSelect, Test } = ScreenName;

    const showTestButton = process.env.NODE_ENV === 'development';

    return (
        <Screen style={s.start_screen}>
            <ScreenHeader
                showLeftButton
                navLeft={(): boolean => navigation.navigate(OptionsReset)}
                navLeftIcon={assets.buttons.optionsIconLight}
                showRightButton
                // navRight={(): boolean => navigation.navigate("THE STORE")}
                navRightIcon={assets.buttons.shopIconLight}
            />

            <View style={s.container}>
                <Image source={assets.menuAssets.betaTitle} style={s.logo as imageStyleProps} />
                <ButtonMain textKey={'start'} onPress={(): boolean => navigation.navigate(isProfileCreated ? LevelSelect : UserProfile)} />
                {showTestButton && <ButtonMain textKey={'test'} onPress={(): boolean => navigation.navigate(Test)} />}
            </View>
        </Screen>
    );
};
