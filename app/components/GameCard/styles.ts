import { StyleSheet } from 'react-native';

import { fullSize } from '../../styles/styles';

export default StyleSheet.create({
    game_card: {
        ...fullSize,
        backfaceVisibility: 'hidden',
        position: 'absolute',
    },
    game_card_container: {
        backgroundColor: 'transparent', // needed for shadow Android
        elevation: 15, // shadow for Android
        overflow: 'visible', // needed for shadow Android
        shadowColor: '#000', // shadow for iOS
        shadowOffset: {
            // shadow for iOS
            width: 4,
            height: 4,
        },
        shadowOpacity: 0.2, // shadow for iOS
        shadowRadius: 3, // shadow for iOS
    },
    hidden_card: {
        opacity: 0,
    },
});
