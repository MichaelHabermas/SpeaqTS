import { assets } from '@/assets';
import { AppText } from '@/components/AppText';
import { baseShadow, border, cardAspectRatio } from '@/styles/styles';
import { getTabletResizeUnit } from '@/utils/responsive';
import { ReactElement } from 'react';
import { Image, StyleSheet, TouchableOpacity, View } from 'react-native';
import { IGoFishNpcProps } from './interfaces';
import { defaultTheme } from '@/styles/themes';
import { imageStyleProps } from '@/ts/types/imageStyleProps';

export const LeftPlayer = ({ hand, onPress, score }: IGoFishNpcProps): ReactElement => {
  return (
    <View style={s.c}>
      <TouchableOpacity accessibilityLabel={'Left Npc'} style={s.p_left} onPress={(): void => onPress()}>
        <View style={s.cards_left}>
          {hand.map((card) => (
            <View style={[s.card_npc, s.card_side]} accessibilityLabel={card.cardText} key={card.id}>
              <Image style={s.card_image} source={assets.cards.otherCards.cBack} />
            </View>
          ))}
        </View>
        <View style={s.c_npc_right}>
          <Image style={s.npc_img} source={assets.chars.icons.toby} />
          <View style={s.c_score}>
            <AppText fontSize={15} style={s.score_text}>
              {score}
            </AppText>
          </View>
        </View>
      </TouchableOpacity>
    </View>
  );
};

const { color } = defaultTheme;
const cardStyle: imageStyleProps = {
  height: '100%',
  aspectRatio: cardAspectRatio,
  width: '100%',
  position: 'absolute',
  resizeMode: 'contain',
};

const s = StyleSheet.create({
  c: {
    alignItems: 'center',
    flex: 1,
    flexDirection: 'row-reverse',
    justifyContent: 'flex-end',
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
  c_npc_right: {
    position: 'relative',
  },
  card_image: cardStyle,
  card_npc: {
    ...baseShadow(),
    aspectRatio: cardAspectRatio,
    height: getTabletResizeUnit(7, 5),
  },
  card_side: {
    marginTop: -35,
    transform: [{ rotate: '90deg' }],
  },
  cards_left: {
    // ...border(),
  },
  chars: {
    // ...border(),
    flex: 1,
  },
  npc_img: {
    height: 100,
    resizeMode: 'contain',
    width: 100,
  },
  p_left: {
    // ...border(),
    alignItems: 'center',
    flexDirection: 'row-reverse',
  },
  score_text: {
    color: color.white,
    textAlign: 'center',
    textAlignVertical: 'center',
  },
});
