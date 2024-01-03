import { ReactElement, useEffect, useState } from 'react';
import { Modal, View } from 'react-native';

import s from './styles';
import { useAppContext } from '../../contexts/appContext/AppContextProvider';
import { characters } from '../../data/characters';
import { IIncidentals } from '../../data/incidentals/types';
import { Gender } from '../../ts/enums/Gender';
import { ICharacter } from '../../ts/interfaces/ICharacter';
import { getRandomArrayElement } from '../../utils/gameLogic';
import { getIncidental } from '../../utils/getIncidental';
import { CommencementBubble, ICommencementChar } from '../CommencementBubble';

interface ICommencementChars {
    firstChar: ICommencementChar;
    secondChar: ICommencementChar;
}

interface IIncidentalModalProps {
    incidentals: IIncidentals;
    isOpen: boolean;
}

export const CommencementModal = ({ incidentals, isOpen }: IIncidentalModalProps): ReactElement => {
    const { gameSettings, userProfile } = useAppContext();
    const { languageToLearn, userGender } = userProfile;
    const gameLevel: number | null = gameSettings.currentLevel;

    const [showSecondBubble, setShowSecondBubble] = useState<boolean>(false);
    const [chars] = useState<ICommencementChars>(createBubbleChars());

    function getBubbleText(speakerGender: Gender): string {
        if (!languageToLearn || !gameLevel) {
            throw new Error('Missing languageToLearn || currentLevel');
        }

        return getIncidental({
            incidentals,
            language: languageToLearn,
            speakerGender,
            userGender,
            gameLevel,
        });
    }

    function createBubbleChars(): ICommencementChars {
        const firstChar: ICharacter = getRandomArrayElement(characters);
        const secondChar: ICharacter = getRandomArrayElement(characters.filter(({ id }) => firstChar.id !== id));
        const firstBubbleText: string = getBubbleText(firstChar.gender);
        const secondBubbleText: string = getBubbleText(secondChar.gender);

        return {
            firstChar: { char: firstChar, text: firstBubbleText },
            secondChar: { char: secondChar, text: secondBubbleText },
        };
    }

    useEffect(() => {
        setTimeout(() => setShowSecondBubble(true), 2000);
    }, []);

    return (
        <Modal animationType={'fade'} transparent={true} visible={isOpen}>
            <View style={s.modal}>
                {CommencementBubble(chars.firstChar)}
                {showSecondBubble && CommencementBubble(chars.secondChar, true)}
            </View>
        </Modal>
    );
};
