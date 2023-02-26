import React, { ReactNode } from 'react';
import { ImageBackground, SafeAreaView, View } from 'react-native';

import s from './styles';
import { assets } from '../../assets';
import { StyleSheetTypes } from '../../styles/config/styles';

interface IScreenProps {
    children: ReactNode;
    darkScreen?: boolean;
    style?: StyleSheetTypes;
}

export const Screen = (props: IScreenProps): JSX.Element => {
    const { children, darkScreen = false, style } = props;

    return (
        <ImageBackground source={assets.menuAssets.screenBG} style={s.background}>
            {darkScreen ? (
                    <ImageBackground source={assets.menuAssets.screenBGOverlay} style={s.background}>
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
