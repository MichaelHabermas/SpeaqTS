import { LinearGradient } from 'expo-linear-gradient';
import { Image, ImageSourcePropType, TouchableOpacity } from 'react-native';

import s from './styles';
import { StyleSheetTypes } from '../../styles/styles';
import { useTheme } from '../../styles/themes';
import { imageStyleProps } from '../../ts/types/imageStyleProps';

interface INavButton {
    icon: ImageSourcePropType | undefined;
    onPress: (() => void) | undefined;
    positionAndSize: StyleSheetTypes | StyleSheetTypes[];
    shape?: StyleSheetTypes | StyleSheetTypes[];
}

export const NavButton = (props: INavButton): JSX.Element => {
    const { gradients } = useTheme();
    const { icon, onPress, positionAndSize, shape } = props;

    return (
        <TouchableOpacity onPress={onPress} style={[s.nav_button_over_container, positionAndSize]}>
            <LinearGradient colors={[...gradients.main_button_gradient]} style={[s.nav_button_container, shape]}>
                {icon && <Image source={icon} style={s.icon as imageStyleProps} />}
            </LinearGradient>
        </TouchableOpacity>
    );
};
