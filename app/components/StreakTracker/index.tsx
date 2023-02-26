import React from 'react';
import { View } from 'react-native';

import s from './styles';
import Text from '../Text';

export const StreakTracker = ({ streak = 0 }): JSX.Element => {
    return (
        <View style={s.streak_container}>
            <Text style={s.streak_text}>{`Streak: ${streak}`}</Text>
        </View>
    );
};
