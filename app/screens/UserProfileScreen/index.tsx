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
import { Gender } from '../../ts/enums/Gender';
import { Language } from '../../ts/enums/Language';
import { ScreenName } from '../../ts/enums/ScreenName';
import { IUserProfile } from '../../ts/interfaces/IUserProfile';
import { IScreenNavigationProps } from '../screenTypes';

// TODO: will need to get this from the data?
// one for each vertScroll-er, and a choose null option for L2L
// TODO: I don't love how the 2 lang scroll fields are working now....improve in the future
const scrollOptions1: Language[] | string[] = [
    Language.English,
    Language.Spanish,
    Language.French,
    Language.Italian,
    Language.German,
    Language.Russian,
];

const scrollOptions2: Language[] | string[] = ['Choose', ...scrollOptions1];

export const UserProfileScreen = ({ navigation }: IScreenNavigationProps): JSX.Element => {
    const { setUserProfile, defaultUserProfile } = useAppContext();

    const [modalVisible, setModalVisible] = useState<boolean>(false);
    const [newUserProfile, setNewUserProfile] = useState<IUserProfile>(defaultUserProfile);

    const isUserFemale: boolean = newUserProfile.gender === Gender.Female;

    useEffect(() => {
        if (newUserProfile.languageToLearn) {
            setNewUserProfile(defaultUserProfile);
        }
    }, []);

    const handleSelectGender = (gender: Gender): void => {
        if (gender !== newUserProfile?.gender) {
            setNewUserProfile({
                ...newUserProfile,
                gender,
            });
        }
    };

    const handleSaveProfile = (): void => {
        setUserProfile(newUserProfile);
        setNewUserProfile(defaultUserProfile);
        navigation.navigate(ScreenName.LevelSelect);
    };

    const resetToStartScreen = (): void => {
        setUserProfile(defaultUserProfile);
        setNewUserProfile(defaultUserProfile);
        navigation.navigate(ScreenName.Start);
    };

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
                            scrollOptions={scrollOptions1}
                            style={s.language_selector}
                            setNewProfile={setNewUserProfile}
                            profile={newUserProfile}
                            value={'userLanguage'} // TODO: change to enum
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
                            scrollOptions={scrollOptions2}
                            style={s.language_selector}
                            setNewProfile={setNewUserProfile}
                            profile={newUserProfile}
                            value={'languageToLearn'}
                        />
                    </View>
                </View>

                <View style={s.save_container}>
                    {newUserProfile?.languageToLearn && <ButtonMain onPress={handleSaveProfile} text={'Save'} />}
                </View>
            </View>
        </Screen>
    );
};
