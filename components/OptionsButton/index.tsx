import { AppText } from 'components/AppText';
import { ReactElement } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { TranslationKey, useTranslations } from '@/utils/translations/useTranslations';
import { baseShadow, centered, StyleSheetTypes, transparentTextShadow } from '@/styles/styles';
import { defaultTheme } from '@/styles/themes';

const { color } = defaultTheme;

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
                <AppText style={s.options_button_text}>{t(textKey)}</AppText>
            </View>
        </Pressable>
    );
};

const s = StyleSheet.create({
    options_button_container: {
        ...centered,
        backgroundColor: color.white,
        borderRadius: 50,
        height: 60,
        width: 160,
    },
    options_button_selected_container: {
        ...baseShadow(),
        backgroundColor: color.gold,
    },
    options_button_text: {
        ...transparentTextShadow,
        color: color.light_blue,
        fontSize: 30,
    },
});
