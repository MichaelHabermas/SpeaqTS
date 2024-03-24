import { ReactElement } from 'react';
import { AppText } from '../AppText';
import { useTranslations } from '@/utils/translations/useTranslations';
import { useGameContext } from '@/contexts/gameContext/GameContextProvider';
import { StyleSheet, View } from 'react-native';
import { border , centered } from '@/styles/styles';
import { defaultTheme } from '@/styles/themes';
import { maxNavBtnSize } from '../NavButton/styles';
import { WINDOW_WIDTH } from '@/utils/constants';

const { color } = defaultTheme;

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

const s = StyleSheet.create({
    streak_bubble: {
        backgroundColor: color.red,
        borderRadius: 100,
        paddingHorizontal: 30,
        paddingVertical: 5,
    },
    streak_container: {
        // ...border(),
        ...centered,
        height: maxNavBtnSize,
    },
    streak_text: {
        fontSize: WINDOW_WIDTH > 450 ? 35 : 25,
        textAlign: 'center',
        textAlignVertical: 'center',
    },
});
