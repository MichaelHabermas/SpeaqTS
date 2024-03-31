import { getResponsiveWidth, getTabletResize, getTabletResizeUnit } from '@/utils/responsive';
import { AppText } from '@/components/AppText';
import { ReactElement } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useAppContext } from '@/contexts/appContext/AppContextProvider';
import { baseShadow, cardAspectRatio, lockedOption, optionsGap, removedTextShadow, StyleSheetTypes } from '@/styles/styles';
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
    const { handleLevelSelection, gameSettings } = useAppContext();

    const levelNumber: number = Number(level);
    const isSelected: boolean = levelNumber === gameSettings.currentLevel;
    const isChallengeLevel: boolean = getIsChallengeLevel(levelNumber);
    const fontSize: number = getTabletResizeUnit(6, 5);
    const textStyle: StyleSheetTypes = { ...s.text, ...(isChallengeLevel ? s.red_text : {}) };
    const scalePercent = getTabletResize(0.32, 0.28);

    const handleCardPress = (): void => {
        unlocked && handleLevelSelection(levelNumber);
    };

    return (
        <Pressable accessibilityLabel={level} style={s.c} onPress={handleCardPress}>
            <View accessibilityLabel={level} style={[s.card, isSelected ? s.selected : null]}>
                <AppText style={textStyle} fontSize={fontSize}>
                    {level}
                </AppText>
                <TriStarContainer stars={stars} scalePercent={scalePercent} />
            </View>
            {!unlocked ? <View style={[s.card, s.locked]} /> : null}
        </Pressable>
    );
};

const s = StyleSheet.create({
    c: {
        // TODO: how to allow shadow without padding?
        paddingHorizontal: optionsGap / 2,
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
        color: color.light_blue,
        textAlign: 'center',
        width: '100%',
    },
});
