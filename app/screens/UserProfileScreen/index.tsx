import React, { useEffect, useState } from 'react';
import { Image, ImageStyle, Modal, Pressable, StyleProp, TouchableOpacity, View } from 'react-native';

import { assets } from '../../assets';
import ButtonMain from '../../components/ButtonMain';
import OptionsButton from '../../components/OptionsButton';
import Screen from '../../components/Screen';
import ScreenHeader from '../../components/ScreenHeader';
import Text, { FontEnum } from '../../components/Text';
import VertScrollSelector from '../../components/VertScrollSelector';
import { useAppContext } from '../../contexts/appContext/AppContextProvider';
import { Gender, IUserProfile, Language, ScreenName } from '../../contexts/appContext/IAppContext';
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

const UserProfileScreen = ({ navigation }: IScreenNavigationProps): JSX.Element => {
    const { setUserProfile, defaultUserProfile, styles } = useAppContext();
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
                gender: gender,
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
                onRequestClose={() => setModalVisible(!modalVisible)}
            >
                <View style={styles.centeredView}>
                    <View style={styles.modalView}>
                        <Text style={styles.modalText}>
                            {
                                'Some languages affect the words or conjugations they use depending on the gender of the speaker and/or the responder.'
                            }
                        </Text>
                        <Pressable
                            style={[styles.button, styles.buttonClose]}
                            onPress={() => setModalVisible(!modalVisible)}
                        >
                            <Text style={styles.textStyle}>Close</Text>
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

            <View style={styles.optionsContainer}>
                <View style={styles.optionContainer}>
                    <View style={styles.optionLabel}>
                        <Text style={styles.optionText} fontFam={FontEnum.bowlby}>
                            {'Gender'}
                        </Text>
                        <TouchableOpacity
                            onPress={() => setModalVisible(!modalVisible)}
                            style={styles.genderInfoButton}
                        >
                            <Image
                                style={styles.genderHelp as StyleProp<ImageStyle>}
                                source={assets.buttons.helpIconLight}
                            />
                        </TouchableOpacity>
                    </View>

                    <View style={styles.genderButtons}>
                        <OptionsButton
                            isSelected={isUserFemale}
                            onPress={() => handleSelectGender(Gender.Female)}
                            btnText={'Female'}
                        />
                        <OptionsButton
                            isSelected={!isUserFemale}
                            onPress={() => handleSelectGender(Gender.Male)}
                            btnText={'Male'}
                        />
                    </View>
                </View>

                <View style={styles.optionContainer}>
                    <View style={styles.optionLabel}>
                        <Text style={styles.optionText} fontFam={FontEnum.bowlby}>
                            {'User Lang'}
                        </Text>
                    </View>
                    <View style={styles.languageField}>
                        <VertScrollSelector
                            scrollOptions={scrollOptions1}
                            style={styles.languageSelector}
                            setNewProfile={setNewUserProfile}
                            profile={newUserProfile}
                            value={'userLanguage'} // TODO: change to enum
                        />
                    </View>
                </View>

                <View style={styles.optionContainer}>
                    <View style={styles.optionLabel}>
                        <Text style={styles.optionText} fontFam={FontEnum.bowlby}>
                            {'Learning'}
                        </Text>
                    </View>
                    <View style={styles.languageField}>
                        <VertScrollSelector
                            scrollOptions={scrollOptions2}
                            style={styles.languageSelector}
                            setNewProfile={setNewUserProfile}
                            profile={newUserProfile}
                            value={'languageToLearn'}
                        />
                    </View>
                </View>

                <View style={styles.saveContainer}>
                    {newUserProfile?.languageToLearn && (
                        <ButtonMain onPress={handleSaveProfile} style={styles.saveButton} title={'Save'} />
                    )}
                </View>
            </View>
        </Screen>
    );
};

export default UserProfileScreen;
