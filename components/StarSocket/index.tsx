import { ReactElement } from 'react';
import { Image, ImageStyle, StyleSheet, View, ViewStyle } from 'react-native';
import { baseShadow, border, StyleSheetTypes } from '@/styles/styles';
import { defaultTheme } from '@/styles/themes';
import { assets } from '@/assets';

const { baseUnit } = defaultTheme;

interface IStarSocket {
    isFilled: boolean;
    position: 'left' | 'right' | 'center';
}

export const StarSocket = (props: IStarSocket): ReactElement => {
    const { isFilled = false, position } = props;

    const isSideStar = ['left', 'right'].includes(position);

    const socketStyle = (): ViewStyle | null => {
        if (position === 'left') {
            return s.left_star_socket;
        }
        if (position === 'right') {
            return s.right_star_socket;
        }
        return null;
    };

    const starStyle = (): ImageStyle => ({
        ...s.star,
        ...(isSideStar ? s.side_star : {}),
    });

    return (
        <View style={socketStyle()}>
            <Image source={assets.menuAssets.starSocket} style={s.star_socket} />
            {isFilled && <Image source={assets.menuAssets.star} style={starStyle()} />}
        </View>
    );
};

const sideOffset = baseUnit * 3;
const socketOffset = (leanLeft: boolean): StyleSheetTypes => ({
    ...baseShadow(),
    top: baseUnit,
    transform: [{ rotate: `${leanLeft ? '-' : ''}10deg` }],
    zIndex: 1,
});

const s = StyleSheet.create({
    left_star_socket: {
        ...socketOffset(true),
        left: sideOffset,
    },
    right_star_socket: {
        ...socketOffset(false),
        right: sideOffset,
    },
    side_star: {
        zIndex: 5,
    },
    star: {
        borderRadius: 35,
        position: 'absolute',
        zIndex: 10,
    },
    star_socket: {
        position: 'relative',
        zIndex: 2,
    },
});
