import { StyleSheet } from 'react-native';

import { platformBottom } from '../../styles/styles';

export default StyleSheet.create({
    column_wrapper: {},
    level_selection_container: {
        alignItems: 'center',
        bottom: 0,
        height: '70%',
        marginBottom: platformBottom, // This sets the bottom of the container properly according to the OS.
        position: 'absolute',
        width: '100%',
    },
});
