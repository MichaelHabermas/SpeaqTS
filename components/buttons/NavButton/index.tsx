import { ReactElement } from 'react';
import { Image, ImageSourcePropType, Pressable, View } from 'react-native';

import s from './styles';
import { StyleSheetTypes } from '@/styles/styles';

interface INavButton {
    icon: ImageSourcePropType | undefined;
    onPress: (() => void) | undefined;
    positionAndSize: StyleSheetTypes | StyleSheetTypes[];
}

export const NavButton = (props: INavButton): ReactElement => {
    const { icon, onPress, positionAndSize } = props;

    return (
        <Pressable accessibilityLabel={'Nav'} onPress={onPress} style={[s.nav_button_over_container, positionAndSize]}>
            <View style={s.nav_button_container} accessibilityLabel={'Nav'}>
                {icon && <Image source={icon} style={s.icon} />}
            </View>
        </Pressable>
    );
};
