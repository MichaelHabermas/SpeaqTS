import { useAppContext } from '@/contexts/appContext/AppContextProvider';
import { Language } from '@/ts/enums/Language';
import { translationMap } from '@/utils/translations/translationMap';
import { getLocales } from 'expo-localization';
import { useEffect, useState } from 'react';
import { i18n } from './i18n';
import { TranslationCode } from './locales';
import { en } from './locales/en';

export type KeyType = string | number | bigint | boolean;

export type Leaves<T> = keyof {
    [Property in keyof T as T[Property] extends string
        ? Property
        : `${KeyType & Property}.${KeyType & Leaves<T[Property]>}` & string]: true;
};

export type Nodes<T, Cache extends string = ''> = T extends PropertyKey
    ? Cache
    : {
          [P in keyof T]: T[P] extends string
              ? Cache
              : P extends string
                ? Cache extends ''
                    ? Nodes<T[P], `${P}`>
                    : Cache | Nodes<T[P], `${Cache}.${P}`>
                : never;
      }[keyof T];

export type TranslationType = typeof en;
export type TranslationKey = Leaves<TranslationType>;
export type TFunction = (path: TranslationKey, variables?: Record<string, string | number>) => string;

interface IUseTranslations {
    t: TFunction;
}

export const useTranslations = (): IUseTranslations => {
    const { userProfile } = useAppContext();

    const loadedLocale = getLocales()[0].languageCode as TranslationCode;
    const defaultLocale: TranslationCode = Object.values(translationMap).includes(loadedLocale) ? loadedLocale : 'en';
    const [locale, setLocale] = useState<TranslationCode>(defaultLocale); // Default language

    i18n.defaultLocale = locale;
    i18n.locale = locale;
    i18n.enableFallback = true;

    const updateLanguage = (newLanguage: Language): void => {
        setLocale(translationMap[newLanguage]);
    };

    const translate: TFunction = (path: TranslationKey, variables?: Record<string, string | number>) => i18n.t(path, variables);

    useEffect(() => {
        updateLanguage(userProfile.userLanguage);
    }, [userProfile.userLanguage]);

    return { t: translate };
};
