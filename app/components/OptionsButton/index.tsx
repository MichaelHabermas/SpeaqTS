import React from 'react';
import { Pressable, View } from 'react-native';

import s from './styles';
import { StyleSheetTypes } from '../../styles/config/styles';
import Text, { FontEnum } from '../Text';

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
                <Text fontFam={FontEnum.alfa} style={s.options_button_text}>
                    {btnText}
                </Text>
                {isSelected && (
                    <View style={[s.options_button_container, s.options_button_selected_container, style]}>
                        <Text fontFam={FontEnum.alfa} style={s.options_button_text}>
                            {btnText}
                        </Text>
                    </View>
                )}
            </View>
        </Pressable>
    );
};

export default OptionsButton;
