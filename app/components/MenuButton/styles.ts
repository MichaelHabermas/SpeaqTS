import { StyleSheet } from 'react-native';

import { centered } from '../../styles/styles';
import { defaultTheme } from '../../styles/themes';
import { imageStyleProps } from '../../ts/types/imageStyleProps';

const { color } = defaultTheme;

const clubStyle: imageStyleProps = {
    position: 'absolute',
};

export default StyleSheet.create({
    club: clubStyle,
    menu_button_container: {
        ...centered,
    },
    selection_item: {
        color: color.white,
        fontSize: 40,
    },
});
