import { ReactElement } from 'react';
import { ImageSourcePropType, View } from 'react-native';
import AppText from '../Text';

import s from './styles';
import { NavButton } from '../NavButton';
import Text, { FontEnum } from '../Text';

interface IScreenHeader {
    navLeftIcon?: ImageSourcePropType;
    navRightIcon?: ImageSourcePropType;
    navLeft?: () => void;
    navRight?: () => void;
    showLeftButton?: boolean;
    showRightButton?: boolean;
    showTitle?: boolean;
    title?: string;
    titleOffset?: number;
}

export const ScreenHeader = (props: IScreenHeader): ReactElement => {
    const {
        navLeftIcon,
        navRightIcon,
        navLeft,
        navRight,
        showLeftButton = false,
        showRightButton = false,
        showTitle = false,
        title,
        titleOffset,
    } = props;

    // TODO: remove all margins
    return (
        <View style={s.screen_header_container}>
            {showTitle && (
                <AppText style={[s.header_text, { marginTop: titleOffset }]} fontFam={FontEnum.bowlby}>
                    {title}
                </AppText>
            )}
            {showLeftButton && <NavButton icon={navLeftIcon} onPress={navLeft} positionAndSize={[s.button_pos, s.left_button]} />}
            {showRightButton && <NavButton icon={navRightIcon} onPress={navRight} positionAndSize={[s.button_pos, s.right_button]} />}
        </View>
    );
};
