import { debounce } from 'lodash';
import { useState } from 'react';
import { Image, ImageStyle, Modal, Pressable, StyleProp, TouchableOpacity, View } from 'react-native';

import s from './styles';
import { assets } from '../../assets';
import { ButtonMain } from '../../components/ButtonMain';
import { OptionsButton } from '../../components/OptionsButton';
import { Screen } from '../../components/Screen';
import { ScreenHeader } from '../../components/ScreenHeader';
import Text, { FontEnum } from '../../components/Text';
import { VerticalSelector } from '../../components/VerticalSelector';
import { useAppContext } from '../../contexts/appContext/AppContextProvider';
import { defaultUserProfile } from '../../contexts/appContext/defaultAppData';
import { Gender } from '../../ts/enums/Gender';
import { Language } from '../../ts/enums/Language';
import { ScreenName } from '../../ts/enums/ScreenName';
import { IUserProfile } from '../../ts/interfaces/IUserProfile';
import { getKeyByValue } from '../../ts/types/PickFromEnum';
import { CHOOSE_OPTION, scrollOptions2 } from '../../utils/constants';
import { LanguageNamesMap } from '../../utils/LanguageNamesMap';
import { IScreenNavigationProps } from '../screenTypes';

export const UserProfileScreen = ({ navigation }: IScreenNavigationProps): JSX.Element => {
    const { userProfile, updateUserProfile, resetLevelOptions, t } = useAppContext();

    const [modalVisible, setModalVisible] = useState<boolean>(false);
    const [tempUserProfile, setTempUserProfile] = useState<IUserProfile>(defaultUserProfile);

    const isUserFemale: boolean = tempUserProfile.gender === Gender.Female;
    const scrollOptions: string[] = scrollOptions2.map((lang: Language | string) => LanguageNamesMap[lang]);

    const handleSelectGender = (gender: Gender): void => {
        if (gender !== tempUserProfile?.gender) {
            setTempUserProfile({
                ...tempUserProfile,
                gender,
            });
        }
    };

    const handleSaveProfile = (): void => {
        if (!tempUserProfile?.languageToLearn) {
            return;
        }

        const updatedUserProfile: IUserProfile = {
            ...tempUserProfile,
            languageToLearn: tempUserProfile.languageToLearn,
        };
        updateUserProfile(updatedUserProfile);
        resetLevelOptions(tempUserProfile.languageToLearn);
        navigation.navigate(ScreenName.LevelSelect);
    };

    const resetToStartScreen = (): void => {
        navigation.navigate(ScreenName.Start);
    };

    const handleUpdate = debounce((item: string): void => {
        const langKey: Language | typeof CHOOSE_OPTION | undefined = getKeyByValue(LanguageNamesMap, item);
        const newLangToLearn: Language | null = !langKey || langKey === CHOOSE_OPTION ? null : langKey;

        setTempUserProfile({ ...userProfile, languageToLearn: newLangToLearn });
    }, 200);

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
                title={t('user_profile')}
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
                            textKey={'Female'}
                        />
                        <OptionsButton
                            isSelected={!isUserFemale}
                            onPress={(): void => handleSelectGender(Gender.Male)}
                            textKey={'Male'}
                        />
                    </View>
                </View>

                <VerticalSelector label={'Learning'} scrollOptions={scrollOptions} update={handleUpdate} />

                <View style={s.save_container}>
                    {tempUserProfile?.languageToLearn && <ButtonMain onPress={handleSaveProfile} textKey={'save'} />}
                </View>
            </View>
        </Screen>
    );
};
