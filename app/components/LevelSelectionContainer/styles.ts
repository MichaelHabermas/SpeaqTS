import { StyleSheet } from 'react-native';

import { fullSize, platformBottom } from '../../styles/config/styles';

export default StyleSheet.create({
    level_selection_container: {
        alignSelf: 'center',
        bottom: 0,
        height: '70%',
        // TODO: fix with Constants (width of screen - width of container / 2) (unless this works)
        // these 2 feel fragile...
        left: '5.5%',
        width: '94%',
        marginBottom: platformBottom,
        position: 'absolute',
        overflow: 'scroll',
    },
    level_selection_container_sub_container: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        ...fullSize,
        overflow: 'visible',
    },
});
