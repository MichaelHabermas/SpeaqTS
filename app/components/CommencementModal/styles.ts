import { StyleSheet } from 'react-native';

import { responsiveHeight } from '../../utils/constants';

export default StyleSheet.create({
    modal: {
        bottom: -100,
        height: responsiveHeight(60),
        justifyContent: 'space-evenly',
    },
});
