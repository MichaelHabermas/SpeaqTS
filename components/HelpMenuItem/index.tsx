import { ReactElement } from 'react';
import { Image, TouchableOpacity, View } from 'react-native';
import s from './styles';
import { assets } from '@/assets';
import { IGameCard } from '@/ts/interfaces/ICard';
import { AppText, FontEnum } from '../AppText';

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
                    <AppText fontFam={fontFam} style={s.help_menu_item_text}>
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
