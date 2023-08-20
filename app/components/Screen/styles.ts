import { StyleSheet } from 'react-native';

import { flexCentered } from '../../styles/styles';

export default StyleSheet.create({
    background: {
        ...flexCentered,
        width: '100%',
    },
    screen: {
        flex: 1,
        paddingTop: 20,
        width: '100%',
    },
    view: {
        flex: 1,
    },
});
