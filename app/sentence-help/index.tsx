import { ScreenTitle } from '@/components/ScreenTitle';
import { useNavigationContext } from '@/contexts/navigationContext/NavigationContextProvider';
import { AppText } from 'components/AppText';
import { ReactElement } from 'react';
import { assets } from '@/assets';
import { ButtonMain } from 'components/buttons/ButtonMain';
import { Screen } from '@/components/Screen';
import { useAppContext } from '@/contexts/appContext/AppContextProvider';
import { ScreenName } from '@/ts/enums/ScreenName';
import { useTranslations } from '@/utils/translations/useTranslations';
import { StyleSheet } from 'react-native';
import { Loading } from '@/components/Loading';
import { defaultTheme } from '@/styles/themes';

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
