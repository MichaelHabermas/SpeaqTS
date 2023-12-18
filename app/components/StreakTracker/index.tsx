import { ReactElement } from 'react';
import { View } from 'react-native';

import s from './styles';
import { useAppContext } from '../../contexts/appContext/AppContextProvider';
import { useTranslations } from '../../utils/translations/useTranslations';
import Text from '../Text';

export const StreakTracker = (): ReactElement => {
    const { streak } = useAppContext();
    const { t } = useTranslations();

    return (
        <View style={s.streak_container}>
            <View style={s.streak_bubble}>
                <Text style={s.streak_text}>{`${t('streak')}: ${streak}`}</Text>
            </View>
        </View>
    );
};
