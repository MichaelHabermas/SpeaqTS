import { StyleSheet } from 'react-native';

// import { border } from '../../styles/config/styles';
// TODO: Use "gap"  here when changing to rn>=0.70"

export default StyleSheet.create({
    columnWrapper: {
        justifyContent: 'space-between',
    },
    contentContainerStyle: {
    },
    game_cards_container: {
        alignSelf: 'center',
        justifyContent: 'space-between',
        padding: 5, // gap
        width: '76%', // gap
    },
});
