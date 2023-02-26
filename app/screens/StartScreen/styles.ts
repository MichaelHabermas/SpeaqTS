import { StyleSheet } from 'react-native';

import { centered, fullSize } from '../../styles/config/styles';

export default StyleSheet.create({
    logo: {
        ...centered,
        marginBottom: '30%',
        marginTop: '45%',
    },
    start_screen: {
        ...fullSize,
        alignItems: 'center',
        flex: 1,
    },
});
