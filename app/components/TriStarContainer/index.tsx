import React from 'react';
import { View } from 'react-native';

import s from './styles';
import { StarSocket } from '../StarSocket';

export const TriStarContainer = (): JSX.Element => {
    return (
        <View style={s.stars_container}>
            <StarSocket isLeft isFilled />
            <StarSocket />
            <StarSocket isRight isFilled />
        </View>
    );
};
