import { LinearGradient } from 'expo-linear-gradient';
import { Pressable } from 'react-native';

import s from './styles';
import { StyleSheetTypes } from '../../styles/styles';
import { useTheme } from '../../styles/themes';
import Text, { FontEnum } from '../Text';
import { useAppContext } from '../../contexts/appContext/AppContextProvider';

export interface IButtonProps {
    onPress: () => void;
    textKey: string;
    style?: StyleSheetTypes;
}

export const ButtonMain = (props: IButtonProps): JSX.Element => {
    const th = useTheme();
    const { onPress, style, textKey = 'press' } = props;

    const { t } = useAppContext();

    return (
        <Pressable style={[s.main_button, style]} onPress={onPress} testID={'ButtonMain'}>
            <LinearGradient colors={[...th.gradients.main_button_gradient]} style={s.button}>
                <Text style={s.text} fontFam={FontEnum.alfa}>{t(textKey)}</Text>
            </LinearGradient>
        </Pressable>
    );
};
