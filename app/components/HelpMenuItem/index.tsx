import React from 'react';
import { Image, ImageStyle, StyleProp, TouchableOpacity, View } from 'react-native';

import s from './styles';
import { assets } from '../../assets';
import { IHelpCard } from '../../ts/interfaces/IHelpCard';
import Text, { FontEnum } from '../Text';

interface IHelpMenuItemProps {
    card: IHelpCard;
    onPress: (item: IHelpCard) => void;
    fontFam?: FontEnum;
}

export const HelpMenuItem = (props: IHelpMenuItemProps): JSX.Element => {
    const { card, onPress, fontFam = FontEnum.bowlby } = props;

    return (
        <TouchableOpacity onPress={(): void => onPress(card)}>
            <View style={s.help_menu_item_container}>
                <View style={s.text_container}>
                    <Text fontFam={fontFam} style={s.help_menu_item_text}>
                        {card.name}
                    </Text>
                </View>
                <View style={s.card}>
                    <Image style={s.card_image as StyleProp<ImageStyle>} source={assets.cards.otherCards.cFront} />
                    <Image style={s.card_image as StyleProp<ImageStyle>} source={card.image} />
                </View>
            </View>
        </TouchableOpacity>
    );
};
