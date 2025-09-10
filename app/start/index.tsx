import { AppText } from '@/src/components/AppText';
import { useNavigationContext } from '@/src/contexts/navigationContext/NavigationContextProvider';
import { Language } from '@/src/ts/enums/Language';
import { isDevMode } from '@/src/utils/devMode';
import { ReactElement } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { assets } from '@/src/assets';
import { ButtonMain } from '@/src/components/buttons/ButtonMain';
import { Screen } from '@/src/components/Screen';
import { useAppContext } from '@/src/contexts/appContext/AppContextProvider';
import { ScreenName } from '@/src/ts/enums/ScreenName';
import { centered } from '@/src/styles/styles';
import { WINDOW_WIDTH } from '@/src/utils/constants';
import { defaultTheme } from '@/src/styles/themes';
import * as myPkg from '@/package.json';

const { baseUnit } = defaultTheme;

const StartScreen = (): ReactElement => {
  const { isProfileCreated, userProfile } = useAppContext();
  const { handleNavigate } = useNavigationContext();
  const { OptionsReset, UserProfile, LevelSelect, Test } = ScreenName;

  const isLongTitle = [Language.French].includes(userProfile.userLanguage);
  const fontSizeMultiplier = isLongTitle ? 2.5 : 3;
  const appVersion = myPkg.version as string;
  const versionText = `Version ${appVersion}`;
  const showTestButton = isDevMode;

  const handleStartPress = (): void => handleNavigate(isProfileCreated ? LevelSelect : UserProfile);

  const handleTestPress = (): void => handleNavigate(Test);

  const navButtonProps = {
    navLeft: (): void => handleNavigate(OptionsReset),
    navLeftIcon: assets.buttons.optionsIconLight,
    // navRight: (): void => handleNavigate("THE STORE"),
    navRightIcon: assets.buttons.shopIconLight,
  };

  return (
    <Screen navButtonProps={navButtonProps}>
      <View style={s.container}>
        <Image source={assets.menuAssets.betaTitle} style={s.logo} />
        <ButtonMain textKey='start' onPress={handleStartPress} fontSizeMultiplier={fontSizeMultiplier} />
        {showTestButton && <ButtonMain textKey='test' onPress={handleTestPress} />}
      </View>
      <AppText fontSize={baseUnit}>{versionText}</AppText>
    </Screen>
  );
};

export default StartScreen;

const imageWidth = WINDOW_WIDTH * 0.85;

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
