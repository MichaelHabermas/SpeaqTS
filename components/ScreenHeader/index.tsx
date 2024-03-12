import { WINDOW_WIDTH } from '@/utils/constants';
import { ReactElement } from 'react';
import { ImageSourcePropType, StyleSheet, View } from 'react-native';
import AppText, { FontEnum } from '../Text';
import { NavButton } from '../NavButton';
import { maxNavBtnSize } from '@/components/NavButton/styles';
import { border, usableScreenWidth } from '@/styles/styles';
import { defaultTheme } from '@/styles/themes';

interface IScreenHeader {
    navLeftIcon?: ImageSourcePropType;
    navRightIcon?: ImageSourcePropType;
    navLeft?: () => void;
    navRight?: () => void;
    title?: string;
}

export const ScreenHeader = (props: IScreenHeader): ReactElement => {
    const { navLeftIcon, navRightIcon, navLeft, navRight, title } = props;

    const titleWords = title?.split(' ');
    const titleTexts = titleWords?.map((word, index) => (
        <AppText key={index} style={s.header_text} fontFam={FontEnum.bowlby}>
            {word}
        </AppText>
    ));

    return (
        <View style={s.screen_header_container}>
            <View style={s.nav_btn_container}>
                {navLeftIcon && <NavButton icon={navLeftIcon} onPress={navLeft} positionAndSize={s.button_pos} />}
            </View>
            {title && <View style={s.title_container}>{titleTexts}</View>}
            <View style={s.nav_btn_container}>
                {navRightIcon && <NavButton icon={navRightIcon} onPress={navRight} positionAndSize={s.button_pos} />}
            </View>
        </View>
    );
};

const { color } = defaultTheme;
const doubleNavBtnWidth = maxNavBtnSize * 2;
const labelContainerWidth = usableScreenWidth - doubleNavBtnWidth - 30;
const fontSize = WINDOW_WIDTH > 600 ? 70 : 45;

const s = StyleSheet.create({
    button_pos: {},
    header_text: {
        color: color.gold,
        fontSize,
        marginVertical: -30,
    },
    nav_btn_container: {
        height: '100%',
        width: maxNavBtnSize,
    },
    screen_header_container: {
        alignSelf: 'center',
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '100%',
    },
    title_container: {
        ...border(),
        alignContent: 'center',
        alignItems: 'center',
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 15,
        justifyContent: 'center',
        width: labelContainerWidth,
    },
});
