import { WINDOW_WIDTH } from '@/utils/constants';
import { ReactElement } from 'react';
import { StyleSheet, View } from 'react-native';
import AppText, { FontEnum } from '../Text';
import { maxNavBtnSize } from '@/components/NavButton/styles';
import { border, usableScreenWidth } from '@/styles/styles';
import { defaultTheme } from '@/styles/themes';

const { color } = defaultTheme;
const doubleNavBtnWidth = maxNavBtnSize * 2;
const labelContainerWidth = usableScreenWidth - doubleNavBtnWidth - 30;
const fontSize = WINDOW_WIDTH > 600 ? 70 : 45;

interface IScreenTitle {
    title: string;
}

export const ScreenTitle = (props: IScreenTitle): ReactElement => {
    const { title } = props;

    const titleWords = title.split(' ');

    const titleTexts = titleWords.map((word, index) => (
        <AppText key={index} style={s.header_text} fontFam={FontEnum.bowlby}>
            {word}
        </AppText>
    ));

    return <View style={s.screen_title_container}>{title && <View style={s.title_container}>{titleTexts}</View>}</View>;
};

const s = StyleSheet.create({
    header_text: {
        ...border(),
        color: color.gold,
        fontSize,
        // marginVertical: -30, // TODO: check me
    },
    screen_title_container: {
        ...border(color.yellow),
        alignSelf: 'center',
        flexDirection: 'row',
        justifyContent: 'center',
        width: '100%',
    },
    title_container: {
        ...border(color.black, 3),
        alignContent: 'center',
        alignItems: 'center',
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 15,
        justifyContent: 'center',
        width: labelContainerWidth,
    },
});
