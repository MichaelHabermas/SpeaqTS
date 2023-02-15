import React from 'react';
import { Image, ImageStyle, Pressable, StyleProp, View } from 'react-native';

import s from './styles';
import { assets } from '../../assets';
import Text, { FontEnum } from '../Text';

interface IMenuButton {
    chosen: boolean;
    onPress: () => void;
    title: string;
}

const MenuButton = (props: IMenuButton): JSX.Element => {
    const { chosen, onPress, title } = props;

    return (
        <Pressable onPress={onPress}>
            <View style={s.menu_button_container}>
                {chosen && <Image style={s.club as StyleProp<ImageStyle>} source={assets.menuAssets.orangeClub} />}
                <Text style={s.selection_item} fontFam={FontEnum.bowlby}>
                    {title}
                </Text>
            </View>
        </Pressable>
    );
};

export default MenuButton;
