import { ReactElement } from 'react';
import { SpeechBubble } from '../SpeechBubble';
import { ICommencementChar } from '@/ts/interfaces/ICommencementChars';

interface ICommencementBubbleProps {
    bubbleChar: ICommencementChar,
    isReversed?: boolean
}

export const CommencementBubble = ({ bubbleChar, isReversed = false }: ICommencementBubbleProps): ReactElement => (
    <SpeechBubble
        speaker={bubbleChar.char}
        speechCount={0}
        speechBubbleText={bubbleChar.text}
        isReversed={isReversed}
    />
);
