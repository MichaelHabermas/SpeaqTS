import { StyleSheet } from 'react-native';

import { ITEM_WIDTH } from './constants';
import { centered } from '../../styles/styles';
import { defaultTheme } from '../../styles/themes';

const { color, font } = defaultTheme;

export default StyleSheet.create({
    container: {
        backgroundColor: color.white,
        borderRadius: 50,
        height: 60,
        justifyContent: 'center',
        width: '100%',
    },
    contentContainer: {
        alignItems: 'center',
    },
    indicator: {
        alignSelf: 'center',
        position: 'absolute',
    },
    option: {
        ...centered,
        width: ITEM_WIDTH,
    },
    optionText: {
        alignContent: 'center',
        color: color.light_blue,
        fontSize: font.XL,
        marginTop: -14,
        textAlign: 'center',
        textShadowColor: color.white,
    },
});
