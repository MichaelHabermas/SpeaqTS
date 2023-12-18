import { ReactElement } from 'react';
import { Pressable, View } from 'react-native';

import s from './styles';
import { useAppContext } from '../../contexts/appContext/AppContextProvider';
import { StyleSheetTypes } from '../../styles/styles';
import { IGameLevel } from '../../ts/interfaces/IGameLevel';
import { CHALLENGE_LEVEL_MULTIPLE } from '../../utils/constants';
import Text from '../Text';
import { TriStarContainer } from '../TriStarContainer';

interface ILevelOptionProps {
    levelOption: IGameLevel;
}

export const LevelOption = ({ levelOption }: ILevelOptionProps): ReactElement => {
    const { level, stars, unlocked } = levelOption;
    const { handleLevelSelection, gameSettings } = useAppContext();

    const isSelected = Number(level) === gameSettings.currentLevel;
    const isChallengeLevel = Number(level) % CHALLENGE_LEVEL_MULTIPLE === 0;
    const textStyle: StyleSheetTypes[] = [s.level_option_text, isChallengeLevel ? s.red_text : {}];

    const textContents: ReactElement = (
        <>
            <Text style={textStyle}>{level}</Text>
            <TriStarContainer stars={stars} scale={0.38} />
        </>
    );

    const handleCardPress = (): void => {
        unlocked && handleLevelSelection(Number(level));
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
