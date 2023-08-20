import { Pressable, View } from 'react-native';

import s from './styles';
import { useAppContext } from '../../contexts/appContext/AppContextProvider';
import { StyleSheetTypes } from '../../styles/styles';
import Text, { FontEnum } from '../Text';

interface IOptionsButton {
    isSelected?: boolean;
    onPress: () => void;
    textKey: string;
    style?: StyleSheetTypes;
}

export const OptionsButton = (props: IOptionsButton): JSX.Element => {
    const { isSelected = false, onPress, style, textKey = 'test' } = props;

    const { t } = useAppContext();

    return (
        <Pressable onPress={onPress}>
            <View style={[s.options_button_container, style]}>
                <Text fontFam={FontEnum.alfa} style={s.options_button_text}>
                    {t(textKey)}
                </Text>
                {isSelected && (
                    <View style={[s.options_button_container, s.options_button_selected_container, style]}>
                        <Text fontFam={FontEnum.alfa} style={s.options_button_text}>
                            {t(textKey)}
                        </Text>
                    </View>
                )}
            </View>
        </Pressable>
    );
};
