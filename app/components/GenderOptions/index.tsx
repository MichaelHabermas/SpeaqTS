import { Image, ImageStyle, Modal, Pressable, StyleProp, TouchableOpacity, View } from 'react-native';

import s from './styles';
import { Gender } from '../../ts/enums/Gender';
import { GenderButtons } from '../GenderButtons';
import Text, { FontEnum } from '../../components/Text';
import { useAppContext } from 'app/contexts/appContext/AppContextProvider';
import { assets } from '../../assets';

interface IGenderOptions {
    isUserFemale: boolean;
    handleSelectGender: (gender: Gender) => void;
    modalVisible: boolean;
    setModalVisible: (modalVisible: boolean) => void;
}

export const GenderOptions = (props: IGenderOptions): JSX.Element => {
    const { isUserFemale, handleSelectGender, setModalVisible, modalVisible } = props;

    const { t } = useAppContext();

    return (
        <View style={s.option_container}>
            <View>
                <Text style={s.option_text} fontFam={FontEnum.bowlby}>{t('gender')}</Text>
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
            
            <GenderButtons isUserFemale={isUserFemale} handleSelectGender={handleSelectGender} />
        </View>
    );
};
