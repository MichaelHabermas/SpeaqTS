import { Image, TouchableOpacity, View } from 'react-native';

import s from './styles';
import { assets } from '../../assets';
import Text, { FontEnum } from '../../components/Text';
import { Gender } from '../../ts/enums/Gender';
import { imageStyleProps } from '../../ts/types/imageStyleProps';
import { useTranslations } from '../../utils/translations/useTranslations';
import { GenderButtons } from '../GenderButtons';

interface IGenderOptions {
    isUserFemale: boolean;
    handleSelectGender: (gender: Gender) => void;
    isModalVisible: boolean;
    setIsModalVisible: (modalVisible: boolean) => void;
}

export const GenderOptions = (props: IGenderOptions): JSX.Element => {
    const { isUserFemale, handleSelectGender, setIsModalVisible, isModalVisible } = props;

    const { t } = useTranslations();

    return (
        <View style={s.option_container}>
            <View>
                <Text style={s.option_text} fontFam={FontEnum.bowlby}>
                    {t('gender')}
                </Text>
                <TouchableOpacity onPress={(): void => setIsModalVisible(!isModalVisible)} style={s.gender_info_button}>
                    <Image style={s.gender_help as imageStyleProps} source={assets.buttons.helpIconLight} />
                </TouchableOpacity>
            </View>

            <GenderButtons isUserFemale={isUserFemale} handleSelectGender={handleSelectGender} />
        </View>
    );
};
