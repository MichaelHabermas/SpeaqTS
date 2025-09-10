import { Screen } from '@/src/components/Screen';
import { CommencementBubble } from '@/src/components/speechBubbles/CommencementBubble';
import { useNavigationContext } from '@/src/contexts/navigationContext/NavigationContextProvider';
import { openers } from '@/src/data/incidentals/openers';
import { useDoubleBubble } from '@/src/hooks/useDoubleBubble';
import { ScreenName } from '@/src/ts/enums/ScreenName';
import { getResponsiveHeight } from '@/src/utils/responsive';
import { ReactElement } from 'react';
import { StyleSheet, View } from 'react-native';

const GreetingView = (): ReactElement => {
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

const Greeting = (): ReactElement => {
  const { currentScreen } = useNavigationContext();

  return currentScreen !== ScreenName.Greeting ? <View></View> : <GreetingView />;
};

export default Greeting;

const s = StyleSheet.create({
  bubbles_container: {
    alignItems: 'center',
    height: getResponsiveHeight(80),
    justifyContent: 'space-evenly',
  },
});
