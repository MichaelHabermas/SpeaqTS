import { StyleSheet } from 'react-native';

import { baseShadow, fullSize } from '../../styles/styles';

export default StyleSheet.create({
    game_card: {
        ...fullSize,
        backfaceVisibility: 'hidden',
        position: 'absolute',
    },
    game_card_container: {
        ...baseShadow(),
    },
    hidden_card: {
        opacity: 0,
    },
});
