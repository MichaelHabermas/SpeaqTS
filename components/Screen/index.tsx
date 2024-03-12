import { ReactElement, ReactNode } from 'react';
import { ImageBackground, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import s from './styles';
import { assets } from '@/assets';
import { StyleSheetTypes } from '@/styles/styles';

interface IScreenProps {
    children: ReactNode;
    darkScreen?: boolean;
    style?: StyleSheetTypes;
}

export const Screen = (props: IScreenProps): ReactElement => {
    const { children, darkScreen = false, style } = props;

    const screen: ReactElement = (
        <SafeAreaView style={style}>
            <View style={[s.view, style]}>{children}</View>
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
