import React, { useContext } from 'react';
import { Image, View } from 'react-native';

import { assets } from '../assets';
import AppContext from '../contexts/appContext/appContext';
import { IAppContext } from '../contexts/appContext/IAppContext';

interface IStarSocket {
    isFilled?: boolean;
    isLeft?: boolean;
    isRight?: boolean;
}

const StarSocket = (props: IStarSocket): JSX.Element => {
    const { isFilled, isLeft, isRight } = props;
    const { styles } = useContext<IAppContext>(AppContext);

    const socketStyle = () => {
        if (isLeft) {
            return styles.leftStarSocket;
        } else if (isRight) {
            return styles.rightStarSocket;
        } else {
            return;
        }
    };

    return (
        <View style={[styles.starSocketContainer, socketStyle()]}>
            <Image source={assets.menuAssets.starSocket} style={styles.starSocket} />
            {isFilled && <Image source={assets.menuAssets.star} style={styles.star} />}
        </View>
    );
};

export default StarSocket;
