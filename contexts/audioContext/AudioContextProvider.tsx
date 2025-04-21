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
import { isEqual } from 'lodash';
import { audioCache } from './audioCache';
import { EXPO_PUBLIC_API_URL, EXPO_PUBLIC_API_AUTH_KEY } from '@env';

const apiUrl = EXPO_PUBLIC_API_URL || '';
const apiAuthKey = 'SVwzJHzjCKLvzghvzws879uzgwhk78s78hikvDdvdVkhckl2FffCBczBeOPnbOplBFuT';

const MAX_RETRY_ATTEMPTS = 3;
const AUDIO_POOL_SIZE = 2;

const AudioContext = createContext<IAudioContext>({} as IAudioContext);

const useProvideAudio = (): IAudioContext => {
  const { userProfile } = useAppContext();

  const [sound, setSound] = useState<Audio.Sound | undefined>();
  const [audioStatus, setAudioStatus] = useState<string>('');
  const [audioQueue, setAudioQueue] = useState<IAudioRequest[]>([]);
  const [shouldPlayNextAudio, setShouldPlayNextAudio] = useState<boolean>(true);
  const [isLoadingAudio, setIsLoadingAudio] = useState<boolean>(false);

  const isAudioClearedRef = useRef<boolean>(!audioQueue.length && !sound && shouldPlayNextAudio);
  const isAudioPlayingRef = useRef<boolean>(false);
  const audioPool = useRef<Audio.Sound[]>([]);
  const retryCount = useRef<number>(0);

  const constructAudioTableName = (): string => `speaq_${userProfile.languageToLearn}`.toLowerCase();

  const fetchAudioJson = async (audioRequest: IAudioFetch): Promise<IAudioFileData> => {
    if (!userProfile.languageToLearn) {
      throw new Error('Game not set up. Set Language to learn: fetchAudioJson');
    }
    if (!apiAuthKey.trim() || !apiUrl.trim()) {
      throw new Error('Error reading env vars for audio: fetchAudioJson');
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
      const resp: Response | void = await fetch(`${apiUrl}/api/audio`, reqData).catch((e) => console.warn('Error fetching audio: ', e));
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

  const unloadSound = async (): Promise<void> => {
    if (!sound) return;

    try {
      await sound.unloadAsync();
      // Return the sound to the pool
      audioPool.current.push(sound);
    } catch (e) {
      console.warn('Error unloading sound:', e);
    } finally {
      setSound(undefined);
    }
  };

  const checkAudioModuleStatus = async (): Promise<void> => {
    if (!sound) {
      setAudioStatus('Sound Object not loaded.');
      return;
    }

    try {
      const status = await sound.getStatusAsync();
      setAudioStatus(`getStatusAsync() result: ${JSON.stringify(status)}`);
    } catch (e) {
      setAudioStatus(`getStatusAsync() Error: ${JSON.stringify(e)}`);
    }
  };

  const handleAudioOops = (): void => {
    if (sound) {
      sound
        .getStatusAsync()
        .then((s) => console.warn('Oops:', s))
        .catch((e) => console.error('Audio Player ERROR:', e));
    }
  };

  const onPlaybackStatusUpdate = async (playbackStatus: AVPlaybackStatus): Promise<void> => {
    if (isAVPlaybackStatusSuccess(playbackStatus)) {
      if (playbackStatus.didJustFinish && !playbackStatus.isLooping) {
        isAudioPlayingRef.current = false;
        setShouldPlayNextAudio(true);
        retryCount.current = 0;
      }
    }
  };

  const clearAudioQueue = (): void => {
    setAudioQueue([]);
    setShouldPlayNextAudio(false);
  };

  const pauseAudio = async (): Promise<void> => {
    if (!sound) return;
    try {
      await sound.pauseAsync();
      isAudioPlayingRef.current = false;
    } catch (error) {
      console.warn('Error pausing audio:', error);
    }
  };

  const resumeAudio = async (): Promise<void> => {
    if (!sound) return;
    try {
      await sound.playAsync();
      isAudioPlayingRef.current = true;
    } catch (error) {
      console.warn('Error resuming audio:', error);
    }
  };

  const playAudio = async (audioString: string): Promise<void> => {
    if (retryCount.current >= MAX_RETRY_ATTEMPTS) {
      console.warn('Max retry attempts reached for audio playback');
      setShouldPlayNextAudio(true);
      retryCount.current = 0;
      return;
    }

    try {
      setIsLoadingAudio(true);

      const uri = constructBase64AudioUri(audioString);

      let soundObj = audioPool.current.pop();
      if (!soundObj) {
        soundObj = new Audio.Sound();
      }

      soundObj.setOnPlaybackStatusUpdate(onPlaybackStatusUpdate);

      // Set up the sound object before loading
      await Audio.setAudioModeAsync({
        playsInSilentModeIOS: true,
        staysActiveInBackground: false,
        shouldDuckAndroid: true,
        playThroughEarpieceAndroid: false,
      });

      setSound(soundObj);

      // Load and play the audio
      await soundObj.loadAsync({ uri }, { shouldPlay: true });
      isAudioPlayingRef.current = true;
    } catch (error) {
      console.warn('Error playing audio:', error);
      isAudioPlayingRef.current = false;
      retryCount.current += 1;
      await unloadSound();
      setTimeout(() => {
        playAudio(audioString);
      }, 1000);
    } finally {
      setIsLoadingAudio(false);
    }
  };

  const handlePlayAudio = (audioRequest: IAudioRequest): void => {
    setAudioQueue((prev) => {
      const newQueue = removeConsecutiveDuplicates([...prev, audioRequest]);
      return !isEqual(newQueue, prev) ? newQueue : prev;
    });
  };

  // Initialize audio pool
  useEffect(() => {
    const initAudioPool = async () => {
      for (let i = 0; i < AUDIO_POOL_SIZE; i++) {
        const newSound = new Audio.Sound();
        audioPool.current.push(newSound);
      }
    };

    initAudioPool();

    // Cleanup audio pool on unmount
    return () => {
      audioPool.current.forEach(async (pooledSound) => {
        try {
          await pooledSound.unloadAsync();
        } catch (error) {
          console.warn('Error cleaning up audio pool:', error);
        }
      });
      audioPool.current = [];
    };
  }, []);

  // Audio queue management
  useEffect(() => {
    const processAudioQueue = async () => {
      if (audioQueue.length > 0 && shouldPlayNextAudio && !isAudioPlayingRef.current) {
        isAudioClearedRef.current = false;

        const nextAudio = audioQueue[0];
        if (nextAudio) {
          setShouldPlayNextAudio(false);
          setAudioQueue((prev) => prev.slice(1));

          // Ensure sound is unloaded before playing next
          if (sound) {
            await unloadSound();
          }

          const audioFileData = await checkForAudioFile(nextAudio);
          if (audioFileData) {
            await playAudio(audioFileData);
          } else {
            console.warn('No audio file found for:', nextAudio);
            setShouldPlayNextAudio(true);
          }
        }
      }
    };

    processAudioQueue();
  }, [sound, audioQueue.length, shouldPlayNextAudio]);

  // Cleanup effect
  useEffect(() => {
    if (!audioQueue.length && !sound && !isAudioClearedRef.current && !isAudioPlayingRef.current) {
      isAudioClearedRef.current = true;
    }
  }, [audioQueue.length, sound]);

  return {
    handlePlayAudio,
    isAudioClearedRef,
    isAudioPlayingRef,
    handleAudioOops,
    checkAudioModuleStatus,
    audioQueueCount: audioQueue.length,
    audioStatus,
    clearAudioQueue,
    pauseAudio,
    resumeAudio,
    isLoadingAudio,
  };
};

export function useAudioContext(): IAudioContext {
  return useContext(AudioContext);
}

interface IChildren {
  children: ReactElement;
}

export function ProvideAudioContext({ children }: IChildren): ReactElement {
  const contextValue: IAudioContext = useProvideAudio();
  return <AudioContext.Provider value={contextValue}>{children}</AudioContext.Provider>;
}
