import { ReactElement } from 'react';
import { StyleSheet, View } from 'react-native';
import { Stars } from '@/ts/interfaces/IGameLevel';
import { StarSocket } from '../StarSocket';
import { border } from '@/styles/styles';

interface ITriStarContainerProps {
    stars: Stars;
    isCardStars?: boolean;
}

export const TriStarContainer = ({ stars, isCardStars }: ITriStarContainerProps): ReactElement => {
    return (
        <View style={[s.c, isCardStars ? { height: '100%', transform: [{ scale: 0.3 }]} : {}]}>
            <StarSocket position={'left'} isFilled={stars > 0} />
            <StarSocket position={'center'} isFilled={stars === 3} />
            <StarSocket position={'right'} isFilled={stars > 1} />
        </View>
    );
};

const s = StyleSheet.create({
    c: {
        width: '100%',
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'center',
    },
});
