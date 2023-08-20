import { View } from 'react-native';

import s from './styles';
import { useAppContext } from '../../contexts/appContext/AppContextProvider';
import Text from '../Text';

export const StreakTracker = (): JSX.Element => {
    const { streak, t } = useAppContext();
    
    return (
        <View style={s.streak_container}>
            <Text style={s.streak_text}>{`${t('streak')}: ${streak}`}</Text>
        </View>
    );
};
