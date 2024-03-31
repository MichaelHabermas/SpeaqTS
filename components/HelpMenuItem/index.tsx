import { deviceSize, getTabletResize, getTabletResizeUnit } from '@/utils/responsive';
import { ReactElement } from 'react';
import { Image, StyleSheet, TouchableOpacity, View } from 'react-native';
import { assets } from '@/assets';
import { IGameCard } from '@/ts/interfaces/ICard';
import { AppText, FontEnum } from '../AppText';
import { baseShadow, cardAspectRatio } from '@/styles/styles';
import { defaultTheme } from '@/styles/themes';
import { imageStyleProps } from '@/ts/types/imageStyleProps';

const { color, font } = defaultTheme;

interface IHelpMenuItemProps {
    card: IGameCard;
    onPress: (item: IGameCard) => void;
    fontFam?: FontEnum;
}

export const HelpMenuItem = (props: IHelpMenuItemProps): ReactElement => {
    const { card, onPress, fontFam = FontEnum.bowlby } = props;

    return (
        <TouchableOpacity accessibilityLabel={card.cardText} style={s.c} onPress={(): void => onPress(card)}>
            <View accessibilityLabel={card.cardText} style={s.c_c}>
                <View style={s.text_container}>
                    <AppText fontFam={fontFam} style={s.text} fontSize={getTabletResize(font.XL, font.M)}>
                        {card.cardText}
                    </AppText>
                </View>
                <View style={s.card}>
                    <Image style={s.card_image} source={assets.cards.otherCards.cFront} />
                    <Image style={s.card_image} source={card.image} />
                </View>
            </View>
        </TouchableOpacity>
    );
};

const helpCardStyle: imageStyleProps = {
    height: '100%',
    width: '100%',
    position: 'absolute',
    resizeMode: 'contain',
};

const s = StyleSheet.create({
    c: {
        alignSelf: 'center',
        width: '96%',
    },
    c_c: {
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '100%',
    },
    card: {
        ...baseShadow(), // Why doesn't the Android shadow work here?
        aspectRatio: cardAspectRatio,
        height: getTabletResizeUnit(13, 10),
        transform: [{ rotate: '10deg' }],
    },
    card_image: helpCardStyle,
    text: {
        alignSelf: 'flex-start',
        color: color.white,
    },
    text_container: {
        justifyContent: 'center',
        width: deviceSize.isTablet ? '80%' : '75%',
    },
});
