import React from 'react';
import { Image, View, ViewStyle } from 'react-native';

import s from './styles';
import { assets } from '../../assets';

// why optional
interface IStarSocket {
    isFilled?: boolean;
    isLeft?: boolean;
    isRight?: boolean;
}

const StarSocket = (props: IStarSocket): JSX.Element => {
    const { isFilled = false, isLeft, isRight } = props;

    const socketStyle = (): ViewStyle | null => {
        if (isLeft) {
            return s.left_star_socket;
        } else if (isRight) {
            return s.right_star_socket;
        }
        return null;
    };

    return (
        <View style={[s.star_socket_container, socketStyle()]}>
            <Image source={assets.menuAssets.starSocket} style={s.star_socket} />
            {isFilled && <Image source={assets.menuAssets.star} style={s.star} />}
        </View>
    );
};

export default StarSocket;
