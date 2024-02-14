import { ReactElement } from 'react';
import { View } from 'react-native';
import AppText from '../Text';
import s from './styles';
import { useAppContext } from '@/contexts/appContext/AppContextProvider';
import { useTranslations } from '@/utils/translations/useTranslations';

export const StreakTracker = (): ReactElement => {
    const { streak } = useAppContext();
    const { t } = useTranslations();

    return (
        <View style={s.streak_container}>
            <View style={s.streak_bubble}>
                <AppText style={s.streak_text}>{`${t('streak')}: ${streak}`}</AppText>
            </View>
        </View>
    );
};
