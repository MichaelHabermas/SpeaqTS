import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { ColorValue, Pressable } from 'react-native';

import s from './styles';
import { StyleSheetTypes } from '../../styles/config/styles';
import { ITheme, useTheme } from '../../styles/config/themes';
import Text, { FontEnum } from '../Text';

export interface IButtonProps {
    color?: ColorValue;
    onPress: () => void;
    text: string;
    style?: StyleSheetTypes;
}

export const ButtonMain = (props: IButtonProps): JSX.Element => {
    const th: ITheme = useTheme();
    const { color = th.color.gold, onPress, style, text = 'PRESS' } = props;

    return (
        <Pressable style={[s.main_button, style]} onPress={onPress} testID={'Foo'}>
            <LinearGradient colors={[...th.gradients.main_button_gradient]} style={s.button}>
                <Text style={s.text} fontFam={FontEnum.alfa}>
                    {text}
                </Text>
            </LinearGradient>
        </Pressable>
    );
};
