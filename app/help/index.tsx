import { assets } from '@/src/assets';
import { HelpMenuItem } from '@/src/components/HelpMenuItem';
import { Screen } from '@/src/components/Screen';
import { ScreenTitle } from '@/src/components/ScreenTitle';
import { useAppContext } from '@/src/contexts/appContext/AppContextProvider';
import { useNavigationContext } from '@/src/contexts/navigationContext/NavigationContextProvider';
import { Gender, genders } from '@/src/ts/enums/Gender';
import { IGameCard } from '@/src/ts/interfaces/ICard';
import { createGameDeck, deckShuffle, getRandomArrayElement } from '@/src/utils/gameLogic';
import { getPollyVoice } from '@/src/utils/polly/pollyUtils';
import { PollyVoice } from '@/src/utils/polly/PollyVoice';
import { getResponsiveHeight } from '@/src/utils/responsive';
import { throttle } from 'lodash';
import { ReactElement, useRef } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { useTranslations } from '@/src/utils/translations/useTranslations';
import { useAudioContext } from '@/src/contexts/audioContext/AudioContextProvider';
import { CHOOSE_OPTION_TRANSLATION_KEY } from '@/src/utils/constants';
import { optionsGap, platformBottom } from '@/src/styles/styles';
import { defaultTheme } from '@/src/styles/themes';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Logger from '@/src/utils/logger';
import { Loading } from '@/src/components/Loading';

const { baseUnit } = defaultTheme;

const HelpScreen = (): ReactElement => {
  const { t } = useTranslations();
  const { top } = useSafeAreaInsets();

  const { goBack } = useNavigationContext();
  const { gameSettings, userProfile } = useAppContext();
  const { handlePlayAudio } = useAudioContext();
  const { languageToLearn } = userProfile;
  const { currentDeckName } = gameSettings;

  // This is a ref to prevent shuffle on each card tap, but a shuffle for every time returned to screen.
  // Initialize with empty array, will be set properly if game is configured
  const currentDeck: IGameCard[] =
    currentDeckName && !!languageToLearn && languageToLearn !== CHOOSE_OPTION_TRANSLATION_KEY ? createGameDeck(currentDeckName, languageToLearn) : [];
  const listData = useRef<IGameCard[]>(deckShuffle(currentDeck));

  if (!currentDeckName || !languageToLearn || languageToLearn === CHOOSE_OPTION_TRANSLATION_KEY) {
    Logger.warn('Game improperly set up: Help Screen', { currentDeckName, languageToLearn });
    return <Loading />;
  }

  const containerHeight = getResponsiveHeight(90) - top;

  // Prevent multiple taps be same means as commencement bubbles
  const handlePress = throttle((item: IGameCard): void => {
    const randomGender: Gender = getRandomArrayElement(genders);
    const voice: PollyVoice = getPollyVoice(randomGender, languageToLearn);
    handlePlayAudio({ sentence: item.cardText, voice });
  }, 1000);

  const navButtonProps = {
    navRight: goBack,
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
