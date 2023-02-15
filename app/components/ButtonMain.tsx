import { LinearGradient } from 'expo-linear-gradient';
import React, { useContext } from 'react';
import { ColorValue, Pressable } from 'react-native';

import AppContext from '../contexts/appContext/appContext';
import { IAppContext } from '../contexts/appContext/IAppContext';
import { StyleSheetTypes } from '../styles/config/styles';
import { ITheme, useTheme } from '../styles/config/themes';
import Text, { FontEnum } from './Text';

export interface IButtonProps {
    color?: ColorValue;
    onPress: () => void;
    title: string;
    style?: StyleSheetTypes;
}

const ButtonMain = (props: IButtonProps): JSX.Element => {
    const theme: ITheme = useTheme();
    const { color = theme.color.gold, onPress, style, title = 'PRESS' } = props;

    const { styles } = useContext<IAppContext>(AppContext);

    return (
        <Pressable style={[styles.mainButton, { backgroundColor: color }, style]} onPress={onPress}>
            <LinearGradient colors={[...theme.gradients.main_button_gradient]} style={styles.button}>
                <Text style={styles.text} fontFam={FontEnum.alfa}>
                    {title}
                </Text>
            </LinearGradient>
        </Pressable>
    );
};

export default ButtonMain;
