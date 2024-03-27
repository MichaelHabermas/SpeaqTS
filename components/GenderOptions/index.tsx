import { GenderButtons } from '@/components/GenderButtons';
import { ReactElement } from 'react';
import { Image, TouchableOpacity, View } from 'react-native';
import s from './styles';
import { assets } from '@/assets';
import { AppText, FontEnum } from 'components/AppText';
import { Gender } from '@/ts/enums/Gender';
import { useTranslations } from '@/utils/translations/useTranslations';
import { defaultTheme } from '@/styles/themes';

const { font } = defaultTheme;

interface IGenderOptions {
    isUserFemale: boolean;
    handleSelectGender: (gender: Gender) => void;
    isModalVisible: boolean;
    setIsModalVisible: (modalVisible: boolean) => void;
}

export const GenderOptions = (props: IGenderOptions): ReactElement => {
    const { isUserFemale, handleSelectGender, setIsModalVisible, isModalVisible } = props;
    const { t } = useTranslations();

    return (
        <View style={s.option_container}>
            <View>
                <AppText style={s.option_text} fontFam={FontEnum.bowlby} fontSize={font.L}>
                    {t('gender')}
                </AppText>
                <TouchableOpacity onPress={(): void => setIsModalVisible(!isModalVisible)} style={s.gender_info_button}>
                    <Image style={s.gender_help} source={assets.buttons.helpIconLight} />
                </TouchableOpacity>
            </View>

            <GenderButtons isUserFemale={isUserFemale} handleSelectGender={handleSelectGender} />
        </View>
    );
};
