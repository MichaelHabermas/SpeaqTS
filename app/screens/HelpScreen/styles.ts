import { StyleSheet } from 'react-native';

import { platformBottom } from '../../styles/styles';

export default StyleSheet.create({
    columnWrapper: {
        paddingHorizontal: 20,
    },
    help_screen_container: {
        alignSelf: 'center',
        bottom: 0,
        height: '90%',
        marginBottom: platformBottom,
        position: 'absolute',
        width: '100%',
    },
    help_screen_screen: {
        width: '100%',
    },
});
