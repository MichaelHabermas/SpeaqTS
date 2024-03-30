import { ReactElement } from 'react';
import { StyleSheet, View } from 'react-native';
import { Stars } from '@/ts/interfaces/IGameLevel';
import { StarSocket } from '../StarSocket';

interface ITriStarContainerProps {
    stars: Stars;
    scalePercent?: number;
}

export const TriStarContainer = ({ stars, scalePercent }: ITriStarContainerProps): ReactElement => {
    return (
        <View style={[s.c, { transform: [{ scale: 0.5 * (scalePercent ?? 1) }] }]}>
            <StarSocket position={'left'} isFilled={stars > 0} />
            <StarSocket position={'center'} isFilled={stars === 3} />
            <StarSocket position={'right'} isFilled={stars > 1} />
        </View>
    );
};

const s = StyleSheet.create({
    c: {
        alignItems: 'center',
        flex: 0.5,
        flexDirection: 'row',
        justifyContent: 'center',
    },
});
