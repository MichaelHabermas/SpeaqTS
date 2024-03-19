import { ReactElement } from 'react';
import { Modal, Pressable, View } from 'react-native';
import s from './styles';
import { AppText } from 'components/AppText';
import { useTranslations } from '@/utils/translations/useTranslations';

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
                    <AppText style={s.modal_text} maxLines={10}>
                        {t('gender_modal_text')}
                    </AppText>
                    <Pressable style={[s.button, s.button_close]} onPress={(): void => setIsModalVisible(!isModalVisible)}>
                        <AppText style={s.text_style}>{t('close')}</AppText>
                    </Pressable>
                </View>
            </View>
        </Modal>
    );
};
