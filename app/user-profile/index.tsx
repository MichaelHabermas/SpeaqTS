import { ScreenTitle } from '@/src/components/ScreenTitle';
import { useNavigationContext } from '@/src/contexts/navigationContext/NavigationContextProvider';
import { getResponsiveHeight } from '@/src/utils/responsive';
import { ReactElement, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { assets } from '@/src/assets';
import { ButtonMain } from '@/src/components/buttons/ButtonMain';
import { GenderModal } from '@/src/components/userProfile/GenderModal';
import { GenderOptions } from '@/src/components/userProfile/GenderOptions';
import { Screen } from '@/src/components/Screen';
import { HorizontalSelector } from '@/src/components/HorizontalSelector';
import { useAppContext } from '@/src/contexts/appContext/AppContextProvider';
import { defaultUserProfile } from '@/src/contexts/appContext/defaultAppData';
import { Gender } from '@/src/ts/enums/Gender';
import { ScreenName } from '@/src/ts/enums/ScreenName';
import { IUserProfile } from '@/src/ts/interfaces/IUserProfile';
import { getKeyByValue } from '@/src/ts/types/utils';
import { CHOOSE_OPTION_TRANSLATION_KEY, LanguageLearningOptionsType, LanguageLearningScrollOptions } from '@/src/utils/constants';
import { languageLearningNamesMap } from '@/src/utils/LanguageNamesMaps';
import { useTranslations } from '@/src/utils/translations/useTranslations';
import { centered } from '@/src/styles/styles';
import { Language } from '@/src/ts/enums/Language';
import Logger from '@/src/utils/logger';
import { Loading } from '@/src/components/Loading';

const defaultTempUserProfile: Partial<IUserProfile> = {
  userGender: defaultUserProfile.userGender,
  languageToLearn: defaultUserProfile.languageToLearn,
};

const UserProfileScreen = (): ReactElement => {
  const { t } = useTranslations();
  const { updateUserProfile, resetLevelOptions, userProfile } = useAppContext();
  const { handleNavigate, currentScreen } = useNavigationContext();

  const [isModalVisible, setIsModalVisible] = useState<boolean>(false);
  const [tempUserProfile, setTempUserProfile] = useState<Partial<IUserProfile>>(defaultTempUserProfile);

  if (currentScreen !== ScreenName.UserProfile) {
    return <Loading />;
  }

  const fontSizeAdj = [Language.Italian, Language.French].includes(userProfile.userLanguage) ? -5 : 0;
  const isUserFemale: boolean = tempUserProfile.userGender === Gender.Female;
  const scrollOptions: Array<LanguageLearningOptionsType | string> = LanguageLearningScrollOptions.map((lang: LanguageLearningOptionsType) =>
    lang !== CHOOSE_OPTION_TRANSLATION_KEY ? languageLearningNamesMap[lang] : t('choose'),
  );

  const handleSelectGender = (gender: Gender): void => {
    if (gender !== tempUserProfile?.userGender) {
      setTempUserProfile({ ...tempUserProfile, userGender: gender });
    }
  };

  const handleSaveProfile = (): void => {
    if (!tempUserProfile?.languageToLearn) {
      Logger.error('User Profile improperly set up', { tempUserProfile });
      return;
    }

    updateUserProfile(tempUserProfile);
    resetLevelOptions();
    handleNavigate(ScreenName.LevelSelect);
  };

  const resetToStartScreen = (): void => {
    handleNavigate(ScreenName.Start);
  };

  const handleLanguageToLearnUpdate = (item: LanguageLearningOptionsType | string): void => {
    const langKey: LanguageLearningOptionsType | undefined = getKeyByValue(languageLearningNamesMap, item);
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
        <HorizontalSelector labelKey='learning' scrollOptions={scrollOptions} update={handleLanguageToLearnUpdate} />
        <View style={s.save_container}>{tempUserProfile?.languageToLearn && <ButtonMain onPress={handleSaveProfile} textKey='save' />}</View>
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
