import { StyleSheet } from 'react-native';

import { fullSize } from '../../styles/config/styles';
import { useTheme } from '../../styles/config/themes';

const { color } = useTheme();

export default StyleSheet.create({
    game_card: {
        ...fullSize,
        position: 'absolute',
        resizeMode: 'contain',
    },
    game_card_container: {
        height: '25%',
        paddingHorizontal: 1,
        shadowColor: color.black,
        shadowOffset: {
            width: 2,
            height: 2,
        },
        shadowOpacity: 0.2,
        shadowRadius: 3,
        width: '33%',
    },
    game_card_front: {
        position: 'absolute',
        backfaceVisibility: 'hidden',
    },
    hidden_card: {
        opacity: 0,
        backfaceVisibility: 'hidden',
    },
});
