import { CommencementBubble } from '@/components/speechBubbles/CommencementBubble';
import { ReactElement, useEffect, useState } from 'react';
import { Modal, StyleSheet, View } from 'react-native';
import { useAppContext } from '@/contexts/appContext/AppContextProvider';
import { IIncidentals } from '@/data/incidentals/types';
import { ICommencementChars } from '@/ts/interfaces/ICommencementChars';
import { createIncidentalBubbleChars } from '../createIncidentalBubbleChars';
import { getResponsiveHeight } from '@/utils/responsive';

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

const s = StyleSheet.create({
    bubblesContainer: {
        alignSelf: 'center',
        bottom: -100,
        height: getResponsiveHeight(60),
        justifyContent: 'space-evenly',
    },
});
