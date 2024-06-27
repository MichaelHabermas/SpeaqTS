import { assets } from '@/assets';
import { AppText } from '@/components/AppText';
import { baseShadow, border, cardAspectRatio } from '@/styles/styles';
import { getTabletResizeUnit } from '@/utils/responsive';
import { ReactElement } from 'react';
import { Image, StyleSheet, TouchableOpacity, View } from 'react-native';
import { IGoFishNpcProps } from './interfaces';
import { defaultTheme } from '@/styles/themes';
import { imageStyleProps } from '@/ts/types/imageStyleProps';

export const TopPlayer = ({ hand, onPress, score }: IGoFishNpcProps): ReactElement => {
  return (
    <View style={s.c}>
      <TouchableOpacity accessibilityLabel={'Top Npc'} style={s.p_top} onPress={(): void => onPress()}>
        <View style={s.cards_top}>
          {hand.map((card) => (
            <View style={[s.card_npc, s.card_top]} accessibilityLabel={card.cardText} key={card.id}>
              <Image style={s.card_image} source={assets.cards.otherCards.cBack} />
            </View>
          ))}
        </View>
        <View style={s.c_npc_right}>
          <Image style={s.npc_img} source={assets.chars.icons.jessica} />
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
  },
  card_top: {
    margin: -5,
  },
  cards_top: {
    // ...border(),
    flexDirection: 'row',
    marginLeft: 15,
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
  chars: {
    // ...border(),
    flex: 1,
  },
  npc_img: {
    height: 100,
    resizeMode: 'contain',
    width: 100,
  },
  p_top: {
    alignItems: 'center',
    flexDirection: 'column-reverse',
  },
  score_text: {
    color: color.white,
    textAlign: 'center',
    textAlignVertical: 'center',
  },
});
