import { StyleSheet } from 'react-native';

import { platformBottom } from '../../styles/styles';

export default StyleSheet.create({
    column_wrapper: {
        columnGap: 20,
        marginBottom: 20,
    },
    level_selection_container: {
        alignSelf: 'center',
        bottom: 0,
        height: '70%',
        marginBottom: platformBottom, // This sets the bottom of the container properly according to the OS.
        position: 'absolute',
    },
});
