import { StyleSheet } from 'react-native';

import { centered, transparentTextShadow } from '../../styles/config/styles';
import { defaultTheme } from '../../styles/config/themes';

const { color, font } = defaultTheme;

export default StyleSheet.create({
    indicator: {
        alignSelf: 'center',
        position: 'absolute',
    },
    option: {
        ...centered,
        backgroundColor: 'transparent',
        marginHorizontal: 5,
        width: 190,
    },
    vertScrollSelectorContainer: {
        backgroundColor: color.white,
        borderRadius: 50,
        height: 60,
        justifyContent: 'center',
        width: 100,
    },
    vertScrollSelectorOptionText: {
        color: color.light_blue,
        fontSize: font.L,
        ...transparentTextShadow,
    },
});
