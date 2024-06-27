import { assets } from '@/assets';
import { AppText } from '@/components/AppText';
import { IGameCard } from '@/ts/interfaces/ICard';
import { ReactElement } from 'react';
import { Image, View, StyleSheet } from 'react-native';
import { UserCard } from './UserCard';
import { border } from '@/styles/styles';
import { defaultTheme } from '@/styles/themes';
import { IGoFishBasePlayerProps } from './interfaces';

export interface IGoFishUserPlayerProps extends IGoFishBasePlayerProps {
  chosenPlayerCard: IGameCard | null;
  onPress: (card: IGameCard) => void;
}

export const UserPlayer = ({ hand, chosenPlayerCard, onPress, score }: IGoFishUserPlayerProps): ReactElement => {
  return (
    <View style={s.c}>
      <View style={s.cards_user}>
        {hand.map((card) => (
          <UserCard card={card} isChosen={card.id === chosenPlayerCard?.id} onPress={onPress} key={card.id} />
        ))}
      </View>
      <View style={s.c_npc_right}>
        <Image accessibilityLabel={'Player'} source={assets.chars.icons.sasha} />
        <View style={s.c_score}>
          <AppText fontSize={15} style={s.score_text}>
            {score}
          </AppText>
        </View>
      </View>
    </View>
  );
};

const { color } = defaultTheme;

const s = StyleSheet.create({
  c: {
    alignItems: 'center',
    flex: 1.5,
    justifyContent: 'flex-end',
  },
  c_npc_right: {
    position: 'relative',
  },
  c_score: {
    ...border(color.white, 3),
    alignItems: 'center',
    backgroundColor: color.red,
    borderRadius: 100,
    height: 30,
    justifyContent: 'center',
    position: 'absolute',
    width: 30,
  },
  cards_user: {
    // ...border(),
    alignItems: 'flex-end',
    flexDirection: 'row',
    marginLeft: 15,
  },
  chars: {
    // ...border(),
    flex: 1,
  },
  score_text: {
    color: color.white,
    textAlign: 'center',
    textAlignVertical: 'center',
  },
});
