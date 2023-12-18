import { ReactElement } from 'react';
import { Pressable, View } from 'react-native';

import s from './styles';
import { StyleSheetTypes } from '../../styles/styles';
import { TranslationKey, useTranslations } from '../../utils/translations/useTranslations';
import Text from '../Text';

interface IOptionsButton {
    isSelected?: boolean;
    onPress: () => void;
    textKey: TranslationKey;
    style?: StyleSheetTypes;
}

export const OptionsButton = (props: IOptionsButton): ReactElement => {
    const { isSelected = false, onPress, style, textKey = 'test' } = props;

    const { t } = useTranslations();

    return (
        <Pressable onPress={onPress}>
            <View style={[s.options_button_container, isSelected ? s.options_button_selected_container : {}, style]}>
                <Text style={s.options_button_text}>{t(textKey)}</Text>
            </View>
        </Pressable>
    );
};
