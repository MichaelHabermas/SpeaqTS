import { ScreenTitle } from '@/components/ScreenTitle';
import { getResponsiveHeight } from '@/utils/responsive';
import { useRouter } from 'expo-router';
import { ReactElement, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { assets } from '@/assets';
import { ButtonMain } from 'components/buttons/ButtonMain';
import { GenderModal } from 'components/userProfile/GenderModal';
import { GenderOptions } from 'components/userProfile/GenderOptions';
import { Screen } from '@/components/Screen';
import { HorizontalSelector } from 'components/HorizontalSelector';
import { useAppContext } from '@/contexts/appContext/AppContextProvider';
import { defaultUserProfile } from '@/contexts/appContext/defaultAppData';
import { Gender } from '@/ts/enums/Gender';
import { ScreenName } from '@/ts/enums/ScreenName';
import { IUserProfile } from '@/ts/interfaces/IUserProfile';
import { getKeyByValue } from '@/ts/types/utils';
import { CHOOSE_OPTION_TRANSLATION_KEY, LanguageLearningOptionsType, LanguageLearningScrollOptions } from '@/utils/constants';
import { languageLearningNamesMap } from '@/utils/LanguageNamesMaps';
import { useTranslations } from '@/utils/translations/useTranslations';
import { centered } from '@/styles/styles';
import { Language } from '@/ts/enums/Language';

const defaultTempUserProfile: Partial<IUserProfile> = {
    userGender: defaultUserProfile.userGender,
    languageToLearn: defaultUserProfile.languageToLearn,
};

const UserProfileScreen = (): ReactElement => {
    const { t } = useTranslations();
    const router = useRouter();
    const { updateUserProfile, resetLevelOptions, userProfile } = useAppContext();

    const [isModalVisible, setIsModalVisible] = useState<boolean>(false);
    const [tempUserProfile, setTempUserProfile] = useState<Partial<IUserProfile>>(defaultTempUserProfile);
    
    const fontSizeAdj = [Language.Italian, Language.French].includes(userProfile.userLanguage) ? -5 : 0;
    const isUserFemale: boolean = tempUserProfile.userGender === Gender.Female;
    const scrollOptions: Array<LanguageLearningOptionsType | string> = LanguageLearningScrollOptions.map(
        (lang: LanguageLearningOptionsType | string) =>
            lang !== CHOOSE_OPTION_TRANSLATION_KEY ? languageLearningNamesMap[lang] : t('choose'),
    );

    const handleSelectGender = (gender: Gender): void => {
        if (gender !== tempUserProfile?.userGender) {
            setTempUserProfile({ ...tempUserProfile, userGender: gender });
        }
    };

    const handleSaveProfile = (): void => {
        if (!tempUserProfile?.languageToLearn) {
            return; // TODO: also create an alert?
        }
        resetLevelOptions();
        updateUserProfile(tempUserProfile);
        router.replace(ScreenName.LevelSelect);
    };

    const resetToStartScreen = (): void => {
        router.replace(ScreenName.Start);
    };

    const handleLanguageToLearnUpdate = (item: LanguageLearningOptionsType | string): void => {
        const langKey: LanguageLearningOptionsType | typeof CHOOSE_OPTION_TRANSLATION_KEY | undefined = getKeyByValue(
            languageLearningNamesMap,
            item,
        );
        const newLangToLearn: LanguageLearningOptionsType | null = !langKey || langKey === CHOOSE_OPTION_TRANSLATION_KEY ? null : langKey;

        setTempUserProfile((prev) => ({ ...prev, languageToLearn: newLangToLearn }));
    };

    const navButtonProps = {
        navLeft: resetToStartScreen,
        navLeftIcon: assets.buttons.backIconDark,
    };

    return (
        <Screen darkScreen navButtonProps={navButtonProps}>
            <ScreenTitle title={t('user_profile')} fontSizeAdj={fontSizeAdj} />
            <View style={s.c}>
                <GenderModal isModalVisible={isModalVisible} setIsModalVisible={setIsModalVisible} />
                <GenderOptions
                    isUserFemale={isUserFemale}
                    handleSelectGender={handleSelectGender}
                    isModalVisible={isModalVisible}
                    setIsModalVisible={setIsModalVisible}
                />
                <HorizontalSelector labelKey={'learning'} scrollOptions={scrollOptions} update={handleLanguageToLearnUpdate} />
                <View style={s.save_container}>
                    {tempUserProfile?.languageToLearn && <ButtonMain onPress={handleSaveProfile} textKey={'save'} />}
                </View>
            </View>
        </Screen>
    );
};

export default UserProfileScreen;

const s = StyleSheet.create({
    c: {
        alignItems: 'center',
        flex: 1,
        justifyContent: 'space-evenly',
    },
    save_container: {
        ...centered,
        height: getResponsiveHeight(25),
    },
});
