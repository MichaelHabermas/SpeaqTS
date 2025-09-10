import { assets } from '@/src/assets';
import { useNavigationContext } from '@/src/contexts/navigationContext/NavigationContextProvider';
import { OptionsButton } from '@/src/components/buttons/OptionsButton';
import { INavButtonProps, Screen } from '@/src/components/Screen';
import { ScreenTitle } from '@/src/components/ScreenTitle';
import { getResponsiveWidth, getTabletResize } from '@/src/utils/responsive';
import { AppText } from '@/src/components/AppText';
import { HorizontalSelector } from '@/src/components/HorizontalSelector';
import { useAppContext } from '@/src/contexts/appContext/AppContextProvider';
import { Language } from '@/src/ts/enums/Language';
import { ScreenName } from '@/src/ts/enums/ScreenName';
import { getKeyByValue } from '@/src/ts/types/utils';
import { appLanguageOptions, CHOOSE_OPTION_TRANSLATION_KEY } from '@/src/utils/constants';
import { appLanguageNamesMap } from '@/src/utils/LanguageNamesMaps';
import { useTranslations } from '@/src/utils/translations/useTranslations';
import { throttle } from 'lodash';
import { ReactElement } from 'react';
import { StyleSheet, View } from 'react-native';
import { centered, removedTextShadow } from '@/src/styles/styles';
import { defaultTheme } from '@/src/styles/themes';
import { Loading } from '@/src/components/Loading';

const { color, font } = defaultTheme;

const OptionsResetScreen = (): ReactElement => {
  const { t } = useTranslations();

  const { resetProfile, userProfile, updateUserProfile } = useAppContext();
  const { handleNavigate, currentScreen } = useNavigationContext();
  const { userLanguage } = userProfile;

  if (currentScreen !== ScreenName.OptionsReset) {
    return <Loading />;
  }

  const fontSizeAdj = userLanguage === Language.English ? -2 : 0;
  const scrollOptions: string[] = appLanguageOptions.map((lang: Language | typeof CHOOSE_OPTION_TRANSLATION_KEY) => appLanguageNamesMap[lang]);
  const initialItem: string | undefined = scrollOptions.find((scrollOption) => scrollOption === appLanguageNamesMap[userLanguage]);

  const handleReset = (): void => {
    resetProfile();
    handleNavigate(ScreenName.Start);
  };

  const handleUpdate = throttle((item: string): void => {
    const newUserLang: Language | typeof CHOOSE_OPTION_TRANSLATION_KEY | undefined = getKeyByValue(appLanguageNamesMap, item);

    if (!newUserLang || newUserLang === CHOOSE_OPTION_TRANSLATION_KEY) {
      return;
    }

    updateUserProfile({ userLanguage: newUserLang });
  }, 200);

  const navButtonProps: INavButtonProps = {
    navLeft: (): void => handleNavigate(ScreenName.Start),
    navLeftIcon: assets.buttons.backIconDark,
  };

  // TODO: Add a confirmation modal for the reset button
  return (
    <Screen darkScreen navButtonProps={navButtonProps}>
      <ScreenTitle title={t('options.options')} fontSizeAdj={fontSizeAdj} />

      <View style={s.screen_container}>
        <HorizontalSelector labelKey='user_language' scrollOptions={scrollOptions} update={handleUpdate} initialItem={initialItem} />
        <View style={s.reset}>
          <AppText style={s.message} fontSize={getTabletResize(font.XL, font.M)}>
            {t('options.reset_profile')}
          </AppText>

          <AppText style={s.sub_message} fontSize={null}>
            {t('options.reset_profile_warning')}
          </AppText>

          <OptionsButton onPress={handleReset} style={s.button_text} textKey='reset' />
        </View>
      </View>
    </Screen>
  );
};

export default OptionsResetScreen;

const s = StyleSheet.create({
  button_text: {
    ...centered,
    ...removedTextShadow,
    color: color.light_blue,
  },
  message: {
    color: color.white,
  },
  reset: {
    alignItems: 'center',
    gap: getResponsiveWidth(5),
  },
  screen_container: {
    height: '80%',
    justifyContent: 'space-evenly',
  },
  sub_message: {
    color: color.gold,
    width: '90%',
  },
});
