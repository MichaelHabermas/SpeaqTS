import { StyleSheet } from 'react-native';

import { border } from '../../styles/styles';

export default StyleSheet.create({
    modal: {
        ...border,
        alignItems: 'center',
        backgroundColor: 'blue',
        flex: 1,
        // flexDirection: 'column',
        justifyContent: 'space-around',
    },
});
