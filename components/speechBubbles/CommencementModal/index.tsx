import { CommencementBubble } from '@/components/speechBubbles/CommencementBubble';
import { useNavigationContext } from '@/contexts/navigationContext/NavigationContextProvider';
import { IIncidentals } from '@/data/incidentals/types';
import { useDoubleBubble } from '@/hooks/useDoubleBubble';
import { ScreenName } from '@/ts/enums/ScreenName';
import { getResponsiveHeight } from '@/utils/responsive';
import { ReactElement } from 'react';
import { Modal, StyleSheet, View } from 'react-native';
import { Loading } from '@/components/Loading';

type IncidentalModalProps = {
  incidentals: IIncidentals;
  isOpen: boolean;
};

/** Used in gameplay screen */
export const CommencementModal = ({ incidentals, isOpen }: IncidentalModalProps): ReactElement => {
  const { currentScreen } = useNavigationContext();
  const { showSecondBubble, bubbleChars } = useDoubleBubble({ screen: ScreenName.GameOver, incidentals });

  if (currentScreen !== ScreenName.GamePlay) {
    return <Loading />;
  }

  return (
    <Modal animationType='fade' transparent visible={isOpen}>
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
