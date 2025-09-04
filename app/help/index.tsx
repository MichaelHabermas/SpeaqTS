import { assets } from '@/assets';
import { HelpMenuItem } from '@/components/HelpMenuItem';
import { Screen } from '@/components/Screen';
import { ScreenTitle } from '@/components/ScreenTitle';
import { useAppContext } from '@/contexts/appContext/AppContextProvider';
import { useNavigationContext } from '@/contexts/navigationContext/NavigationContextProvider';
import { Gender, genders } from '@/ts/enums/Gender';
import { ScreenName } from '@/ts/enums/ScreenName';
import { IGameCard } from '@/ts/interfaces/ICard';
import { createGameDeck, deckShuffle, getRandomArrayElement } from '@/utils/gameLogic';
import { getPollyVoice } from '@/utils/polly/pollyUtils';
import { PollyVoice } from '@/utils/polly/PollyVoice';
import { getResponsiveHeight } from '@/utils/responsive';
import { throttle } from 'lodash';
import { ReactElement, useRef } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { useTranslations } from '@/utils/translations/useTranslations';
import { useAudioContext } from '@/contexts/audioContext/AudioContextProvider';
import { CHOOSE_OPTION_TRANSLATION_KEY } from '@/utils/constants';
import { optionsGap, platformBottom } from '@/styles/styles';
import { defaultTheme } from '@/styles/themes';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Logger } from '@/utils/logger';

const { baseUnit } = defaultTheme;

const HelpScreen = (): ReactElement => {
  const { t } = useTranslations();
  const { handleNavigate } = useNavigationContext();
  const { top } = useSafeAreaInsets();

  const { gameSettings, userProfile } = useAppContext();
  const { handlePlayAudio } = useAudioContext();
  const { languageToLearn } = userProfile;

  // This is a ref to prevent shuffle on each card tap, but a shuffle for every time returned to screen.
  // Initialize with empty array, will be set properly if game is configured
  const listData = useRef<IGameCard[]>([]);

  if (!gameSettings.currentDeckName || !languageToLearn || languageToLearn === CHOOSE_OPTION_TRANSLATION_KEY) {
    Logger.warn('Game improperly set up: Help Screen', { currentDeckName: gameSettings.currentDeckName, languageToLearn });
    return <View></View>;
  }

  const containerHeight = getResponsiveHeight(90) - top;
  const currentDeck: IGameCard[] = createGameDeck(gameSettings.currentDeckName, languageToLearn);
  // Set the ref value now that we know the game is properly configured
  if (listData.current.length === 0) {
    listData.current = deckShuffle(currentDeck);
  }

  //TODO: prevent multiple taps be same means as commencement bubbles, when fixed
  const handlePress = throttle((item: IGameCard): void => {
    const randomGender: Gender = getRandomArrayElement(genders);
    const voice: PollyVoice = getPollyVoice(randomGender, languageToLearn);
    handlePlayAudio({ sentence: item.cardText, voice });
  }, 1000);

  const handleGoBack = (): void => handleNavigate(ScreenName.GamePlay);

  const navButtonProps = {
    navRight: handleGoBack,
    navRightIcon: assets.buttons.cancelIconDark,
    // navLeft: (): boolean => {} // To sentence Help screen
    navLeftIcon: assets.buttons.helpIconDark,
  };

  return (
    <Screen darkScreen navButtonProps={navButtonProps}>
      <ScreenTitle title={t('help')} />
      <View style={[s.c, { height: containerHeight }]}>
        <FlatList
          data={listData.current}
          keyExtractor={({ id }): string => id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={s.contentContainerStyle}
          renderItem={({ item }): ReactElement => <HelpMenuItem card={item} onPress={handlePress} />}
        />
      </View>
    </Screen>
  );
};

export default HelpScreen;

const s = StyleSheet.create({
  c: {
    alignSelf: 'center',
    bottom: 0,
    marginBottom: platformBottom,
    position: 'absolute',
    width: '100%',
  },
  contentContainerStyle: {
    gap: optionsGap,
    paddingVertical: baseUnit * 2,
    width: '100%',
  },
});
