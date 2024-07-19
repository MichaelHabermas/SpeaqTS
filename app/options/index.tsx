import { assets } from '@/assets';
import { Screen } from '@/components/Screen';
import { ScreenTitle } from '@/components/ScreenTitle';
import { useNavigationContext } from '@/contexts/navigationContext/NavigationContextProvider';
import { defaultTheme } from '@/styles/themes';
import { ScreenName } from '@/ts/enums/ScreenName';
import { getResponsiveWidth, getTabletResize } from '@/utils/responsive';
import { useTranslations } from '@/utils/translations/useTranslations';
import { AppText } from 'components/AppText';
import { OptionsButton } from 'components/buttons/OptionsButton';
import { ReactElement } from 'react';
import { StyleSheet, View } from 'react-native';

const { color } = defaultTheme;
const mainFontSize = getTabletResize(70, 50);
const subFontSize = getTabletResize(30, 19);

/** Gameplay  options screen */
const OptionsScreen = (): ReactElement => {
  const { t } = useTranslations();
  const { handleNavigate } = useNavigationContext();

  const handleGoBack = (): void => handleNavigate(ScreenName.GamePlay);

  const navButtonProps = {
    navLeft: handleGoBack,
    navLeftIcon: assets.buttons.backIconDark,
  };

  return (
    <Screen darkScreen navButtonProps={navButtonProps}>
      <View style={s.c}>
        <ScreenTitle title={t('options.options')} />
        <View style={s.c_contents}>
          <View style={s.c_text}>
            <AppText style={s.options_screen_message} fontSize={mainFontSize}>
              {t('options.exit_to_home')}
            </AppText>
            <AppText style={s.options_screen_sub_message} fontSize={subFontSize}>
              {t('options.all_progress_lost')}
            </AppText>
          </View>
          <OptionsButton onPress={(): void => handleNavigate(ScreenName.Start)} textKey={'options.exit'} />
        </View>
      </View>
    </Screen>
  );
};

export default OptionsScreen;

const s = StyleSheet.create({
  c: {
    flex: 1,
  },
  c_contents: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'space-evenly',
  },
  c_text: {
    gap: getResponsiveWidth(5),
  },
  options_screen_message: {
    color: color.white,
    textAlign: 'center',
  },
  options_screen_sub_message: {
    color: color.gold,
    textAlign: 'center',
  },
});
