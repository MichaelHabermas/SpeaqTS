import { StyleSheet } from 'react-native';

import { defaultTheme } from '../../styles/themes';
import { responsiveHeight } from '../../utils/constants';

const { color } = defaultTheme;

export default StyleSheet.create({
    modal: {
        borderColor: color.yellow,
        borderStyle: 'dashed',
        borderWidth: 1,
        bottom: -100,
        height: responsiveHeight(60),
        justifyContent: 'space-evenly',
    },
});
