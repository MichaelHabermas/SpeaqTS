import { testAudio } from '@/assets/audio/testAudio/testAudio';
import { createContext, ReactElement, useContext, useRef, useState, useEffect } from 'react';
import { createAudioPlayer, AudioPlayer } from 'expo-audio';
import { useAppContext } from '../appContext/AppContextProvider';
import { IAudioFetch, IAudioFetchBody, IAudioRequest } from './IAudioFetchBody';
import { IRequestData } from '@/ts/interfaces/IRequestData';
import { IAudioFileData } from './IAudioFileData';
import { constructAudioFileKey } from '@/utils/appStorage/memoryStorageUtils';
import { constructBase64AudioUri } from '@/utils/polly/pollyUtils';
import { removeConsecutiveDuplicates } from '@/utils/removeConsecutiveDuplicates';
import { isEqual } from 'lodash';
import { audioCache } from './audioCache';
import { EXPO_PUBLIC_API_URL } from '@env';
import { getPollyVoice } from '@/utils/polly/pollyUtils';
import { Language } from '@/ts/enums/Language';

export interface IAudioContext {
  handlePlayAudio: (text: string) => Promise<void>;
  clearAudioQueue: () => void;
  pauseAudio: () => Promise<void>;
  resumeAudio: () => Promise<void>;
  isLoadingAudio: boolean;
}

const apiUrl = EXPO_PUBLIC_API_URL || '';
const apiAuthKey = 'SVwzJHzjCKLvzghvzws879uzgwhk78s78hikvDdvdVkhckl2FffCBczBeOPnbOplBFuT';

const AudioContext = createContext<IAudioContext>({} as IAudioContext);

const useProvideAudio = (): IAudioContext => {
  const { userProfile } = useAppContext();
  const [isLoadingAudio, setIsLoadingAudio] = useState(false);
  const audioQueue = useRef<string[]>([]);
  const isPlaying = useRef(false);
  const currentAudio = useRef<AudioPlayer | null>(null);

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

  const checkForAudioFile = async (text: string): Promise<string | undefined> => {
    // Determine the voice based on current language and character gender
    const languageToLearn = userProfile.languageToLearn || Language.English; // Fallback to English if null
    const voice = getPollyVoice(userProfile.playerChar.gender, languageToLearn);

    // Create the audio request object
    const audioRequest: IAudioRequest = {
      sentence: text,
      voice: voice,
    };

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

  const playAudio = async (base64Audio: string): Promise<void> => {
    try {
      // Stop any currently playing audio
      if (currentAudio.current) {
        currentAudio.current.remove();
        currentAudio.current = null;
      }

      // Create audio URI from base64
      const audioUri = constructBase64AudioUri(base64Audio);

      // Create and load new audio
      const audioPlayer = createAudioPlayer({ uri: audioUri });
      currentAudio.current = audioPlayer;

      // Play the audio
      audioPlayer.play();
      isPlaying.current = true;
    } catch (error) {
      console.error('Error playing audio:', error);
      // If there's an error, try to play next in queue
      playNextInQueue();
    }
  };

  const playNextInQueue = async (): Promise<void> => {
    if (audioQueue.current.length === 0) {
      isPlaying.current = false;
      setIsLoadingAudio(false);
      return;
    }

    const nextAudio = audioQueue.current.shift();
    if (nextAudio) {
      await playAudio(nextAudio);
    }
  };

  const handlePlayAudio = async (text: string): Promise<void> => {
    try {
      setIsLoadingAudio(true);

      // Get the audio string (from cache, database, or Amazon Polly)
      const audioString = await checkForAudioFile(text);

      if (!audioString) {
        console.error('No audio string found for text:', text);
        setIsLoadingAudio(false);
        return;
      }

      // Add to queue and remove duplicates
      audioQueue.current.push(audioString);
      audioQueue.current = removeConsecutiveDuplicates(audioQueue.current);

      // If not currently playing, start playing
      if (!isPlaying.current) {
        await playNextInQueue();
      }
    } catch (error) {
      console.error('Error handling audio request:', error);
      setIsLoadingAudio(false);
    }
  };

  const clearAudioQueue = (): void => {
    audioQueue.current = [];
    if (currentAudio.current) {
      currentAudio.current.remove();
      currentAudio.current = null;
    }
    isPlaying.current = false;
    setIsLoadingAudio(false);
  };

  const pauseAudio = async (): Promise<void> => {
    if (currentAudio.current) {
      currentAudio.current.pause();
    }
  };

  const resumeAudio = async (): Promise<void> => {
    if (currentAudio.current) {
      currentAudio.current.play();
    }
  };

  // Monitor audio completion and play next in queue
  useEffect(() => {
    const checkAudioCompletion = () => {
      if (currentAudio.current && isPlaying.current) {
        try {
          // Check if audio has finished playing
          if (currentAudio.current.isLoaded && currentAudio.current.currentTime >= currentAudio.current.duration) {
            // Audio finished, play next in queue
            playNextInQueue();
          }
        } catch (error) {
          console.error('Error checking audio completion:', error);
          // If there's an error, try to play next in queue
          playNextInQueue();
        }
      }
    };

    const interval = setInterval(checkAudioCompletion, 100); // Check every 100ms
    return () => clearInterval(interval);
  }, []);

  return {
    handlePlayAudio,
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
