import { CommencementBubble } from '@/components/speechBubbles/CommencementBubble';
import { ReactElement } from 'react';
import { Modal, StyleSheet, View } from 'react-native';
import { IIncidentals } from '@/data/incidentals/types';
import { getResponsiveHeight } from '@/utils/responsive';
import { useDoubleBubble } from '@/hooks/useDoubleBubble';
import { ScreenName } from '@/ts/enums/ScreenName';

type IncidentalModalProps = {
  incidentals: IIncidentals;
  isOpen: boolean;
};

export const CommencementModal = ({ incidentals, isOpen }: IncidentalModalProps): ReactElement => {
  const { showSecondBubble, bubbleChars } = useDoubleBubble({ screen: ScreenName.GameOver, incidentals });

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
