import { StyleSheet } from 'react-native';

import { platformBottom } from '../../styles/styles';

export default StyleSheet.create({
    column_wrapper: {
        justifyContent: 'space-between',
        paddingBottom: 6,
    },
    level_selection_container: {
        alignSelf: 'center',
        bottom: 0,
        height: '70%',
        marginBottom: platformBottom, // TODO: remove all margins
        position: 'absolute',
        width: '80%',
    },
});
