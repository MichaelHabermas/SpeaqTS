import { Animated, ImageStyle, RegisteredStyle } from 'react-native';

export type AnimatedStyle =
    | false
    | RegisteredStyle<ImageStyle>
    | Animated.Value
    | Animated.AnimatedInterpolation<string | number>
    | Animated.WithAnimatedObject<ImageStyle>
    | null
    | undefined;
