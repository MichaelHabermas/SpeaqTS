import React from 'react';
import { Pressable, View } from 'react-native';

import { StyleSheetTypes } from '../../styles/config/styles';
import Text, { Font } from '../Text';
import s from './styles';

interface IOptionsButton {
    isSelected?: boolean;
    onPress: () => void;
    btnText: string;
    style?: StyleSheetTypes;
}

const OptionsButton = (props: IOptionsButton): JSX.Element => {
    const { isSelected = false, onPress, style, btnText = 'TEST' } = props;

    return (
        <Pressable onPress={onPress}>
            <View style={[s.options_button_container, style]}>
                <Text fontFam={Font.alfa} style={s.options_button_text}>
                    {btnText}
                </Text>
                {isSelected && (
                    <View style={[s.options_button_container, s.options_button_selected_container, style]}>
                        <Text fontFam={Font.alfa} style={s.options_button_text}>
                            {btnText}
                        </Text>
                    </View>
                )}
            </View>
        </Pressable>
    );
};

export default OptionsButton;
