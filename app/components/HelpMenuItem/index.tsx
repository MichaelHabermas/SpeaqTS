import { Image, TouchableOpacity, View } from 'react-native';

import s from './styles';
import { assets } from '../../assets';
import { IGameCard } from '../../ts/interfaces/ICard';
import { styleProps } from '../../ts/types/styleProps';
import Text, { FontEnum } from '../Text';

interface IHelpMenuItemProps {
    card: IGameCard;
    onPress: (item: IGameCard) => void;
    fontFam?: FontEnum;
}

export const HelpMenuItem = (props: IHelpMenuItemProps): JSX.Element => {
    const { card, onPress, fontFam = FontEnum.bowlby } = props;

    return (
        <TouchableOpacity onPress={(): void => onPress(card)}>
            <View style={s.help_menu_item_container}>
                <View style={s.text_container}>
                    <Text fontFam={fontFam} style={s.help_menu_item_text}>
                        {card.cardText}
                    </Text>
                </View>
                <View style={s.card}>
                    <Image style={s.card_image as styleProps} source={assets.cards.otherCards.cFront} />
                    <Image style={s.card_image as styleProps} source={card.image} />
                </View>
            </View>
        </TouchableOpacity>
    );
};
