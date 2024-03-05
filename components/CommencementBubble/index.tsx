import { ReactElement } from 'react';
import { StyleSheetTypes } from '@/styles/styles';
import { ICharacter } from '@/ts/interfaces/ICharacter';
import { SpeechBubble } from '../SpeechBubble';

const speakerStyle: StyleSheetTypes = {
    height: 170,
    justifyContent: 'center',
    width: '100%',
};

export interface ICommencementChar {
    char: ICharacter;
    text: string;
}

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
