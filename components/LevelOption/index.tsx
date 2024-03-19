import { AppText } from 'components/AppText';
import { ReactElement } from 'react';
import { Pressable, View } from 'react-native';
import s from './styles';
import { useAppContext } from '@/contexts/appContext/AppContextProvider';
import { StyleSheetTypes } from '@/styles/styles';
import { IGameLevel } from '@/ts/interfaces/IGameLevel';
import { getIsChallengeLevel } from '@/utils/getIsChallengeLevel';
import { TriStarContainer } from '../TriStarContainer';

interface ILevelOptionProps {
    levelOption: IGameLevel;
}

export const LevelOption = ({ levelOption }: ILevelOptionProps): ReactElement => {
    const { level, stars, unlocked } = levelOption;
    const { handleLevelSelection, gameSettings } = useAppContext();

    const levelNumber: number = Number(level);
    const isSelected: boolean = levelNumber === gameSettings.currentLevel;
    const isChallengeLevel: boolean = getIsChallengeLevel(levelNumber);
    const textStyle: StyleSheetTypes[] = [s.level_option_text, isChallengeLevel ? s.red_text : {}];

    const textContents: ReactElement = (
        <>
            <AppText style={textStyle}>{level}</AppText>
            <TriStarContainer stars={stars} scale={0.38} />
        </>
    );

    const handleCardPress = (): void => {
        unlocked && handleLevelSelection(levelNumber);
    };

    return (
        <View style={s.container}>
            <Pressable onPress={handleCardPress}>
                <View style={[s.level_option_card, isSelected ? s.level_option_selected_container : null]}>{textContents}</View>
                {!unlocked ? <View style={[s.level_option_card, s.locked]} /> : null}
            </Pressable>
        </View>
    );
};
