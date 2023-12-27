import { noop } from 'lodash';
import { ReactElement, useEffect, useState } from 'react';
import { Modal, View } from 'react-native';

import s from './styles';
import { useAppContext } from '../../contexts/appContext/AppContextProvider';
import { characters } from '../../data/characters';
import { IIncidentals } from '../../data/incidentals/types';
import { centered, StyleSheetTypes } from '../../styles/styles';
import { Gender } from '../../ts/enums/Gender';
import { ICharacter } from '../../ts/interfaces/ICharacter';
import { getRandomArrayElement } from '../../utils/gameLogic';
import { getIncidental } from '../../utils/getIncidental';
import { SpeechBubble } from '../SpeechBubble';

const speakerStyle: StyleSheetTypes = {
    ...centered,
    height: 170,
    width: '100%',
};

const CommencementBubble = (secondChar: ICharacter, secondBubbleText: string, isReversed: boolean = false): ReactElement => (
    <SpeechBubble
        speaker={secondChar}
        speakerStyle={speakerStyle}
        speechCount={0}
        setSpeechCount={(): void => noop()}
        speechBubbleText={secondBubbleText}
        isReversed={isReversed}
    />
);

interface IIncidentalModalProps {
    incidentals: IIncidentals;
    isOpen: boolean;
}

export const CommencementModal = ({ incidentals, isOpen }: IIncidentalModalProps): ReactElement => {
    const { gameSettings, userProfile } = useAppContext();
    const { languageToLearn, userGender } = userProfile;
    const gameLevel: number | null = gameSettings.currentLevel;

    // const [showSecondBubble, setShowSecondBubble] = useState<boolean>(false);

    if (!languageToLearn || !gameLevel) {
        throw new Error('Missing languageToLearn || currentLevel');
    }

    const getBubbleText = (speakerGender: Gender): string =>
        getIncidental({
            incidentals,
            language: languageToLearn,
            speakerGender,
            userGender,
            gameLevel,
        });

    const firstChar: ICharacter = getRandomArrayElement(characters);
    const secondChar: ICharacter = getRandomArrayElement(characters.filter(({ id }) => firstChar.id !== id));
    const firstBubbleText: string = getBubbleText(firstChar.gender);
    const secondBubbleText: string = getBubbleText(secondChar.gender);

    // useEffect(() => {
    //     setTimeout(() => setShowSecondBubble(true), 1000);
    // }, []);

    return (
        <Modal animationType={'fade'} transparent={true} visible={isOpen}>
            <View style={s.modal}>
                {/*{CommencementBubble(firstChar, firstBubbleText)}*/}
                {/*{showSecondBubble && CommencementBubble(secondChar, secondBubbleText, true)}*/}
                <SpeechBubble
                    speaker={firstChar}
                    speakerStyle={speakerStyle}
                    speechCount={0}
                    setSpeechCount={(): void => noop()}
                    speechBubbleText={firstBubbleText}
                />
                <SpeechBubble
                    speaker={secondChar}
                    speakerStyle={speakerStyle}
                    speechCount={0}
                    setSpeechCount={(): void => noop()}
                    speechBubbleText={secondBubbleText}
                    isReversed
                />
            </View>
        </Modal>
    );
};
