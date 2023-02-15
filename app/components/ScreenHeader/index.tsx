import React from 'react';
import { ImageSourcePropType, View } from 'react-native';

import s from './styles';
import NavButton from '../NavButton';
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

const ScreenHeader = (props: IScreenHeader): JSX.Element => {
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

    return (
        <View style={s.screen_header_container}>
            {showTitle && (
                <Text style={[s.header_text, { marginTop: titleOffset }]} fontFam={FontEnum.bowlby}>
                    {title}
                </Text>
            )}
            {showLeftButton && (
                <NavButton icon={navLeftIcon} onPress={navLeft} positionAndSize={[s.button_pos, s.left_button]} />
            )}
            {showRightButton && (
                <NavButton icon={navRightIcon} onPress={navRight} positionAndSize={[s.button_pos, s.right_button]} />
            )}
        </View>
    );
};

export default ScreenHeader;
