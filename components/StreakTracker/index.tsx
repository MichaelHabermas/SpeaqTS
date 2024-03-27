import { deviceSize } from '@/utils/responsive';
import { ReactElement } from 'react';
import { AppText } from '../AppText';
import { useTranslations } from '@/utils/translations/useTranslations';
import { useGameContext } from '@/contexts/gameContext/GameContextProvider';
import { StyleSheet, View } from 'react-native';
import { centered, maxNavBtnSize } from '@/styles/styles';
import { defaultTheme } from '@/styles/themes';

const { color } = defaultTheme;

export const StreakTracker = (): ReactElement => {
    const { t } = useTranslations();
    const { streak } = useGameContext();

    const trackerText: string = `${t('streak')}: ${streak}`;
    const fontSize = deviceSize.isTablet ? 35 : 25;

    return (
        <View style={s.streak_container}>
            <View style={s.streak_bubble}>
                <AppText style={s.streak_text} fontSize={fontSize}>
                    {trackerText}
                </AppText>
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
        ...centered,
        height: maxNavBtnSize,
    },
    streak_text: {
        textAlign: 'center',
        textAlignVertical: 'center',
    },
});
