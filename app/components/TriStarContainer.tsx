import React, { useContext } from 'react';
import { View } from 'react-native';

import AppContext from '../contexts/appContext/appContext';
import { IAppContext } from '../contexts/appContext/IAppContext';
import StarSocket from './StarSocket';

const TriStarContainer = (): JSX.Element => {
    const { styles } = useContext<IAppContext>(AppContext);

    return (
        <View style={styles.starsContainer}>
            <StarSocket isLeft isFilled={true} />
            <StarSocket isFilled={false} />
            <StarSocket isRight isFilled={true} />
        </View>
    );
};

export default TriStarContainer;
