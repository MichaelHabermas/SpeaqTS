import { AppText } from '@/components/AppText';
import { Language } from '@/ts/enums/Language';
import { isDevMode } from '@/utils/devMode';
import { useRouter } from 'expo-router';
import { ReactElement } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { assets } from '@/assets';
import { ButtonMain } from 'components/buttons/ButtonMain';
import { Screen } from '@/components/Screen';
import { useAppContext } from '@/contexts/appContext/AppContextProvider';
import { ScreenName } from '@/ts/enums/ScreenName';
import { centered } from '@/styles/styles';
import { WINDOW_WIDTH } from '@/utils/constants';
import { defaultTheme } from '@/styles/themes';
import * as myPkg from '@/package.json';

const { baseUnit } = defaultTheme;

const StartScreen = (): ReactElement => {
    const router = useRouter();
    const { isProfileCreated, userProfile } = useAppContext();
    const { OptionsReset, UserProfile, LevelSelect, Test } = ScreenName;

    const isLongTitle = [Language.French].includes(userProfile.userLanguage);
    const fontSizeMultiplier = isLongTitle ? 2.5 : 3;
    const appVersion = myPkg.version as string;
    const versionText = `Version ${appVersion}`;
    const showTestButton = isDevMode;

    const handleStartPress = (): void => router.replace(isProfileCreated ? LevelSelect : UserProfile);

    const handleTestPress = (): void => router.replace(Test);

    const navButtonProps = {
        navLeft: (): void => router.replace(OptionsReset),
        navLeftIcon: assets.buttons.optionsIconLight,
        // navRight: (): void => router.replace("THE STORE"),
        navRightIcon: assets.buttons.shopIconLight,
    };

    return (
        <Screen navButtonProps={navButtonProps}>
            <View style={s.container}>
                <Image source={assets.menuAssets.betaTitle} style={s.logo} />
                <ButtonMain textKey={'start'} onPress={handleStartPress} fontSizeMultiplier={fontSizeMultiplier} />
                {showTestButton && <ButtonMain textKey={'test'} onPress={handleTestPress} />}
            </View>
            <AppText fontSize={baseUnit}>{versionText}</AppText>
        </Screen>
    );
};

export default StartScreen;

const imageWidth = WINDOW_WIDTH * 0.85; // Calculate 70% of the device width

const s = StyleSheet.create({
    container: {
        ...centered,
        flex: 1,
        gap: 80,
    },
    logo: {
        height: imageWidth / 1.7, // Calculate height based on width and aspect ratio
        resizeMode: 'contain',
        width: imageWidth,
    },
});
