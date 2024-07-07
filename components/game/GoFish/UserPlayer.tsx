import { AppText } from '@/components/AppText';
import { ReactElement } from 'react';
import { Image, View, StyleSheet } from 'react-native';
import { UserCard } from './UserCard';
import { border } from '@/styles/styles';
import { defaultTheme } from '@/styles/themes';
import { useAppContext } from '@/contexts/appContext/AppContextProvider';
import { useGoFishContext } from '@/contexts/goFishContext/GoFishContextProvider';

export const UserPlayer = (): ReactElement => {
  const { userProfile } = useAppContext();
  const { hands, scores, chosenCard, currPlayerTurn, setChosenCard } = useGoFishContext();
  const { playerChar } = userProfile;

  return (
    <View style={s.c}>
      <View style={s.cards_user}>
        {hands['0'].map((card) => (
          <UserCard card={card} isChosen={currPlayerTurn === 0 && card.id === chosenCard?.id} onPress={setChosenCard} key={card.id} />
        ))}
      </View>
      <View style={s.c_npc_right}>
        <Image accessibilityLabel={'Player'} source={playerChar.icon} />
        <View style={s.c_score}>
          <AppText fontSize={15} style={s.score_text}>
            {scores['0']}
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
