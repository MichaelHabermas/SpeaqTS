import { ReactElement } from 'react';
import { SpeechBubble } from '../SpeechBubble';
import { ICommencementChar } from '@/src/ts/interfaces/ICommencementChars';

interface ICommencementBubbleProps {
  bubbleChar: ICommencementChar;
  isReversed?: boolean;
  opt?: undefined | (() => void);
}

export const CommencementBubble = ({ bubbleChar, opt, isReversed = false }: ICommencementBubbleProps): ReactElement => (
  <SpeechBubble opt={opt} speaker={bubbleChar.char} speechCount={0} speechBubbleText={bubbleChar.text} isReversed={isReversed} />
);
