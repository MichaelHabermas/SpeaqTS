import { getResponsiveWidth, getTabletResize, getTabletResizeUnit } from '@/utils/responsive';
import { ReactElement } from 'react';
import { Modal, Pressable, StyleSheet, View } from 'react-native';
import { AppText } from '@/components/AppText';
import { useTranslations } from '@/utils/translations/useTranslations';
import { baseShadow, flexCentered } from '@/styles/styles';
import { defaultTheme } from '@/styles/themes';

const { color, baseUnit, font } = defaultTheme;

interface IGenderModal {
    isModalVisible: boolean;
    setIsModalVisible: (val: boolean) => void;
}

export const GenderModal = (props: IGenderModal): ReactElement => {
    const { isModalVisible, setIsModalVisible } = props;

    const { t } = useTranslations();

    return (
        <Modal
            animationType={'slide'}
            transparent={true}
            visible={isModalVisible}
            onRequestClose={(): void => setIsModalVisible(!isModalVisible)}
        >
            <View style={s.c}>
                <View style={s.modal_view}>
                    <View style={s.modal_text}>
                        <AppText fontSize={getTabletResize(font.L, font.M)}>{t('gender_modal_text')}</AppText>
                    </View>
                    <Pressable accessibilityLabel={t('close')} style={s.button} onPress={(): void => setIsModalVisible(!isModalVisible)}>
                        <AppText style={s.text_style} fontSize={getTabletResize(font.L, font.M)}>
                            {t('close')}
                        </AppText>
                    </Pressable>
                </View>
            </View>
        </Modal>
    );
};

const s = StyleSheet.create({
    button: {
        backgroundColor: color.dodger_blue,
        borderRadius: 100,
        paddingBottom: baseUnit,
        paddingHorizontal: baseUnit * 2,
        paddingTop: getTabletResizeUnit(0.5, 1),
    },
    c: {
        ...flexCentered,
        alignSelf: 'center',
        width: getResponsiveWidth(90),
    },
    modal_text: {
        width: '90%',
    },
    modal_view: {
        ...baseShadow(),
        alignItems: 'center',
        backgroundColor: color.gorse,
        borderRadius: baseUnit * 2,
        gap: getResponsiveWidth(getTabletResize(5, 10)),
        paddingVertical: baseUnit * 3,
        width: getResponsiveWidth(getTabletResize(80, 90)),
    },
    text_style: {
        color: color.white,
        textAlign: 'center',
    },
});
