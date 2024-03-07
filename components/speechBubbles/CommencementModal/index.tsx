import { CommencementBubble } from '@/components/speechBubbles/CommencementBubble';
import { ReactElement, useEffect, useState } from 'react';
import { Modal, View } from 'react-native';
import s from './styles';
import { useAppContext } from '@/contexts/appContext/AppContextProvider';
import { IIncidentals } from '@/data/incidentals/types';
import { ICommencementChars } from '@/ts/interfaces/ICommencementChars';
import { createIncidentalBubbleChars } from '../createIncidentalBubbleChars';

interface IIncidentalModalProps {
    incidentals: IIncidentals;
    isOpen: boolean;
}

export const CommencementModal = ({ incidentals, isOpen }: IIncidentalModalProps): ReactElement => {
    const { gameSettings, userProfile } = useAppContext();

    const [showSecondBubble, setShowSecondBubble] = useState<boolean>(false);
    const [bubbleChars] = useState<ICommencementChars>(createIncidentalBubbleChars(userProfile, gameSettings.currentLevel, incidentals));
    
    useEffect(() => {
        // TODO: do better ( look at greetings screen)
        setTimeout(() => setShowSecondBubble(true), 3000);
    }, []);

    return (
        <Modal animationType={'fade'} transparent={true} visible={isOpen}>
            <View style={s.bubblesContainer}>
                <CommencementBubble bubbleChar={bubbleChars.first} />
                {showSecondBubble && <CommencementBubble bubbleChar={bubbleChars.second} isReversed />}
            </View>
        </Modal>
    );
};
