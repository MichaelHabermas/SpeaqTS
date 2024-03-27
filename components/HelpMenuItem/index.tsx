import { ReactElement } from 'react';
import { Image, StyleSheet, TouchableOpacity, View } from 'react-native';
import { assets } from '@/assets';
import { IGameCard } from '@/ts/interfaces/ICard';
import { AppText, FontEnum } from '../AppText';
import { baseShadow, cardAspectRatio } from '@/styles/styles';
import { defaultTheme } from '@/styles/themes';
import { imageStyleProps } from '@/ts/types/imageStyleProps';

const { color, baseUnit } = defaultTheme;

interface IHelpMenuItemProps {
    card: IGameCard;
    onPress: (item: IGameCard) => void;
    fontFam?: FontEnum;
}

export const HelpMenuItem = (props: IHelpMenuItemProps): ReactElement => {
    const { card, onPress, fontFam = FontEnum.bowlby } = props;

    return (
        <TouchableOpacity style={s.list_item} onPress={(): void => onPress(card)}>
            <View style={s.help_menu_item_container}>
                <View style={s.text_container}>
                    <AppText fontFam={fontFam} style={s.help_menu_item_text} fontSize={25}>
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
    card: {
        // TODO: FIX THIS STYLING (aspect ratio)
        ...baseShadow(), // Why doesn't the Android shadow work here?
        aspectRatio: cardAspectRatio,
        height: baseUnit * 13,
        transform: [{ rotate: '10deg' }],
        width: baseUnit * 9,
    },
    card_image: helpCardStyle,
    help_menu_item_container: {
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'space-evenly',
        width: '100%',
    },
    help_menu_item_text: {
        color: color.white,
    },
    list_item: {
        width: '100%',
    },
    text_container: {
        justifyContent: 'center',
        width: '80%',
    },
});
