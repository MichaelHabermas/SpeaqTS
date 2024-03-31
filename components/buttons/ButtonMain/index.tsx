import { deviceSize } from '@/utils/responsive';
import { AppText } from '@/components/AppText';
import { ReactElement } from 'react';
import { Platform, Pressable, StyleSheet, View } from 'react-native';
import { baseShadow, centered, OS, removedTextShadow, StyleSheetTypes } from '@/styles/styles';
import { TranslationKey, useTranslations } from '@/utils/translations/useTranslations';
import { defaultTheme } from '@/styles/themes';
import { getResponsiveFontSize } from '@/styles/getTitleFontSize';

const { color, baseUnit } = defaultTheme;

export interface IButtonProps {
    onPress: () => void;
    textKey: TranslationKey;
    fontSizeMultiplier?: number;
    style?: StyleSheetTypes;
}

export const ButtonMain = (props: IButtonProps): ReactElement => {
    const { onPress, style, fontSizeMultiplier = 3, textKey = 'press' } = props;

    const { t } = useTranslations();

    return (
        <Pressable accessibilityLabel={t(textKey)} style={[s.main_button, style]} onPress={onPress}>
            <View style={s.button} accessibilityLabel={t(textKey)}>
                <AppText style={s.text} fontSize={getResponsiveFontSize(fontSizeMultiplier, 0.1)}>
                    {t(textKey)}
                </AppText>
            </View>
        </Pressable>
    );
};

const s = StyleSheet.create({
    button: {
        ...baseShadow(), // Android
        backgroundColor: color.yellow,
        borderRadius: baseUnit * (deviceSize.isTablet ? 2 : 2),
        minWidth: !deviceSize.isTablet ? '70%' : '50%',
    },
    main_button: {
        ...centered,
        borderRadius: baseUnit / 2,
        width: '100%',
    },
    text: {
        ...removedTextShadow,
        color: color.light_blue,
        paddingBottom: baseUnit,
        paddingHorizontal: baseUnit * 2,
        paddingTop: baseUnit * (Platform.OS === OS.iOS ? 0.75 : 0.25),
    },
});
