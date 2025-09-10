import { getTabletResize } from '@/src/utils/responsive';
import { ReactElement } from 'react';
import { AppText } from '../../../AppText';
import { StyleSheet, View } from 'react-native';
import { centered, maxNavBtnSize } from '@/src/styles/styles';
import { defaultTheme } from '@/src/styles/themes';
import { useMatchAndMemoryContext } from '@/src/contexts/matchAndMemoryContext/MatchAndMemoryContextProvider';

const { color } = defaultTheme;

export const StreakTracker = (): ReactElement => {
  const { streak } = useMatchAndMemoryContext();

  const trackerText: string = streak.toString();
  const fontSize = getTabletResize(35, 25);

  return (
    <View style={s.streak_container}>
      <View style={s.streak_bubble}>
        <AppText style={s.streak_text} fontSize={fontSize}>
          {trackerText}
        </AppText>
      </View>
    </View>
  );
};

const s = StyleSheet.create({
  streak_bubble: {
    backgroundColor: color.red,
    borderRadius: 100,
    paddingHorizontal: 30,
    paddingVertical: 5,
  },
  streak_container: {
    ...centered,
    height: maxNavBtnSize,
  },
  streak_text: {
    textAlign: 'center',
    textAlignVertical: 'center',
  },
});
