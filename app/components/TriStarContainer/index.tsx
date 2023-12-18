import { ReactElement } from 'react';
import { View } from 'react-native';

import s from './styles';
import { Stars } from '../../ts/interfaces/IGameLevel';
import { StarSocket } from '../StarSocket';

interface ITriStarContainerProps {
    stars: Stars;
    scale?: number;
}

export const TriStarContainer = ({ stars, scale }: ITriStarContainerProps): ReactElement => {
    return (
        <View style={[s.stars_container, { transform: [{ scale: scale ?? 1 }] }]}>
            <StarSocket position={'left'} isFilled={stars > 0} />
            <StarSocket position={'center'} isFilled={stars === 3} />
            <StarSocket position={'right'} isFilled={stars > 1} />
        </View>
    );
};
