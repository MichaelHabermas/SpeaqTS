import React from 'react';
import { View } from 'react-native';

import StarSocket from '../StarSocket';
import s from './styles';

const TriStarContainer = (): JSX.Element => {
    return (
        <View style={s.stars_container}>
            <StarSocket isLeft isFilled />
            <StarSocket />
            <StarSocket isRight isFilled />
        </View>
    );
};

export default TriStarContainer;
