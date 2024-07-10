import { testAudio } from '@/assets/audio/testAudio/testAudio';
import { createContext, ReactElement, useContext, useEffect, useRef, useState } from 'react';
import { Audio, AVPlaybackStatus, AVPlaybackStatusSuccess } from 'expo-av';
import { useAppContext } from '../appContext/AppContextProvider';
import { IAudioContext } from './IAudioContext';
import { IAudioFetch, IAudioFetchBody, IAudioRequest } from './IAudioFetchBody';
import { IRequestData } from '@/ts/interfaces/IRequestData';
import { IAudioFileData } from './IAudioFileData';
import { constructAudioFileKey } from '@/utils/appStorage/memoryStorageUtils';
import { constructBase64AudioUri } from '@/utils/polly/pollyUtils';
import { removeConsecutiveDuplicates } from '@/utils/removeConsecutiveDuplicates';
import { cloneDeep, isEqual } from 'lodash';
import { audioCache } from './audioCache';

// const apiUrl = process.env.EXPO_PUBLIC_API_URL || process.env.API_URL || '';
// const apiAuthKey = process.env.EXPO_PUBLIC_API_AUTH_KEY || process.env.API_AUTH_KEY || '';
const apiUrl = 'https://speaq.decadev.co.uk/get_audio.php';
const apiAuthKey = 'SVwzJHzjCKLvzghvzws879$uzgwhk78s78hik$vDdvdVkhckl$%2$FffCBc$zBeOPn$b$Op$lBFuT';

const AudioContext = createContext<IAudioContext>({} as IAudioContext);

