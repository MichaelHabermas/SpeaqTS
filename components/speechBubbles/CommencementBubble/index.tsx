import { ReactElement } from 'react';
import { StyleSheetTypes } from '@/styles/styles';
import { SpeechBubble } from '../SpeechBubble';
import { ICommencementChar } from '@/ts/interfaces/ICommencementChars';

const speakerStyle: StyleSheetTypes = {
    height: 170,
    justifyContent: 'center',
    width: '100%',
};

interface ICommencementBubbleProps {
    bubbleChar: ICommencementChar,
    isReversed?: boolean
}

export const CommencementBubble = ({ bubbleChar, isReversed = false }: ICommencementBubbleProps): ReactElement => (
    <SpeechBubble
        speaker={bubbleChar.char}
        speakerStyle={speakerStyle}
        speechCount={0}
        speechBubbleText={bubbleChar.text}
        isReversed={isReversed}
    />
);
