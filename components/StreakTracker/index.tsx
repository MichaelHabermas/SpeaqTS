import { ReactElement } from 'react';
import { View } from 'react-native';
import { AppText } from '../AppText';
import s from './styles';
import { useTranslations } from '@/utils/translations/useTranslations';
import { useGameContext } from '@/contexts/gameContext/GameContextProvider';

export const StreakTracker = (): ReactElement => {
    const { t } = useTranslations();
    const { streak } = useGameContext();

    const trackerText: string = `${t('streak')}: ${streak}`;

    return (
        <View style={s.streak_container}>
            <View style={s.streak_bubble}>
                <AppText style={s.streak_text}>{trackerText}</AppText>
            </View>
        </View>
    );
};
