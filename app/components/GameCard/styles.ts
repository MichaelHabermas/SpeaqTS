import { StyleSheet } from 'react-native';

import { fullSize } from '../../styles/styles';
// TODO: Remove margin when "gap" used on parent FlatList

export default StyleSheet.create({
    game_card: {
        backfaceVisibility: 'hidden',
    },
    game_card_container: {
        // backgroundColor: 'transparent', // needed for shadow Android
        // elevation: 5, // shadow for Android
        marginVertical: 2, // gap
        // overflow: 'visible', // needed for shadow Android
        // shadowColor: '#000', // shadow for iOS
        // shadowOffset: { // shadow for iOS
        //     width: 4,
        //     height: 4,
        // },
        // shadowOpacity: 0.2, // shadow for iOS
        // shadowRadius: 3, // shadow for iOS
    },
    game_card_front: {
        ...fullSize,
        position: 'absolute',
    },
    hidden_card: {
        opacity: 0,
    },
});
