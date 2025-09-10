import { ScreenTitle } from '@/src/components/ScreenTitle';
import { useNavigationContext } from '@/src/contexts/navigationContext/NavigationContextProvider';
import { AppText } from '@/src/components/AppText';
import { ReactElement } from 'react';
import { assets } from '@/src/assets';
import { ButtonMain } from '@/src/components/buttons/ButtonMain';
import { Screen } from '@/src/components/Screen';
import { useAppContext } from '@/src/contexts/appContext/AppContextProvider';
import { ScreenName } from '@/src/ts/enums/ScreenName';
import { useTranslations } from '@/src/utils/translations/useTranslations';
import { StyleSheet } from 'react-native';
import { Loading } from '@/src/components/Loading';
import { defaultTheme } from '@/src/styles/themes';

const { color } = defaultTheme;

const SentenceHelpScreen = (): ReactElement => {
  const { t } = useTranslations();

  const { gameSettings } = useAppContext();
  const { handleNavigate, currentScreen, goBack } = useNavigationContext();

  if (currentScreen !== ScreenName.SentenceHelp) {
    return <Loading />;
  }

  const screenTitle: string = `${t('level')} ${gameSettings.currentLevel}`;

  const navButtonProps = {
    navLeft: goBack,
    navLeftIcon: assets.buttons.backIconDark,
  };

  return (
    <Screen darkScreen navButtonProps={navButtonProps}>
      <ScreenTitle title={screenTitle} />
      <AppText fontSize={null} style={s.options_screen_message}>
        {'Dame ____, per favore. = Give me _____,' + ' please.'}
      </AppText>
      <ButtonMain onPress={(): void => handleNavigate(ScreenName.Start)} textKey='continue' />
    </Screen>
  );
};

export default SentenceHelpScreen;

const s = StyleSheet.create({
  options_screen_message: {
    color: color.white,
    fontSize: 60,
    textAlign: 'center',
  },
});
