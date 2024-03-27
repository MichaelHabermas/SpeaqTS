import { ReactElement } from 'react';
import { Modal, Pressable, StyleSheet, View } from 'react-native';
import { AppText } from 'components/AppText';
import { useTranslations } from '@/utils/translations/useTranslations';
import { baseShadow, flexCentered } from '@/styles/styles';
import { defaultTheme } from '@/styles/themes';

const { color, baseUnit } = defaultTheme;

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
            <View style={s.centered_view}>
                <View style={s.modal_view}>
                    <AppText fontSize={baseUnit * 2.5}>{t('gender_modal_text')}</AppText>
                    <Pressable style={[s.button, s.button_close]} onPress={(): void => setIsModalVisible(!isModalVisible)}>
                        <AppText style={s.text_style} fontSize={baseUnit * 2}>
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
        borderRadius: baseUnit * 2,
    },
    button_close: {
        backgroundColor: color.dodger_blue,
    },
    centered_view: {
        ...flexCentered,
    },
    modal_view: {
        ...baseShadow(),
        alignItems: 'center',
        backgroundColor: color.gorse,
        borderRadius: baseUnit * 2,
    },
    text_style: {
        color: color.white,
        textAlign: 'center',
    },
});
