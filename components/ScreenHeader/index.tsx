import { ReactElement } from 'react';
import { ImageSourcePropType, View } from 'react-native';
import AppText, { FontEnum } from '../Text';
import s from './styles';
import { NavButton } from '../NavButton';

interface IScreenHeader {
    navLeftIcon?: ImageSourcePropType;
    navRightIcon?: ImageSourcePropType;
    navLeft?: () => void;
    navRight?: () => void;
    showLeftButton?: boolean;
    showRightButton?: boolean;
    showTitle?: boolean;
    title?: string;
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
    } = props;

    return (
        <View style={s.screen_header_container}>
            <View style={s.nav_btn_container}>
                {showLeftButton && <NavButton icon={navLeftIcon} onPress={navLeft} positionAndSize={s.button_pos} />}
            </View>
            {showTitle && (
                <AppText style={s.header_text} fontFam={FontEnum.bowlby}>
                    {title}
                </AppText>
            )}
            <View style={s.nav_btn_container}>
                {showRightButton && <NavButton icon={navRightIcon} onPress={navRight} positionAndSize={s.button_pos} />}
            </View>
        </View>
    );
};
