import { StyleSheet } from 'react-native';

import { centered } from '../../styles/styles';

export default StyleSheet.create({
    options_container: {
        alignItems: 'center',
        bottom: 10,
        height: '75%',
        justifyContent: 'space-between',
        position: 'absolute',
    },
    save_container: {
        ...centered,
        height: '27%',
        width: '100%',
    },
});
