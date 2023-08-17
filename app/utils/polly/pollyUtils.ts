import { PollyVoice } from './PollyVoice';
import { pollyVoiceMap } from './pollyVoiceMap';
import { Gender } from '../../ts/enums/Gender';
import { Language } from '../../ts/enums/Language';
    
export const getPollyVoice = (gender: Gender, language: Language): PollyVoice => pollyVoiceMap[language][gender];

export const constructBase64AudioUri = (base64Audio: string): string => 'data:audio/mp3;base64,' + base64Audio;
