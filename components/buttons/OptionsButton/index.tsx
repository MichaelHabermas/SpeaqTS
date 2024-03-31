import { useAppContext } from '@/contexts/appContext/AppContextProvider';
import { fontLangAdjust, getTabletResize } from '@/utils/responsive';
import { AppText } from '@/components/AppText';
import { ReactElement } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { TranslationKey, useTranslations } from '@/utils/translations/useTranslations';
import { baseShadow, centered, removedTextShadow, StyleSheetTypes } from '@/styles/styles';
import { defaultTheme } from '@/styles/themes';

const { color } = defaultTheme;

interface IOptionsButton {
    isSelected?: boolean;
    onPress: () => void;
    textKey: TranslationKey;
    style?: StyleSheetTypes;
    fontSize?: number;
}

export const OptionsButton = (props: IOptionsButton): ReactElement => {
    const { isSelected = false, onPress, style, fontSize, textKey = 'test' } = props;
    const { t } = useTranslations();

    const { userProfile } = useAppContext();

    const baseFontSize = fontSize ?? getTabletResize(50, 30);
    const adjustedFontSize = fontLangAdjust(baseFontSize, userProfile.userLanguage);

    return (
        <Pressable
            accessibilityLabel={t(textKey)}
            onPress={onPress}
            style={[s.options_button_container, isSelected ? s.options_button_selected : {}, style]}
        >
            <AppText style={s.options_button_text} fontSize={adjustedFontSize}>
                {t(textKey)}
            </AppText>
        </Pressable>
    );
};

const verticalPadding = 5;

const s = StyleSheet.create({
    options_button_container: {
        ...centered,
        backgroundColor: color.white,
        borderRadius: 100,
    },
    options_button_selected: {
        ...baseShadow(),
        backgroundColor: color.gold,
    },
    options_button_text: {
        ...removedTextShadow,
        color: color.light_blue,
        paddingBottom: verticalPadding,
        paddingHorizontal: getTabletResize(40, 20),
        paddingTop: verticalPadding,
    },
});