const useProvideAudio = (): IAudioContext => {
  const { userProfile } = useAppContext();

  const [sound, setSound] = useState<Audio.Sound | undefined>();
  const [audioQueue, setAudioQueue] = useState<IAudioRequest[]>([]);
  const [shouldPlayNextAudio, setShouldPlayNextAudio] = useState<boolean>(true);
  const isAudioClearedRef = useRef<boolean>(!audioQueue.length && !sound && shouldPlayNextAudio);
  const isAudioPlayingRef = useRef<boolean>(false);

  const constructAudioTableName = (): string => `speaq_${userProfile.languageToLearn}`.toLowerCase();

  const fetchAudioJson = async (audioRequest: IAudioFetch): Promise<IAudioFileData> => {
    if (!userProfile.languageToLearn) {
      throw new Error('Game not set up. Set Language to learn.');
    }
    if (!apiAuthKey.trim() || !apiUrl.trim()) {
      throw new Error('Error reading env vars for audio.');
    }

    const { hashed_key, sentence, voice } = audioRequest;
    const audioTableName: string = constructAudioTableName();
    const fetchBody: IAudioFetchBody = {
      table_name: audioTableName.trim(),
      hashed_key: hashed_key.trim(),
      voice,
      sentence: sentence.trim(),
      auth_key: apiAuthKey.trim(),
    };
    const reqData: IRequestData = {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(fetchBody),
      timeout: 5000,
    };
    const audioFallback: IAudioFileData = { audio_key: 'testAudio.mp3', audio: testAudio };

    try {
      const resp: Response | void = await fetch(apiUrl, reqData).catch((e) => console.warn('Error fetching audio: ', e));
      const respJson: IAudioFileData | void = await resp
        ?.json()
        .catch((e) => console.warn('Error converting audio: ', e, '\n REQUEST:', JSON.stringify(reqData), '\n RESPONSE: ', resp));
      return respJson ?? audioFallback;
    } catch (e) {
      console.warn('No audio data found' + JSON.stringify(e));
      return audioFallback;
    }
  };

  const checkForAudioFile = async (audioRequest: IAudioRequest): Promise<string | undefined> => {
    const hashedKey: string = constructAudioFileKey(audioRequest);
    const localAudio: string | null | void = await audioCache.get(hashedKey).catch((e) => console.error('Error checking for audio file: ', e));

    if (localAudio) {
      return localAudio;
    }

    const audioDbRes: IAudioFileData | void = await fetchAudioJson({ hashed_key: hashedKey, ...audioRequest }).catch((e) =>
      console.error('Error fetching audio: ', e),
    );
    audioDbRes && audioCache.put({ key: audioDbRes.audio_key, value: audioDbRes.audio });

    return audioDbRes?.audio ?? '';
  };

  const isAVPlaybackStatusSuccess = (res: AVPlaybackStatus | void): res is AVPlaybackStatusSuccess => {
    return (res as AVPlaybackStatusSuccess).didJustFinish !== undefined;
  };

  const unloadSound = async (sound: Audio.Sound | undefined): Promise<void> => {
    await sound?.unloadAsync().catch((e) => console.error('Error unloading sound: ', e));
    setSound(undefined);
  };

  const onPlaybackStatusUpdate = async (playbackStatus: AVPlaybackStatus): Promise<void> => {
    if (isAVPlaybackStatusSuccess(playbackStatus) && playbackStatus.didJustFinish) {
      console.log('didJustFinish', playbackStatus.didJustFinish);
      isAudioPlayingRef.current = false;
      await unloadSound(sound);
      setShouldPlayNextAudio(true);
    } else {
      console.log('playbackStatus', playbackStatus);
    }
  };

  const playAudio = async (audioString: string): Promise<void> => {
    isAudioPlayingRef.current = true;
    const uri = constructBase64AudioUri(audioString);
    const soundObj = new Audio.Sound();
    soundObj.setOnPlaybackStatusUpdate(onPlaybackStatusUpdate);
    setSound(soundObj);

    try {
      await soundObj.loadAsync({ uri }, { shouldPlay: true }).catch((error) => console.error('Error loading audio: ', error));
    } catch (error) {
      console.error('Error playing audio:', error);
    }
  };

  const handlePlayAudio = (audioRequest: IAudioRequest): void => {
    setAudioQueue((prev) => {
      const newQueue = removeConsecutiveDuplicates([...prev, audioRequest]);
      return !isEqual(newQueue, prev) ? newQueue : prev;
    });
  };

  const handlePlayNextAudio = async (audioRequest: IAudioRequest): Promise<void> => {
    const audioFileData: string | undefined = await checkForAudioFile(audioRequest);

    if (audioFileData) {
      await playAudio(audioFileData);
    } else {
      alert('No audio file found.');
    }
  };

  useEffect(() => {
    if (audioQueue.length > 0 && shouldPlayNextAudio && !sound) {
      isAudioClearedRef.current = false;
      const currentAudioQueue = audioQueue.slice();
      const audioToPlay = currentAudioQueue.shift();
      console.log('audioToPlay', audioToPlay);
      if (audioToPlay) {
        setAudioQueue(currentAudioQueue);
        setShouldPlayNextAudio(false);
        handlePlayNextAudio(audioToPlay);
      }
    }
  }, [sound, audioQueue.length, shouldPlayNextAudio]);

  useEffect(() => {
    if (!audioQueue.length && !sound && !isAudioClearedRef.current && !isAudioPlayingRef.current) {
      isAudioClearedRef.current = true;
    }
  }, [audioQueue.length, sound]);

  useEffect(() => {
    console.log('sound', !!sound);
  }, [sound]);

  useEffect(() => {
    console.log('audioQueue.length', audioQueue.length);
  }, [audioQueue.length]);

  useEffect(() => {
    console.log('isAudioClearedRef, isAudioPlayingRef', isAudioClearedRef.current, isAudioPlayingRef.current);
  }, [isAudioClearedRef.current, isAudioPlayingRef.current]);

  return { handlePlayAudio, isAudioClearedRef, isAudioPlayingRef };
};

export function useAudioContext(): IAudioContext {
  return useContext(AudioContext);
}

export function ProvideAudioContext({ children }): ReactElement {
  const contextValue: IAudioContext = useProvideAudio();
  return <AudioContext.Provider value={contextValue}>{children}</AudioContext.Provider>;
}
