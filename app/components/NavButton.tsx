import { LinearGradient } from 'expo-linear-gradient';
import React, { useContext } from 'react';
import { Image, ImageSourcePropType, ImageStyle, StyleProp, TouchableOpacity } from 'react-native';

import AppContext from '../contexts/appContext/appContext';
import { IAppContext } from '../contexts/appContext/IAppContext';
import { StyleSheetTypes } from '../styles/config/styles';
import { ITheme, useTheme } from '../styles/config/themes';

interface INavButton {
    icon: ImageSourcePropType | undefined;
    onPress: (() => void) | undefined;
    positionAndSize: StyleSheetTypes | StyleSheetTypes[];
    shape?: StyleSheetTypes | StyleSheetTypes[];
}

const NavButton = (props: INavButton): JSX.Element => {
    const { styles } = useContext<IAppContext>(AppContext);
    const theme: ITheme = useTheme();
    const { icon, onPress, positionAndSize, shape } = props;

    return (
        <TouchableOpacity onPress={onPress} style={[styles.navButtonOverContainer, positionAndSize]}>
            <LinearGradient
                colors={[...theme.gradients.main_button_gradient]}
                style={[styles.navButtonContainer, shape]}
            >
                {icon && <Image source={icon} style={styles.icon as StyleProp<ImageStyle>} />}
            </LinearGradient>
        </TouchableOpacity>
    );
};

export default NavButton;
