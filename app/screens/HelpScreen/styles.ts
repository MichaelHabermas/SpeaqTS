import { StyleSheet } from 'react-native';

import { platformBottom } from '../../styles/config/styles';

export default StyleSheet.create({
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
});
