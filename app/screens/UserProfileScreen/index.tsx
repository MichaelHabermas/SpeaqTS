import React, { useEffect, useState } from 'react';
import { Image, ImageStyle, Modal, Pressable, StyleProp, TouchableOpacity, View } from 'react-native';

import s from './styles';
import { assets } from '../../assets';
import { ButtonMain } from '../../components/ButtonMain';
import { OptionsButton } from '../../components/OptionsButton';
import { Screen } from '../../components/Screen';
import { ScreenHeader } from '../../components/ScreenHeader';
import Text, { FontEnum } from '../../components/Text';
import { VertScrollSelector } from '../../components/VertScrollSelector';
import { useAppContext } from '../../contexts/appContext/AppContextProvider';
import { defaultUserProfile } from '../../contexts/appContext/defaultAppData';
import { Gender } from '../../ts/enums/Gender';
import { Language } from '../../ts/enums/Language';
import { ScreenName } from '../../ts/enums/ScreenName';
import { IUserProfile } from '../../ts/interfaces/IUserProfile';
import { getKeyByValue } from '../../ts/types/PickFromEnum';
import { CHOOSE_OPTION } from '../../utils/constants';
import { IScreenNavigationProps } from '../screenTypes';

const scrollOptions1: Language[] | string[] = [
    Language.English,
    Language.Spanish,
    Language.French,
    Language.Italian,
    Language.German,
    Language.Russian,
];

const scrollOptions2: Language[] | string[] = [CHOOSE_OPTION, ...scrollOptions1];

const LanguageNamesMap: Record<Language | string, string> = {
    [CHOOSE_OPTION]: CHOOSE_OPTION,
    [Language.English]: 'English',
    [Language.Spanish]: 'Español',
    [Language.French]: 'Français',
    [Language.Italian]: 'Italiano',
    [Language.German]: 'Deutsch',
    [Language.Russian]: 'Русский',
};

const userLanguage: keyof Pick<IUserProfile, 'userLanguage'> = 'userLanguage';
const languageToLearn: keyof Pick<IUserProfile, 'languageToLearn'> = 'languageToLearn';

export const UserProfileScreen = ({ navigation }: IScreenNavigationProps): JSX.Element => {
    const { updateUserProfile } = useAppContext();

    const [modalVisible, setModalVisible] = useState<boolean>(false);
    const [tempUserProfile, setTempUserProfile] = useState<IUserProfile>(defaultUserProfile);

    const isUserFemale: boolean = tempUserProfile.gender === Gender.Female;

    const handleSelectGender = (gender: Gender): void => {
        if (gender !== tempUserProfile?.gender) {
            setTempUserProfile({
                ...tempUserProfile,
                gender,
            });
        }
    };

    const resetTempUserProfile = (): void => setTempUserProfile(defaultUserProfile);

    const handleSaveProfile = (): void => {
        const tempUserLang = getKeyByValue(LanguageNamesMap, tempUserProfile.userLanguage) as Language;
        const tempLearnLang = getKeyByValue(LanguageNamesMap, tempUserProfile?.languageToLearn) as Language;

        const updatedUserProfile: IUserProfile = {
            ...tempUserProfile,
            userLanguage: tempUserLang ?? Language.English,
            languageToLearn: tempLearnLang ?? Language.English,
        };
        updateUserProfile(updatedUserProfile);
        resetTempUserProfile();
        navigation.navigate(ScreenName.LevelSelect);
    };

    const resetToStartScreen = (): void => {
        updateUserProfile(defaultUserProfile);
        resetTempUserProfile();
        navigation.navigate(ScreenName.Start);
    };

    useEffect(() => {
        if (tempUserProfile.languageToLearn) {
            setTempUserProfile(defaultUserProfile);
        }
    }, []);

    return (
        <Screen darkScreen>
            <Modal
                animationType='slide'
                transparent={true}
                visible={modalVisible}
                onRequestClose={(): void => setModalVisible(!modalVisible)}
            >
                <View style={s.centered_view}>
                    <View style={s.modal_view}>
                        <Text style={s.modal_text} maxLines={10}>
                            {
                                'Some languages affect the words or conjugations they use, depending on the gender of the speaker and/or the responder.'
                            }
                        </Text>
                        <Pressable
                            style={[s.button, s.button_close]}
                            onPress={(): void => setModalVisible(!modalVisible)}
                        >
                            <Text style={s.text_style}>{'Close'}</Text>
                        </Pressable>
                    </View>
                </View>
            </Modal>
            <ScreenHeader
                showLeftButton
                navLeft={resetToStartScreen}
                navLeftIcon={assets.buttons.backIconDark}
                showTitle
                title={'User Profile'}
                titleOffset={20}
            />

            <View style={s.options_container}>
                <View style={s.option_container}>
                    <View>
                        <Text style={s.option_text} fontFam={FontEnum.bowlby}>
                            {'Gender'}
                        </Text>
                        <TouchableOpacity
                            onPress={(): void => setModalVisible(!modalVisible)}
                            style={s.gender_info_button}
                        >
                            <Image
                                style={s.gender_help as StyleProp<ImageStyle>}
                                source={assets.buttons.helpIconLight}
                            />
                        </TouchableOpacity>
                    </View>

                    <View style={s.gender_buttons}>
                        <OptionsButton
                            isSelected={isUserFemale}
                            onPress={(): void => handleSelectGender(Gender.Female)}
                            btnText={'Female'}
                        />
                        <OptionsButton
                            isSelected={!isUserFemale}
                            onPress={(): void => handleSelectGender(Gender.Male)}
                            btnText={'Male'}
                        />
                    </View>
                </View>

                <View style={s.option_container}>
                    <View>
                        <Text style={s.option_text} fontFam={FontEnum.bowlby}>
                            {'User Lang'}
                        </Text>
                    </View>
                    <View style={s.language_field}>
                        <VertScrollSelector
                            scrollOptions={scrollOptions1.map((lang) => LanguageNamesMap[lang])}
                            setNewProfile={setTempUserProfile}
                            profile={tempUserProfile}
                            property={userLanguage}
                        />
                    </View>
                </View>

                <View style={s.option_container}>
                    <View>
                        <Text style={s.option_text} fontFam={FontEnum.bowlby}>
                            {'Learning'}
                        </Text>
                    </View>
                    <View style={s.language_field}>
                        <VertScrollSelector
                            scrollOptions={scrollOptions2.map((lang) => LanguageNamesMap[lang])}
                            setNewProfile={setTempUserProfile}
                            profile={tempUserProfile}
                            property={languageToLearn}
                        />
                    </View>
                </View>

                <View style={s.save_container}>
                    {tempUserProfile?.languageToLearn && <ButtonMain onPress={handleSaveProfile} text={'Save'} />}
                </View>
            </View>
        </Screen>
    );
};
