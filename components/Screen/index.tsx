import { ScreenHeaderButtons } from 'components/buttons/ScreenHeaderButtons';
import { ReactElement, ReactNode } from 'react';
import { ImageBackground, ImageSourcePropType, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import s from './styles';
import { assets } from '@/assets';

export interface INavButtonProps {
    navLeft?: () => void;
    navLeftIcon?: ImageSourcePropType;
    navRight?: () => void;
    navRightIcon?: ImageSourcePropType;
}

interface IScreenProps {
    children: ReactNode;
    darkScreen?: boolean;
    navButtonProps: INavButtonProps;
}

export const Screen = (props: IScreenProps): ReactElement => {
    const { children, navButtonProps, darkScreen = false } = props;

    const screen: ReactElement = (
        <SafeAreaView>
            <ScreenHeaderButtons navButtonProps={navButtonProps} />
            <View style={s.view}>{children}</View>
        </SafeAreaView>
    );

    const backgroundScreen: ReactElement = darkScreen ? (
        <ImageBackground source={assets.menuAssets.screenBGOverlay} style={s.background}>
            {screen}
        </ImageBackground>
    ) : (
        screen
    );

    return (
        <ImageBackground source={assets.menuAssets.screenBG} style={s.background}>
            {backgroundScreen}
        </ImageBackground>
    );
};
