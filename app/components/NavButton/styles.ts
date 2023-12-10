import { StyleSheet } from 'react-native';

import { baseShadow, fullSize } from '../../styles/styles';

export default StyleSheet.create({
    icon: {
        ...fullSize,
    },
    nav_button_container: {
        borderRadius: 35,
    },
    nav_button_over_container: {
        ...baseShadow(),
        height: 69,
        width: 69,
    },
});
