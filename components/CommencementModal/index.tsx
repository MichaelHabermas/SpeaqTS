import { CommencementBubble, ICommencementChar } from '@/components/CommencementBubble';
import { ReactElement, useEffect, useState } from 'react';
import { Modal, View } from 'react-native';
import s from './styles';
import { useAppContext } from '@/contexts/appContext/AppContextProvider';
import { characters } from '@/data/characters';
import { IIncidentals } from '@/data/incidentals/types';
import { Gender } from '@/ts/enums/Gender';
import { ICharacter } from '@/ts/interfaces/ICharacter';
import { getRandomArrayElement } from '@/utils/gameLogic';
import { getIncidental } from '@/utils/getIncidental';

interface ICommencementChars {
    first: ICommencementChar;
    second: ICommencementChar;
}

interface IIncidentalModalProps {
    incidentals: IIncidentals;
    isOpen: boolean;
}

export const CommencementModal = ({ incidentals, isOpen }: IIncidentalModalProps): ReactElement => {
    const { gameSettings, userProfile } = useAppContext();
    const { languageToLearn, userGender } = userProfile;
    
    const [showSecondBubble, setShowSecondBubble] = useState<boolean>(false);
    
    const gameLevel: number | null = gameSettings.currentLevel;

    const getBubbleText = (speakerGender: Gender): string => {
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
    };

    const createBubbleChars = (): ICommencementChars => {
        const first: ICharacter = getRandomArrayElement(characters);
        const second: ICharacter = getRandomArrayElement(characters.filter(({ id }) => first.id !== id));
        const firstBubbleText: string = getBubbleText(first.gender);
        const secondBubbleText: string = getBubbleText(second.gender);

        return {
            first: { char: first, text: firstBubbleText },
            second: { char: second, text: secondBubbleText },
        };
    };

    useEffect(() => {
        setTimeout(() => setShowSecondBubble(true), 2000);
    }, []);

    const chars = createBubbleChars();

    return (
        <Modal animationType={'fade'} transparent={true} visible={isOpen}>
            <View style={s.bubblesContainer}>
                <CommencementBubble bubbleChar={chars.first} />
                {showSecondBubble && <CommencementBubble bubbleChar={chars.second} isReversed />}
            </View>
        </Modal>
    );
};
