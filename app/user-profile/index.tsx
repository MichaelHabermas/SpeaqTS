import { ScreenTitle } from '@/components/ScreenTitle';
import { useRouter } from 'expo-router';
import { ReactElement, useState } from 'react';
import { View } from 'react-native';
import s from './_styles';
import { assets } from '@/assets';
import { ButtonMain } from '@/components/ButtonMain';
import { GenderModal } from '@/components/GenderModal';
import { GenderOptions } from '@/components/GenderOptions';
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

const defaultTempUserProfile: Partial<IUserProfile> = {
    userGender: defaultUserProfile.userGender,
    languageToLearn: defaultUserProfile.languageToLearn,
};

const UserProfileScreen = (): ReactElement => {
    const { t } = useTranslations();
    const router = useRouter();
    const { updateUserProfile, resetLevelOptions } = useAppContext();

    const [isModalVisible, setIsModalVisible] = useState<boolean>(false);
    const [tempUserProfile, setTempUserProfile] = useState<Partial<IUserProfile>>(defaultTempUserProfile);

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
            <ScreenTitle title={t('user_profile')} />
            <GenderModal isModalVisible={isModalVisible} setIsModalVisible={setIsModalVisible} />
            <View style={s.options_container}>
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
