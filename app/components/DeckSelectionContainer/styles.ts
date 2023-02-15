import { StyleSheet } from 'react-native';

import { fullSize, platformBottom } from '../../styles/config/styles';

export default StyleSheet.create({
    deck_selection_container: {
        alignSelf: 'center',
        bottom: 0,
        height: '70%',
        marginBottom: platformBottom,
        position: 'absolute',
        width: '80%',
    },
    deck_selection_sub_container: {
        ...fullSize,
    },
});
