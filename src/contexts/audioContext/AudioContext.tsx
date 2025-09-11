import { createContext } from 'react';
import { IAudioContext } from './IAudioContext';

export const AudioContext = createContext<IAudioContext>({} as IAudioContext);
