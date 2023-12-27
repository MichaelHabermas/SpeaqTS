import { StyleSheet } from 'react-native';

import { baseShadow, fullSize } from '../../styles/styles';

export default StyleSheet.create({
    game_card: {
        ...fullSize,
        backfaceVisibility: 'hidden',
        position: 'absolute',
    },
    hidden_card: {
        opacity: 0,
    },
    pressable_container: {
        // ...baseShadow(), // Why doesn't the Android shadow work here?
    },
});
