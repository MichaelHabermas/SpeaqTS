import { noop } from 'lodash';
import { ReactElement } from 'react';

import { StyleSheetTypes } from '../../styles/styles';
import { ICharacter } from '../../ts/interfaces/ICharacter';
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

export const CommencementBubble = (speaker: ICommencementChar, isReversed: boolean = false): ReactElement => (
    <SpeechBubble
        speaker={speaker.char}
        speakerStyle={speakerStyle}
        speechCount={0}
        setSpeechCount={(): void => noop()}
        speechBubbleText={speaker.text}
        isReversed={isReversed}
    />
);
