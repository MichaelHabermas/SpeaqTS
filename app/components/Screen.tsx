import React, { ReactNode, useContext } from 'react';
import { ImageBackground, SafeAreaView, View } from 'react-native';

import { assets } from '../assets';
import AppContext from '../contexts/appContext/appContext';
import { IAppContext } from '../contexts/appContext/IAppContext';
import { StyleSheetTypes } from '../styles/config/styles';

interface IScreenProps {
    children: ReactNode;
    darkScreen?: boolean;
    style?: StyleSheetTypes;
}

const Screen = (props: IScreenProps): JSX.Element => {
    const { children, darkScreen = false, style } = props;

    const { styles } = useContext<IAppContext>(AppContext);

    return (
        <ImageBackground source={assets.menuAssets.screenBG} style={styles.background}>
            {darkScreen ? (
                <ImageBackground source={assets.menuAssets.screenBGOverlay} style={styles.background}>
                    <SafeAreaView style={[styles.screen, style]}>
                        <View style={[styles.view, style]}>{children}</View>
                    </SafeAreaView>
                </ImageBackground>
            ) : (
                <SafeAreaView style={[styles.screen, style]}>
                    <View style={[styles.view, style]}>{children}</View>
                </SafeAreaView>
            )}
        </ImageBackground>
    );
};

export default Screen;
