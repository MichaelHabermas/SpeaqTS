import React from 'react';
import { View } from 'react-native';

import Text from '../Text';
import s from './styles';

const StreakTracker = ({ streak = 0 }): JSX.Element => {
    return (
        <View style={s.streak_container}>
            <Text style={s.streak_text}>{`Streak: ${streak}`}</Text>
        </View>
    );
};

export default StreakTracker;
