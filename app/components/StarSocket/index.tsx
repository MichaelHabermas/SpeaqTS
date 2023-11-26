import { Image, View, ViewStyle } from 'react-native';

import s from './styles';
import { assets } from '../../assets';
import { imageStyleProps } from '../../ts/types/imageStyleProps';

interface IStarSocket {
    isFilled: boolean;
    position: 'left' | 'right' | 'center';
}

export const StarSocket = (props: IStarSocket): JSX.Element => {
    const { isFilled = false, position } = props;

    const socketStyle = (): ViewStyle | null => {
        if (position === 'left') {
            return s.left_star_socket;
        }
        if (position === 'right') {
            return s.right_star_socket;
        }
        return null;
    };

    return (
        <View style={socketStyle()}>
            <Image source={assets.menuAssets.starSocket} style={s.star_socket} />
            {isFilled && <Image source={assets.menuAssets.star} style={s.star as imageStyleProps} />}
        </View>
    );
};
