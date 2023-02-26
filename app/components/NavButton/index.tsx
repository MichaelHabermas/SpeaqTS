import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { Image, ImageSourcePropType, ImageStyle, StyleProp, TouchableOpacity } from 'react-native';

import s from './styles';
import { StyleSheetTypes } from '../../styles/config/styles';
import { useTheme } from '../../styles/config/themes';

interface INavButton {
    icon: ImageSourcePropType | undefined;
    onPress: (() => void) | undefined;
    positionAndSize: StyleSheetTypes | StyleSheetTypes[];
    shape?: StyleSheetTypes | StyleSheetTypes[];
}

export const NavButton = (props: INavButton): JSX.Element => {
    const { gradients } = useTheme();
    const { icon, onPress, positionAndSize, shape } = props;

    return (
        <TouchableOpacity onPress={onPress} style={[s.nav_button_over_container, positionAndSize]}>
            <LinearGradient colors={[...gradients.main_button_gradient]} style={[s.nav_button_container, shape]}>
                {icon && <Image source={icon} style={s.icon as StyleProp<ImageStyle>} />}
            </LinearGradient>
        </TouchableOpacity>
    );
};
