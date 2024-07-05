import { ReactElement } from 'react';
import { StyleSheet, View } from 'react-native';
import { Screen } from '@/components/Screen';
import { CommencementBubble } from '@/components/speechBubbles/CommencementBubble';
import { ScreenName } from '@/ts/enums/ScreenName';
import { openers } from '@/data/incidentals/openers';
import { getResponsiveHeight } from '@/utils/responsive';
import { useDoubleBubble } from '@/hooks/useDoubleBubble';

const Greeting = (): ReactElement => {
  const { showSecondBubble, bubbleChars } = useDoubleBubble({ screen: ScreenName.GamePlay, incidentals: openers });

  return (
    <Screen navButtonProps={{}}>
      <View style={s.bubbles_container}>
        <CommencementBubble bubbleChar={bubbleChars.first} />
        {showSecondBubble && <CommencementBubble bubbleChar={bubbleChars.second} isReversed />}
      </View>
    </Screen>
  );
};

export default Greeting;

const s = StyleSheet.create({
  bubbles_container: {
    alignItems: 'center',
    height: getResponsiveHeight(80),
    justifyContent: 'space-evenly',
  },
});
