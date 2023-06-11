import React from 'react';
import { View } from 'react-native';

import s from './styles';
import { useAppContext } from '../../contexts/appContext/AppContextProvider';
import Text from '../Text';

export const StreakTracker = (): JSX.Element => {
    const { streak } = useAppContext();
    
    return (
        <View style={s.streak_container}>
            <Text style={s.streak_text}>{`Streak: ${streak}`}</Text>
        </View>
    );
};
