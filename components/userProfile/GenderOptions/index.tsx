import { GenderButtons } from '@/components/userProfile/GenderButtons';
import { getResponsiveWidth, getTabletResize, getTabletResizeUnit, menuOptionsLabelFontSize } from '@/utils/responsive';
import { ReactElement } from 'react';
import { Image, StyleSheet, TouchableOpacity, View } from 'react-native';
import { assets } from '@/assets';
import { AppText, FontEnum } from '@/components/AppText';
import { Gender } from '@/ts/enums/Gender';
import { useTranslations } from '@/utils/translations/useTranslations';
import { defaultTheme } from '@/styles/themes';
import { imageStyleProps } from '@/ts/types/imageStyleProps';

const { color, baseUnit } = defaultTheme;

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
        <View style={s.c}>
            <View style={s.text_c}>
                <AppText style={s.option_text} fontFam={FontEnum.bowlby} fontSize={menuOptionsLabelFontSize}>
                    {t('gender')}
                </AppText>
                <TouchableOpacity
                    accessibilityLabel={'Help'}
                    onPress={(): void => setIsModalVisible(!isModalVisible)}
                    style={s.gender_info_button}
                >
                    <Image style={s.gender_help} source={assets.buttons.helpIconLight} />
                </TouchableOpacity>
            </View>

            <GenderButtons isUserFemale={isUserFemale} handleSelectGender={handleSelectGender} />
        </View>
    );
};

export const genderHelp: imageStyleProps = {
    height: '100%',
    width: '100%',
    resizeMode: 'contain',
};

const infoButtonSize = getResponsiveWidth(getTabletResize(6, 8));

const s = StyleSheet.create({
    c: {
        alignItems: 'center',
        width: '100%',
    },
    gender_help: genderHelp,
    gender_info_button: {
        backgroundColor: color.gold,
        borderRadius: 100,
        height: infoButtonSize,
        position: 'absolute',
        right: -getTabletResizeUnit(3, 2),
        top: -baseUnit,
        width: infoButtonSize,
    },
    option_text: {
        color: color.white,
    },
    text_c: {
        alignItems: 'center',
    },
});
