import { throttle } from 'lodash';

import s from './styles';
import { assets } from '../../assets';
import { OptionsButton } from '../../components/OptionsButton';
import { Screen } from '../../components/Screen';
import { ScreenHeader } from '../../components/ScreenHeader';
import Text, { FontEnum } from '../../components/Text';
import { VerticalSelector } from '../../components/VerticalSelector';
import { useAppContext } from '../../contexts/appContext/AppContextProvider';
import { Language } from '../../ts/enums/Language';
import { ScreenName } from '../../ts/enums/ScreenName';
import { getKeyByValue } from '../../ts/types/PickFromEnum';
import { CHOOSE_OPTION } from '../../utils/constants';
import { LanguageNamesMap } from '../../utils/LanguageNamesMap';
import { useTranslations } from '../../utils/translations/useTranslations';
import { IScreenNavigationProps } from '../screenTypes';

export const OptionsResetScreen = ({ navigation }: IScreenNavigationProps): JSX.Element => {
    const { t } = useTranslations();

    const { resetProfile, userProfile, updateUserProfile } = useAppContext();

    // const scrollOptions: string[] = scrollOptions1.map((lang: Language | string) => LanguageNamesMap[lang]);
    const scrollOptions: string[] = [LanguageNamesMap[Language.English]];
    const initialItem: string | undefined = scrollOptions.find((scrollOption) => scrollOption === LanguageNamesMap[userProfile.userLanguage]);

    const handleReset = (): void => {
        resetProfile();
        navigation.navigate(ScreenName.Start);
    };

    const handleUpdate = throttle((item: string): void => {
        const newUserLang: Language | typeof CHOOSE_OPTION | undefined = getKeyByValue(LanguageNamesMap, item);

        if (!newUserLang || newUserLang === CHOOSE_OPTION) {
            return;
        }
        updateUserProfile({ userLanguage: newUserLang });
    }, 200);

    return (
        <Screen darkScreen style={s.options_screen}>
            <ScreenHeader
                showLeftButton
                navLeft={(): boolean => navigation.navigate(ScreenName.Start)}
                navLeftIcon={assets.buttons.backIconDark}
                showTitle
                title={t('options.options')}
                titleOffset={80}
            />
            <VerticalSelector
                labelKey={'user_language'}
                scrollOptions={scrollOptions}
                update={handleUpdate}
                initialItem={initialItem}
            />
            <Text style={s.message}>{t('options.reset_profile')}</Text>
            <Text fontFam={FontEnum.alfa} style={s.sub_message}>{t('options.reset_profile_warning')}</Text>
            <OptionsButton onPress={handleReset} style={s.button_text} textKey={'reset'} />
        </Screen>
    );
};
