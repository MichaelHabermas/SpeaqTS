import { getResponsiveWidth, getTabletResize } from '@/utils/responsive';
import { AppText } from '@/components/AppText';
import { ReactElement } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useAppContext } from '@/contexts/appContext/AppContextProvider';
import { baseShadow, cardAspectRatio, lockedOption, optionsGap, StyleSheetTypes, transparentTextShadow } from '@/styles/styles';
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
    const fontSize: number = baseUnit * getTabletResize(6, 5);
    const textStyle: StyleSheetTypes = { ...s.level_option_text, ...(isChallengeLevel ? s.red_text : {}) };

    const handleCardPress = (): void => {
        unlocked && handleLevelSelection(levelNumber);
    };

    return (
        <Pressable style={s.c} onPress={handleCardPress}>
            <View style={[s.level_option_card, isSelected ? s.level_option_selected_container : null]}>
                <AppText style={textStyle} fontSize={fontSize}>
                    {level}
                </AppText>
                <TriStarContainer stars={stars} scale={0.38} />
            </View>
            {!unlocked ? <View style={[s.level_option_card, s.locked]} /> : null}
        </Pressable>
    );
};

const s = StyleSheet.create({
    c: {
        // TODO: how to allow shadow without padding?
        paddingHorizontal: optionsGap / 2,
    },
    level_option_card: {
        aspectRatio: cardAspectRatio,
        backgroundColor: color.white,
        borderRadius: baseUnit * 1.5,
        justifyContent: 'flex-start',
        width: Math.min(getResponsiveWidth(28), baseUnit * 10.5),
    },
    level_option_selected_container: {
        ...baseShadow(), // issue with initial Android
        borderColor: color.gold,
        borderStyle: 'solid',
        borderWidth: 5,
    },
    level_option_text: {
        ...transparentTextShadow,
        color: color.light_blue,
        textAlign: 'center',
        width: '100%',
    },
    locked: {
        ...lockedOption,
    },
    red_text: {
        color: color.red,
    },
});
