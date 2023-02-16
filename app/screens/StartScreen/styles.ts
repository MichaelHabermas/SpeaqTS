import { StyleSheet } from 'react-native';

import { centered, fullSize } from '../../styles/config/styles';

export default StyleSheet.create({
    start_screen: {
        ...fullSize,
        alignItems: 'center',
        flex: 1,
    },
    logo: {
        ...centered,
        marginBottom: '30%',
        marginTop: '45%',
    }
});
