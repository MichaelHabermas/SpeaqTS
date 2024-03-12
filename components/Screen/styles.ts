import { StyleSheet } from 'react-native';

import { flexCentered, usableScreenWidth } from '@/styles/styles';

export default StyleSheet.create({
    background: {
        ...flexCentered,
        width: '100%',
    },
    view: {
        flex: 1,
        width: usableScreenWidth,
    },
});
