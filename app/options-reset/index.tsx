import { assets } from '@/assets';
import { OptionsButton } from '@/components/OptionsButton';
import { Screen } from '@/components/Screen';
import { ScreenTitle } from '@/components/ScreenTitle';
import { AppText } from 'components/AppText';
import { VerticalSelector } from '@/components/VerticalSelector';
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
import { centered, transparentTextShadow } from '@/styles/styles';
import { defaultTheme } from '@/styles/themes';

const { color, font, baseUnit } = defaultTheme;

const OptionsResetScreen = (): ReactElement => {
    const { t } = useTranslations();
    const router = useRouter();

    const { resetProfile, userProfile, updateUserProfile } = useAppContext();

    const scrollOptions: string[] = appLanguageOptions.map((lang: Language | string) => appLanguageNamesMap[lang]);
    const initialItem: string | undefined = scrollOptions.find(
        (scrollOption) => scrollOption === appLanguageNamesMap[userProfile.userLanguage],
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

    return (
        <Screen darkScreen navButtonProps={navButtonProps}>
            <ScreenTitle title={t('options.options')} fontSize={baseUnit * 3} />

            <View style={s.screen_container}>
                <VerticalSelector
                    labelKey={'user_language'}
                    scrollOptions={scrollOptions}
                    update={handleUpdate}
                    initialItem={initialItem}
                />
                <View style={[s.center, s.messages]}>
                    <AppText style={s.message} fontSize={font.S}>
                        {t('options.reset_profile')}
                    </AppText>
                    <AppText style={s.sub_message} fontSize={null}>
                        {t('options.reset_profile_warning')}
                    </AppText>
                </View>
                <View style={s.center}>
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
        ...transparentTextShadow,
        color: color.light_blue,
    },
    center: {
        alignItems: 'center',
    },
    message: {
        color: color.white,
        overflow: 'visible',
        textAlign: 'center',
        textAlignVertical: 'center',
    },
    messages: {
        gap: 10,
    },
    screen_container: {
        flex: 1,
        justifyContent: 'space-evenly',
    },
    sub_message: {
        color: color.gold,
        textAlign: 'center',
        textAlignVertical: 'center',
        width: '90%',
    },
});
