import * as Localization from 'expo-localization';
import { useEffect, useState } from 'react';

import { i18n } from './i18n';
import { TranslationCodes } from './locales';
import { translationMap } from './translationMap';
import { useAppContext } from '../../contexts/appContext/AppContextProvider';
import { Language } from '../../ts/enums/Language';

interface IUseTranslations {
    t: (key: string) => string;
}

// TODO: make a TranslationKey type
export const useTranslations = (): IUseTranslations => {
    const { userProfile } = useAppContext();

    const loadedLocale = Localization.locale as TranslationCodes;
    const defaultLocale: TranslationCodes = Object.values(translationMap).includes(loadedLocale) ? loadedLocale : 'en';
    const [locale, setLocale] = useState<TranslationCodes>(defaultLocale); // Default language

    i18n.defaultLocale = locale;
    i18n.locale = locale;
    i18n.enableFallback = true;

    const updateLanguage = (newLanguage: Language): void => {
        setLocale(translationMap[newLanguage]);
    };

    const translate = (key: string): string => i18n.t(key);

    useEffect(() => {
        updateLanguage(userProfile.userLanguage);
    }, [userProfile.userLanguage]);

    return { t: translate };
};
