import { StyleSheet } from 'react-native';

import { fullSize, platformBottom } from '../../styles/config/styles';
import { useTheme } from '../../styles/config/themes';

const { color } = useTheme();

export default StyleSheet.create({
    help_divider: {
        alignSelf: 'center',
        borderColor: color.white,
        borderStyle: 'solid',
        borderWidth: 0.2,
        height: 1,
        width: '50%',
    },
    help_screen_container: {
        alignSelf: 'center',
        bottom: 0,
        height: '90%',
        marginBottom: platformBottom,
        position: 'absolute',
        width: '90%',
    },
    help_screen_screen: {
        width: '100%',
    },
    help_screen_sub_container: {
        ...fullSize,
    },
});
