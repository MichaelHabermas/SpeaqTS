import React, {useContext, useEffect, useState} from 'react';
import {Image, Modal, Pressable, StyleSheet, TouchableOpacity, View} from 'react-native';
import ButtonMain from '../components/ButtonMain';
import defaultStyles from '../config/styles';
import Screen from '../components/Screen';
import ScreenHeader from '../components/ScreenHeader';
import OptionsButton from '../components/OptionsButton';
import Text from '../components/Text';
import VertScrollSelector from '../components/VertScrollSelector';
import {IScreenNavigationProps} from './screenTypes';
import {Gender, IAppContext, IUserProfile, Language, ScreenName} from '../contexts/appContext/IAppContext';
import AppContext from '../contexts/appContext/appContext';
import {assets} from '../assets';

// TODO: will need to get this from the data
// one for each vertScroller, and a choose null option for L2L
const scrollOptions1: Language[] | string[] = [
    Language.English,
    Language.Spanish,
    Language.French,
    Language.Italian,
    Language.German,
    Language.Russian,
];

const scrollOptions2: Language[] | string[] = [
    'Choose',
    ...scrollOptions1,
]

const UserProfileScreen = ({navigation}: IScreenNavigationProps): JSX.Element => {

    const {setUserProfile, defaultUserProfile} = useContext<IAppContext>(AppContext);
    const [modalVisible, setModalVisible] = useState<boolean>(false);
    const [newUserProfile, setNewUserProfile] = useState<IUserProfile>(defaultUserProfile);
    const isUserFemale: boolean = newUserProfile.gender === Gender.Female;

    useEffect(() => {
        if (newUserProfile.languageToLearn) {
            setNewUserProfile(defaultUserProfile);
        }
    }, [])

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
        setUserProfile(defaultUserProfile)
        setNewUserProfile(defaultUserProfile);
        navigation.navigate(ScreenName.Start);
    }

    return (
        <Screen darkScreen style={styles.screen}>
            <Modal
                animationType='slide'
                transparent={true}
                visible={modalVisible}
                onRequestClose={() => {
                    setModalVisible(!modalVisible);
                }}
            >
                <View style={styles.centeredView}>
                    <View style={styles.modalView}>
                        <Text style={styles.modalText}>
                            Some languages affect the words or conjugations they use depending
                            on the gender of the speaker and/or the responder.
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
                navLeft={resetToStartScreen}
                navLeftIcon={assets.buttons.backIconDark}
                showRightButton={false}
                title='User Profile'
                titleOffset={20}
            />

            <View style={styles.optionsContainer}>
                <View style={styles.optionContainer}>
                    <View style={styles.optionLabel}>
                        <Text style={styles.optionText} fontFam='bowlby'>
                            Gender
                        </Text>
                        <TouchableOpacity
                            // TODO: insert modal for gender info
                            onPress={() => setModalVisible(!modalVisible)}
                            style={styles.genderInfoButton}
                        >
                            <Image
                                style={styles.genderHelp}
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
                        <Text style={styles.optionText} fontFam='bowlby'>
                            User Lang
                        </Text>
                    </View>
                    <View style={styles.languageField}>
                        <VertScrollSelector
                            scrollOptions={scrollOptions1}
                            style={styles.languageSelector}
                            setNewProfile={setNewUserProfile}
                            profile={newUserProfile}
                            value={'userLanguage'}
                        />
                    </View>
                </View>

                <View style={styles.optionContainer}>
                    <View style={styles.optionLabel}>
                        <Text style={styles.optionText} fontFam='bowlby'>
                            Learning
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
                    {newUserProfile?.languageToLearn &&
                        <ButtonMain
                            onPress={handleSaveProfile}
                            style={styles.saveButton}
                            title='Save'
                        />
                    }
                </View>
            </View>
        </Screen>
    );
}

const styles = StyleSheet.create({
    screen: {},
    genderButtons: {
        flexDirection: 'row',
        justifyContent: 'space-evenly',
        width: '100%',
    },
    genderHelp: {
        height: '100%',
        resizeMode: 'contain',
        width: '100%',
    },
    genderInfoButton: {
        backgroundColor: defaultStyles.colors.gold,
        borderRadius: 13,
        height: 26,
        position: 'absolute',
        right: -20,
        top: 0,
        width: 26,
    },
    languageField: {
        width: '80%',
    },
    languageSelector: {
        width: '100%',
    },
    optionsContainer: {
        position: 'absolute',
        bottom: 10,
        height: '75%',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    saveContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        height: '27%',
    },
    optionContainer: {
        alignItems: 'center',
    },
    optionLabel: {},
    optionText: {
        color: defaultStyles.colors.white,
        fontSize: 35,
    },
    saveButton: {
        width: '100%',
    },
    centeredView: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 22,
    },
    modalView: {
        margin: 20,
        backgroundColor: '#FFEB5C',
        borderRadius: 20,
        padding: 15,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
    },
    button: {
        borderRadius: 20,
        padding: 10,
        elevation: 2,
    },
    buttonOpen: {
        backgroundColor: '#F194FF',
    },
    buttonClose: {
        backgroundColor: '#2196F3',
    },
    textStyle: {
        color: 'white',
        fontWeight: 'bold',
        textAlign: 'center',
        fontSize: 20,
        paddingHorizontal: 10,
    },
    modalText: {
        marginBottom: 15,
        // textAlign: 'center',
        fontSize: 30,
    },
});

export default UserProfileScreen;
