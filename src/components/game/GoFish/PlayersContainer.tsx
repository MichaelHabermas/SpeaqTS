import { ReactElement } from 'react';
import { StyleSheet, View } from 'react-native';
import { UserPlayer } from './UserPlayer';
import { RightPlayer } from './RightPlayer';
import { LeftPlayer } from './LeftPlayer';
import { TopPlayer } from './TopPlayer';
import { useGoFishContext } from '@/src/contexts/goFishContext/GoFishContextProvider';

export const PlayersContainer = (): ReactElement => {
  const { npcs, hands, scores, handlePlayerChoice } = useGoFishContext();

  // TODO: clean up the prop drilling
  return (
    <View accessibilityLabel='Characters' style={s.c}>
      <TopPlayer char={npcs[1]} hand={hands['2']} score={scores['2']} onPress={(): void => handlePlayerChoice(2)} />

      <View style={s.c_middle}>
        <LeftPlayer char={npcs[0]} hand={hands['1']} score={scores['1']} onPress={(): void => handlePlayerChoice(1)} />
        <RightPlayer char={npcs[2]} hand={hands['3']} score={scores['3']} onPress={(): void => handlePlayerChoice(3)} />
      </View>

      <UserPlayer />
    </View>
  );
};

const s = StyleSheet.create({
  c: {
    flex: 1,
  },
  c_middle: {
    flex: 1,
    flexDirection: 'row',
  },
});
