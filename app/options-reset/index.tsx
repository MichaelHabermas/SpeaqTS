import { assets } from '@/assets';
import { OptionsButton } from '@/components/OptionsButton';
import { Screen } from '@/components/Screen';
import { ScreenHeader } from '@/components/ScreenHeader';
import AppText from '@/components/Text';
import { VerticalSelector } from '@/components/VerticalSelector';
import { useAppContext } from '@/contexts/appContext/AppContextProvider';
import { Language } from '@/ts/enums/Language';
import { ScreenName } from '@/ts/enums/ScreenName';
import { getKeyByValue } from '@/ts/types/utils';
import { appLanguageOptions, CHOOSE_OPTION_TRANSLATION_KEY } from '@/utils/constants';
import { AppLanguageNamesMap } from '@/utils/LanguageNamesMaps';
import { useTranslations } from '@/utils/translations/useTranslations';
import { useRouter } from 'expo-router';
import { throttle } from 'lodash';
import { ReactElement, useEffect } from 'react';
import s from './_styles';

const OptionsResetScreen = (): ReactElement => {
    const { t } = useTranslations();
    const router = useRouter();

    const { resetProfile, userProfile, updateUserProfile } = useAppContext();

    const scrollOptions: string[] = appLanguageOptions.map((lang: Language | string) => AppLanguageNamesMap[lang]);
    const initialItem: string | undefined = scrollOptions.find(
        (scrollOption) => scrollOption === AppLanguageNamesMap[userProfile.userLanguage],
    );

    const handleReset = (): void => {
        resetProfile();
        router.push(ScreenName.Start);
    };

    const handleUpdate = throttle((item: string): void => {
        const newUserLang: Language | typeof CHOOSE_OPTION_TRANSLATION_KEY | undefined = getKeyByValue(AppLanguageNamesMap, item);

        if (!newUserLang || newUserLang === CHOOSE_OPTION_TRANSLATION_KEY) {
            return;
        }
        updateUserProfile({ userLanguage: newUserLang });
    }, 200);

    useEffect(() => {
        console.log('OptionsResetScreen');
    }, []);

    return (
        <Screen darkScreen style={s.options_screen}>
            <ScreenHeader
                showLeftButton
                navLeft={(): void => router.push(ScreenName.Start)}
                navLeftIcon={assets.buttons.backIconDark}
                showTitle
                title={t('options.options')}
                titleOffset={80}
            />
            <VerticalSelector labelKey={'user_language'} scrollOptions={scrollOptions} update={handleUpdate}
                initialItem={initialItem} />
            <AppText style={s.message}>{t('options.reset_profile')}</AppText>
            <AppText style={s.sub_message}>{t('options.reset_profile_warning')}</AppText>
            <OptionsButton onPress={handleReset} style={s.button_text} textKey={'reset'} />
        </Screen>
    );
};

export default OptionsResetScreen;
