import React, { ReactNode } from 'react';
import { ImageBackground, SafeAreaView, View } from 'react-native';

import { assets } from '../../assets';
import { StyleSheetTypes } from '../../styles/config/styles';
import s from './styles';

interface IScreenProps {
    children: ReactNode;
    darkScreen?: boolean;
    style?: StyleSheetTypes;
}

const Screen = (props: IScreenProps): JSX.Element => {
    const { children, darkScreen = false, style } = props;

    return (
        <ImageBackground source={assets.menuAssets.screenBG} style={s.background}>
            {darkScreen ? (
                <ImageBackground source={assets.menuAssets.screenBGOverlay} style={b.background}>
                    <SafeAreaView style={[s.screen, style]}>
                        <View style={[s.view, style]}>{children}</View>
                    </SafeAreaView>
                </ImageBackground>
            ) : (
                <SafeAreaView style={[s.screen, style]}>
                    <View style={[s.view, style]}>{children}</View>
                </SafeAreaView>
            )}
        </ImageBackground>
    );
};

export default Screen;
