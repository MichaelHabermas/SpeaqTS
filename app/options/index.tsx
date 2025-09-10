import { assets } from '@/src/assets';
import { Screen } from '@/src/components/Screen';
import { ScreenTitle } from '@/src/components/ScreenTitle';
import { useNavigationContext } from '@/src/contexts/navigationContext/NavigationContextProvider';
import { defaultTheme } from '@/src/styles/themes';
import { ScreenName } from '@/src/ts/enums/ScreenName';
import { getResponsiveWidth, getTabletResize } from '@/src/utils/responsive';
import { useTranslations } from '@/src/utils/translations/useTranslations';
import { AppText } from '@/src/components/AppText';
import { OptionsButton } from '@/src/components/buttons/OptionsButton';
import { ReactElement } from 'react';
import { StyleSheet, View } from 'react-native';
import { Loading } from '@/src/components/Loading';

const { color } = defaultTheme;
const mainFontSize = getTabletResize(70, 50);
const subFontSize = getTabletResize(30, 19);

const GameplayOptionsScreen = (): ReactElement => {
  const { t } = useTranslations();
  const { currentScreen, goBack, dismissTo } = useNavigationContext();

  if (currentScreen !== ScreenName.Options) {
    return <Loading />;
  }

  const navButtonProps = {
    navLeft: goBack,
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
          <OptionsButton onPress={(): void => dismissTo(ScreenName.Start)} textKey='options.exit' />
        </View>
      </View>
    </Screen>
  );
};

export default GameplayOptionsScreen;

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
