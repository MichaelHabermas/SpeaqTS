import { StyleSheet } from 'react-native';

import { ITEM_WIDTH } from './constants';
import { centered } from '../../styles/styles';
import { defaultTheme } from '../../styles/themes';

const { color } = defaultTheme;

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
        fontSize: 35,
        textAlign: 'center',
        textShadowColor: color.black,
        textShadowOffset: {
            height: 0,
            width: 0,
        },
        textShadowRadius: 1,
    },
});
