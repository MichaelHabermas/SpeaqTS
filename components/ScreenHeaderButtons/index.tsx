import { INavButtonProps } from '@/components/Screen';
import { ReactElement } from 'react';
import { StyleSheet, View } from 'react-native';
import { NavButton } from '../NavButton';
import { maxNavBtnSize } from '@/components/NavButton/styles';
import { usableScreenWidth } from '@/styles/styles';

interface IScreenHeader {
    navButtonProps: INavButtonProps;
}

export const ScreenHeaderButtons = ({ navButtonProps }: IScreenHeader): ReactElement => {
    const { navLeftIcon, navRightIcon, navLeft, navRight } = navButtonProps;

    return (
        <View style={s.screen_header_container}>
            {navLeftIcon && <NavButton icon={navLeftIcon} onPress={navLeft} positionAndSize={[s.button_pos, s.left_btn_pos]} />}
            {navRightIcon && <NavButton icon={navRightIcon} onPress={navRight} positionAndSize={[s.button_pos, s.right_btn_pos]} />}
        </View>
    );
};

const s = StyleSheet.create({
    button_pos: {
        height: maxNavBtnSize,
        position: 'absolute',
        width: maxNavBtnSize,
    },
    left_btn_pos: {
        left: 0,
    },
    right_btn_pos: {
        right: 0,
    },
    screen_header_container: {
        position: 'relative',
        top: 0,
        width: usableScreenWidth,
        zIndex: 10,
    },
});
