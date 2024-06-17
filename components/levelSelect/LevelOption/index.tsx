import { getResponsiveWidth, getTabletResizeUnit } from '@/utils/responsive';
import { AppText } from '@/components/AppText';
import { ReactElement } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useAppContext } from '@/contexts/appContext/AppContextProvider';
import { baseShadow, border, cardAspectRatio, lockedOption, optionsGap, removedTextShadow, StyleSheetTypes } from '@/styles/styles';
import { IGameLevel } from '@/ts/interfaces/IGameLevel';
import { getIsChallengeLevel } from '@/utils/getIsChallengeLevel';
import { TriStarContainer } from '../../TriStarContainer';
import { defaultTheme } from '@/styles/themes';

const { color, baseUnit } = defaultTheme;

interface ILevelOptionProps {
    levelOption: IGameLevel;
}

export const LevelOption = ({ levelOption }: ILevelOptionProps): ReactElement => {
    const { level, stars, unlocked } = levelOption;
    const { updateGameSettings, gameSettings } = useAppContext();

    const levelNumber: number = Number(level);
    const isSelected: boolean = levelNumber === gameSettings.currentLevel;
    const isChallengeLevel: boolean = getIsChallengeLevel(levelNumber);
    const fontSize: number = getTabletResizeUnit(6, 4.5);
    const textStyle: StyleSheetTypes = { ...s.text, ...(isChallengeLevel ? s.red_text : {}) };

    const handleCardPress = (): void => {
        unlocked && updateGameSettings({ currentLevel: levelNumber });
    };

    return (
        <Pressable accessibilityLabel={level} style={s.c} onPress={handleCardPress}>
            <View accessibilityLabel={level} style={[s.card, isSelected ? s.selected : null]}>
                <AppText style={textStyle} fontSize={fontSize}>
                    {level}
                </AppText>
                <View style={s.c_stars}>
                    <TriStarContainer stars={stars} isCardStars />
                </View>
            </View>
            {!unlocked ? <View style={[s.card, s.locked]} /> : null}
        </Pressable>
    );
};

const s = StyleSheet.create({
    c: {
        paddingHorizontal: optionsGap / 2,
    },
    c_stars: {
        flex: 1,
    },
    card: {
        aspectRatio: cardAspectRatio,
        backgroundColor: color.white,
        borderRadius: baseUnit * 1.5,
        width: Math.min(getResponsiveWidth(28), baseUnit * 10.5),
    },
    locked: {
        ...lockedOption,
    },
    red_text: {
        color: color.red,
    },
    selected: {
        ...baseShadow(),
        aspectRatio: 3.7 / 5,
        borderColor: color.gold,
        borderStyle: 'solid',
        borderWidth: 4,
    },
    text: {
        ...removedTextShadow,
        flex: 1,
        color: color.light_blue,
        textAlign: 'center',
        width: '100%',
    },
});
