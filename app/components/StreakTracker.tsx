import React, { useContext } from 'react';
import { View } from 'react-native';

import AppContext from '../contexts/appContext/appContext';
import { IAppContext } from '../contexts/appContext/IAppContext';
import Text from './Text';

const StreakTracker = ({ streak = 0 }): JSX.Element => {
    const { styles } = useContext<IAppContext>(AppContext);

    return (
        <View style={styles.streakContainer}>
            <Text style={styles.streakText}>{`Streak: ${streak}`}</Text>
        </View>
    );
};

export default StreakTracker;
