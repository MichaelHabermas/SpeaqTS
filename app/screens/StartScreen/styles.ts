import { StyleSheet } from 'react-native';

import { centered, fullSize } from '../../styles/styles';

export default StyleSheet.create({
    container: {
        ...centered,
        gap: 80,
        height: '100%',
    },
    logo: {
        ...centered,
    },
    start_screen: {
        ...fullSize,
        alignItems: 'center',
        flex: 1,
    },
});
