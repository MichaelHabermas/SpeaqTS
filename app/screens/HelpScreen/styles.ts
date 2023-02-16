import { StyleSheet } from 'react-native';

import { fullSize, platformBottom } from '../../styles/config/styles';
import { useTheme } from '../../styles/config/themes';

const { color } = useTheme();

export default StyleSheet.create({
    help_screen_screen: {
        width: '100%',
    },
    help_screen_container: {
        alignSelf: 'center',
        bottom: 0,
        height: '90%',
        marginBottom: platformBottom,
        position: 'absolute',
        width: '90%',
    },
    help_screen_sub_container: {
        ...fullSize,
    },
    help_divider: {
        borderStyle: 'solid',
        borderColor: color.white,
        borderWidth: 0.2,
        alignSelf: 'center',
        height: 1,
        width: '50%',
    },
});
