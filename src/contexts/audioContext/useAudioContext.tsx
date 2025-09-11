import { useContext } from 'react';
import { IAudioContext } from './IAudioContext';
import { AudioContext } from './AudioContext';

export const useAudioContext = (): IAudioContext => {
  return useContext(AudioContext);
};
