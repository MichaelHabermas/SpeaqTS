import { assets } from '@/assets';
import { OptionsButton } from 'components/buttons/OptionsButton';
import { Screen } from '@/components/Screen';
import { ScreenTitle } from '@/components/ScreenTitle';
import { getResponsiveWidth, getTabletResize } from '@/utils/responsive';
import { AppText } from 'components/AppText';
import { HorizontalSelector } from 'components/HorizontalSelector';
import { useAppContext } from '@/contexts/appContext/AppContextProvider';
import { Language } from '@/ts/enums/Language';
import { ScreenName } from '@/ts/enums/ScreenName';
import { getKeyByValue } from '@/ts/types/utils';
import { appLanguageOptions, CHOOSE_OPTION_TRANSLATION_KEY } from '@/utils/constants';
import { appLanguageNamesMap } from '@/utils/LanguageNamesMaps';
import { useTranslations } from '@/utils/translations/useTranslations';
import { useRouter } from 'expo-router';
import { throttle } from 'lodash';
import { ReactElement } from 'react';
import { StyleSheet, View } from 'react-native';
import { centered, removedTextShadow } from '@/styles/styles';
import { defaultTheme } from '@/styles/themes';

const { color, font } = defaultTheme;

const OptionsResetScreen = (): ReactElement => {
    const { t } = useTranslations();
    const router = useRouter();

    const { resetProfile, userProfile, updateUserProfile } = useAppContext();
    const { userLanguage } = userProfile;

    const fontSizeAdj = userLanguage === Language.English ? -2 : 0
    const scrollOptions: string[] = appLanguageOptions.map((lang: Language | string) => appLanguageNamesMap[lang]);
    const initialItem: string | undefined = scrollOptions.find(
        (scrollOption) => scrollOption === appLanguageNamesMap[userLanguage],
    );

    const handleReset = (): void => {
        resetProfile();
        router.replace(ScreenName.Start);
    };

    const handleUpdate = throttle((item: string): void => {
        const newUserLang: Language | typeof CHOOSE_OPTION_TRANSLATION_KEY | undefined = getKeyByValue(appLanguageNamesMap, item);

        if (!newUserLang || newUserLang === CHOOSE_OPTION_TRANSLATION_KEY) {
            return;
        }
        updateUserProfile({ userLanguage: newUserLang });
    }, 200);

    const navButtonProps = {
        navLeft: (): void => router.replace(ScreenName.Start),
        navLeftIcon: assets.buttons.backIconDark,
    };

    // TODO: Add a confirmation modal for the reset button
    return (
        <Screen darkScreen navButtonProps={navButtonProps}>
            <ScreenTitle title={t('options.options')} fontSizeAdj={fontSizeAdj} />

            <View style={s.screen_container}>
                <HorizontalSelector
                    labelKey={'user_language'}
                    scrollOptions={scrollOptions}
                    update={handleUpdate}
                    initialItem={initialItem}
                />
                <View style={s.reset}>
                    <AppText style={s.message} fontSize={getTabletResize(font.XL, font.M)}>
                        {t('options.reset_profile')}
                    </AppText>

                    <AppText style={s.sub_message} fontSize={null}>
                        {t('options.reset_profile_warning')}
                    </AppText>

                    <OptionsButton onPress={handleReset} style={s.button_text} textKey={'reset'} />
                </View>
            </View>
        </Screen>
    );
};

export default OptionsResetScreen;

const s = StyleSheet.create({
    button_text: {
        ...centered,
        ...removedTextShadow,
        color: color.light_blue,
    },
    message: {
        color: color.white,
    },
    reset: {
        alignItems: 'center',
        gap: getResponsiveWidth(5),
    },
    screen_container: {
        height: '80%',
        justifyContent: 'space-evenly',
    },
    sub_message: {
        color: color.gold,
        width: '90%',
    },
});
