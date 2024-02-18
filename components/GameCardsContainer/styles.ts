import { StyleSheet } from 'react-native';

const cardGap = 10;

export default StyleSheet.create({
    columnWrapper: {
        gap: cardGap,
    },
    container: {
        width: '90%',
    },
    contentContainerStyle: {
        alignItems: 'center',
        gap: cardGap,
        height: '80%',
        justifyContent: 'center',
    },
});
