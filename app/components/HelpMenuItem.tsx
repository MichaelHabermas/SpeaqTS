import React, { useContext } from 'react';
import { Image, ImageStyle, StyleProp, TouchableOpacity, View } from 'react-native';

import { assets } from '../assets';
import AppContext from '../contexts/appContext/appContext';
import { IAppContext, IHelpCard } from '../contexts/appContext/IAppContext';
import Text, { FontEnum } from './Text';

interface IHelpMenuItem {
    card: IHelpCard;
    // this ma change
    onPress: () => void;
    fontFam?: FontEnum;
}

const HelpMenuItem = (props: IHelpMenuItem): JSX.Element => {
    const { card, onPress, fontFam = FontEnum.bowlby } = props;

    const { styles } = useContext<IAppContext>(AppContext);

    return (
        <TouchableOpacity onPress={onPress}>
            <View style={styles.helpMenuItemContainer}>
                <View style={styles.textContainer}>
                    <Text fontFam={fontFam} style={styles.helpMenuItemText}>
                        {card.name}
                    </Text>
                </View>
                <View style={styles.card}>
                    <Image style={styles.cardImage as StyleProp<ImageStyle>} source={assets.cards.otherCards.cFront} />
                    <Image style={styles.cardImage as StyleProp<ImageStyle>} source={card.image} />
                </View>
            </View>
        </TouchableOpacity>
    );
};

export default HelpMenuItem;
