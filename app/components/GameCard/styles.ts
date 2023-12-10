import { osName } from 'expo-device';
import { StyleSheet } from 'react-native';

import { baseShadow, fullSize, OS } from '../../styles/styles';

export default StyleSheet.create({
    game_card: {
        ...fullSize,
        backfaceVisibility: 'hidden',
        position: 'absolute',
    },
    game_card_container: {
        ...(osName === OS.Android ? baseShadow() : null),
    },
    hidden_card: {
        opacity: 0,
    },
    pressable_container: {
        ...(osName === OS.iOS ? baseShadow() : null),
    },
});
