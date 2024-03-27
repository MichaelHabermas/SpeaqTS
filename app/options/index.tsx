import { ScreenTitle } from '@/components/ScreenTitle';
import { deviceSize, getLineHeight, getResponsiveWidth } from '@/utils/responsive';
import { useRouter } from 'expo-router';
import { ReactElement } from 'react';
import { assets } from '@/assets';
import { OptionsButton } from '@/components/OptionsButton';
import { Screen } from '@/components/Screen';
import { AppText } from 'components/AppText';
import { ScreenName } from '@/ts/enums/ScreenName';
import { useTranslations } from '@/utils/translations/useTranslations';
import { StyleSheet, View } from 'react-native';
import { border, centered, transparentTextShadow } from '@/styles/styles';
import { defaultTheme } from '@/styles/themes';

const { color } = defaultTheme;

const OptionsScreen = (): ReactElement => {
    const { t } = useTranslations();
    const router = useRouter();

    const navButtonProps = {
        navLeft: (): void => router.back(),
        navLeftIcon: assets.buttons.backIconDark,
    };

    return (
        <Screen darkScreen navButtonProps={navButtonProps}>
            <View style={s.c}>
                <ScreenTitle title={t('options.options')} />
                <View style={s.c_contents}>
                    <View style={s.c_text}>
                        <AppText style={s.options_screen_message}>{t('options.exit_to_home')}</AppText>
                        <AppText style={s.options_screen_sub_message}>{t('options.all_progress_lost')}</AppText>
                    </View>
                    <OptionsButton
                        onPress={(): void => router.replace(ScreenName.Start)}
                        style={s.options_button}
                        textKey={'options.exit'}
                    />
                </View>
            </View>
        </Screen>
    );
};

export default OptionsScreen;

const mainFontSize = deviceSize.isTablet ? 70 : 50;
const subFontSize = deviceSize.isTablet ? 30 : 19;

const s = StyleSheet.create({
    c: {
        ...border(),
        alignItems: 'center',
        flex: 1,
    },
    c_contents: {
        ...border(color.dodger_blue, 2),
        alignItems: 'center',
        flex: 1,
        justifyContent: 'space-evenly',
    },
    c_text: {
        gap: getResponsiveWidth(5),
    },
    options_button: {
        ...border(color.gold, 2),
        // ...centered,
        ...transparentTextShadow,
        color: color.light_blue,
        fontSize: mainFontSize,
        // padding: 20,
    },
    options_screen_message: {
        ...border(color.gold, 2),
        color: color.white,
        fontSize: mainFontSize,
        lineHeight: getLineHeight(mainFontSize),
        padding: 50,
        textAlign: 'center',
    },
    options_screen_sub_message: {
        color: color.gold,
        fontSize: subFontSize,
        textAlign: 'center',
    },
});
