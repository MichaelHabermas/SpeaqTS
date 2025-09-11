import { PropsWithChildren, ReactElement } from 'react';
import { useProvideAudio } from './useProvideAudio';
import { IAudioContext } from './IAudioContext';
import { AudioContext } from './AudioContext';

export const ProvideAudioContext = ({ children }: PropsWithChildren): ReactElement => {
  const contextValue: IAudioContext = useProvideAudio();
  return <AudioContext.Provider value={contextValue}>{children}</AudioContext.Provider>;
};
