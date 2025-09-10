import { useNavigationContext } from '@/src/contexts/navigationContext/NavigationContextProvider';
import { ReactElement, useState } from 'react';
import { Text, TouchableHighlight, View } from 'react-native';
import s from '@/app/test/_styles';
import { assets } from '@/src/assets';
import { Screen } from '@/src/components/Screen';
import { AppText } from '@/src/components/AppText';
import { useAppContext } from '@/src/contexts/appContext/AppContextProvider';
import { ScreenName } from '@/src/ts/enums/ScreenName';
import { PollyVoice } from '@/src/utils/polly/PollyVoice';
import { useAudioContext } from '@/src/contexts/audioContext/AudioContextProvider';
import { IDbEntry, localDb } from '@/src/utils/appStorage/localSql';
import { audioCache } from '@/src/contexts/audioContext/audioCache';
import Logger from '@/src/utils/logger';

export interface IButtonProps {
  onPress: () => void;
  text: string;
}

const TestBtn = (props: IButtonProps): ReactElement => {
  const { onPress, text } = props;

  return (
    <TouchableHighlight accessibilityLabel={text} style={s.main_button} onPress={onPress}>
      <View accessibilityLabel={text} style={s.button}>
        <Text adjustsFontSizeToFit allowFontScaling numberOfLines={1} style={s.text}>
          {text}
        </Text>
      </View>
    </TouchableHighlight>
  );
};

const TestScreen = (): ReactElement => {
  const { unlockAllLevelOptions, userProfile } = useAppContext();
  const { handlePlayAudio } = useAudioContext();
  const { handleNavigate } = useNavigationContext();

  const [audioErrorMessage, setAudioErrorMessage] = useState<string>('');

  const testEntry: IDbEntry = { key: 'test_5', value: '909 09 09' };

  const handleTestPlay = (): void => {
    if (!userProfile.languageToLearn) {
      setAudioErrorMessage('Language To Learn not set.');
      return;
    } else if (audioErrorMessage) {
      setAudioErrorMessage('');
    }

    handlePlayAudio({ sentence: "Everything is Awesome. Everything is cool when you're part of a team", voice: PollyVoice.Kendra });
  };

  const addDbItem = async (): Promise<void> => {
    await localDb.addEntry(testEntry);
  };

  const deleteItem = (): void => {
    localDb.removeEntry(testEntry.key);
  };

  const getDbItem = async (): Promise<void> => {
    const item = await localDb.getAudioEntry(testEntry.key);
    Logger.info('Retrieved item', item);
  };

  const getDbEntries = async (): Promise<void> => {
    Logger.info('Database entries', await localDb.getEntries());
  };

  const addCacheItem = (): void => {
    audioCache.put(testEntry);
  };

  const getCacheItem = async (): Promise<void> => {
    const item = await audioCache.get(testEntry.key);
    Logger.info('Retrieved cache item', item);
  };

  const getCacheEntries = (): void => {
    audioCache.display();
  };

  const testLogging = (): void => {
    Logger.debug('Test debug message', { testData: 'debug info' });
    Logger.info('Test info message', { testData: 'info data' });
    Logger.warn('Test warning message', { testData: 'warning data' });
    Logger.error('Test error message', { testData: 'error data' });
  };

  const navButtonProps = {
    navLeft: (): void => handleNavigate(ScreenName.Start),
    navLeftIcon: assets.buttons.optionsIconLight,
  };

  return (
    <Screen navButtonProps={navButtonProps}>
      <View style={s.test_container}>
        <TestBtn text='add to db' onPress={addDbItem} />
        <TestBtn text='get db item' onPress={getDbItem} />
        <TestBtn text='delete db item' onPress={deleteItem} />
        <TestBtn text='get local db entries' onPress={getDbEntries} />

        {/* <TestBtn text={'reset stack'} onPress={() => handleNavigate()} /> */}
        <TestBtn text='add to cache' onPress={addCacheItem} />
        <TestBtn text='get cache item' onPress={getCacheItem} />
        <TestBtn text='get cache entries' onPress={getCacheEntries} />

        <TestBtn text='audio test' onPress={handleTestPlay} />
        <AppText fontSize={null}>{audioErrorMessage}</AppText>
        <TestBtn text='test logging' onPress={testLogging} />
        <TestBtn text='unlock levels' onPress={unlockAllLevelOptions} />
      </View>
    </Screen>
  );
};

export default TestScreen;
