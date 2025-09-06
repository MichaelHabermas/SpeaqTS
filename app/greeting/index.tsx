import { Screen } from '@/components/Screen';
import { CommencementBubble } from '@/components/speechBubbles/CommencementBubble';
import { useNavigationContext } from '@/contexts/navigationContext/NavigationContextProvider';
import { openers } from '@/data/incidentals/openers';
import { useDoubleBubble } from '@/hooks/useDoubleBubble';
import { ScreenName } from '@/ts/enums/ScreenName';
import { getResponsiveHeight } from '@/utils/responsive';
import { ReactElement } from 'react';
import { StyleSheet, View } from 'react-native';

const Greeting = (): ReactElement => {
  const { currentScreen } = useNavigationContext();

  if (currentScreen !== ScreenName.Greeting) {
    return <View></View>;
  }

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
