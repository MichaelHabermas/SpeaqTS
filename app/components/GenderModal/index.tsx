import { Modal, Pressable, View } from 'react-native';

import s from './styles';
import Text from '../../components/Text';
import { useAppContext } from '../../contexts/appContext/AppContextProvider';

interface IGenderModal {
    isModalVisible: boolean;
    setIsModalVisible: (val: boolean) => void;
}

export const GenderModal = (props: IGenderModal): JSX.Element => {
    const { isModalVisible, setIsModalVisible } = props;

    const { t } = useAppContext();

    return (
        <Modal
            animationType={'slide'}
            transparent={true}
            visible={isModalVisible}
            onRequestClose={(): void => setIsModalVisible(!isModalVisible)}
        >
            <View style={s.centered_view}>
                <View style={s.modal_view}>
                    <Text style={s.modal_text} maxLines={10}>{t('gender_modal_text')}</Text>
                    <Pressable
                        style={[s.button, s.button_close]}
                        onPress={(): void => setIsModalVisible(!isModalVisible)}
                    >
                        <Text style={s.text_style}>{t('close')}</Text>
                    </Pressable>
                </View>
            </View>
        </Modal>
    );
};
