import { throttle } from 'lodash';
import { ReactElement, useState } from 'react';
import { View } from 'react-native';

import s from './styles';
import { assets } from '../../assets';
import { ButtonMain } from '../../components/ButtonMain';
import { GenderModal } from '../../components/GenderModal';
import { GenderOptions } from '../../components/GenderOptions';
import { Screen } from '../../components/Screen';
import { ScreenHeader } from '../../components/ScreenHeader';
import { VerticalSelector } from '../../components/VerticalSelector';
import { useAppContext } from '../../contexts/appContext/AppContextProvider';
import { defaultUserProfile } from '../../contexts/appContext/defaultAppData';
import { IScreenNavigationProps } from '../../navigation/navigationTypes';
import { Gender } from '../../ts/enums/Gender';
import { Language } from '../../ts/enums/Language';
import { ScreenName } from '../../ts/enums/ScreenName';
import { IUserProfile } from '../../ts/interfaces/IUserProfile';
import { getKeyByValue } from '../../ts/types/utils';
import { CHOOSE_OPTION_TRANSLATION_KEY, LanguageLearningOptionsType, LanguageLearningScrollOptions } from '../../utils/constants';
import { LanguageLearningNamesMap } from '../../utils/LanguageNamesMaps';
import { useTranslations } from '../../utils/translations/useTranslations';

export const UserProfileScreen = ({ navigation }: IScreenNavigationProps): ReactElement => {
    const { t } = useTranslations();

    const { updateUserProfile, resetLevelOptions } = useAppContext();

    const [isModalVisible, setIsModalVisible] = useState<boolean>(false);
    const [tempUserProfile, setTempUserProfile] = useState<IUserProfile>(defaultUserProfile);

    const isUserFemale: boolean = tempUserProfile.userGender === Gender.Female;
    const scrollOptions: Array<Language | string> = LanguageLearningScrollOptions.map((lang: LanguageLearningOptionsType | string) =>
        lang !== CHOOSE_OPTION_TRANSLATION_KEY ? LanguageLearningNamesMap[lang] : t('choose'),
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
        navigation.navigate(ScreenName.LevelSelect);
    };

    const resetToStartScreen = (): void => {
        navigation.navigate(ScreenName.Start);
    };

    const handleLanguageToLearnUpdate = throttle((item: LanguageLearningOptionsType | string): void => {
        const langKey: LanguageLearningOptionsType | typeof CHOOSE_OPTION_TRANSLATION_KEY | undefined = getKeyByValue(
            LanguageLearningNamesMap,
            item,
        );
        const newLangToLearn: LanguageLearningOptionsType | null = !langKey || langKey === CHOOSE_OPTION_TRANSLATION_KEY ? null : langKey;

        setTempUserProfile((prev) => ({ ...prev, languageToLearn: newLangToLearn }));
    }, 200);

    return (
        <Screen darkScreen>
            <GenderModal isModalVisible={isModalVisible} setIsModalVisible={setIsModalVisible} />
            <ScreenHeader
                showLeftButton
                navLeft={resetToStartScreen}
                navLeftIcon={assets.buttons.backIconDark}
                showTitle
                title={t('user_profile')}
                titleOffset={20}
            />

            <View style={s.options_container}>
                <GenderOptions
                    isUserFemale={isUserFemale}
                    handleSelectGender={handleSelectGender}
                    isModalVisible={isModalVisible}
                    setIsModalVisible={setIsModalVisible}
                />
                <VerticalSelector labelKey={'learning'} scrollOptions={scrollOptions} update={handleLanguageToLearnUpdate} />
                <View style={s.save_container}>
                    {tempUserProfile?.languageToLearn && <ButtonMain onPress={handleSaveProfile} textKey={'save'} />}
                </View>
            </View>
        </Screen>
    );
};
