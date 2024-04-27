import { WINDOW_WIDTH } from '@/utils/constants';
import { ScreenHeaderButtons } from 'components/buttons/ScreenHeaderButtons';
import { ReactElement, ReactNode } from 'react';
import { ImageBackground, ImageSourcePropType, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { assets } from '@/assets';
import { flexCentered, usableScreenWidth } from '@/styles/styles';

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

const s = StyleSheet.create({
    background: {
        ...flexCentered,
        width: '100%',
    },
    view: {
        flex: 1,
        // width: usableScreenWidth,
        width: WINDOW_WIDTH,
    },
});
