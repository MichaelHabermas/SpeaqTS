import { AppText } from 'components/AppText';
import { ReactElement } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { baseShadow, centered, StyleSheetTypes, transparentTextShadow } from '@/styles/styles';
import { TranslationKey, useTranslations } from '@/utils/translations/useTranslations';
import { WINDOW_WIDTH } from '@/utils/constants';
import { defaultTheme } from '@/styles/themes';
import { getResponsiveFontSize } from '@/styles/getTitleFontSize';

const { color, baseUnit } = defaultTheme;

export interface IButtonProps {
    onPress: () => void;
    textKey: TranslationKey;
    style?: StyleSheetTypes;
}

export const ButtonMain = (props: IButtonProps): ReactElement => {
    const { onPress, style, textKey = 'press' } = props;

    const { t } = useTranslations();

    return (
        <Pressable style={[s.main_button, style]} onPress={onPress}>
            <View style={s.button}>
                <AppText style={s.text}>{t(textKey)}</AppText>
            </View>
        </Pressable>
    );
};

const s = StyleSheet.create({
    button: {
        ...baseShadow(), // Android
        backgroundColor: color.yellow,
        borderRadius: baseUnit,
        width: WINDOW_WIDTH < 500 ? '70%' : '50%',
    },
    main_button: {
        // ...baseShadow(), // iOS
        ...centered,
        borderRadius: baseUnit / 2,
        width: '100%',
    },
    text: {
        ...transparentTextShadow,
        color: color.light_blue,
        // fontSize: baseUnit * 2,
        fontSize: getResponsiveFontSize(3, 0.1),
        paddingBottom: 4,
        paddingHorizontal: baseUnit,
        textAlign: 'center',
        textAlignVertical: 'center',
    },
});
