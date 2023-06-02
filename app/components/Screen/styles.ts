import Constants from 'expo-constants';
import { StyleSheet } from 'react-native';

import { flexCentered } from '../../styles/config/styles';

export default StyleSheet.create({
    background: {
        ...flexCentered,
        width: '100%',
    },
    screen: {
        flex: 1,
        paddingTop: Constants.statusBarHeight + 10,
        width: '100%',
    },
    view: {
        flex: 1,
    },
});
