import { Pressable, View } from 'react-native';

import s from './styles';
import { useAppContext } from '../../contexts/appContext/AppContextProvider';
import { StyleSheetTypes } from '../../styles/styles';
import { IGameLevel } from '../../ts/interfaces/IGameLevel';
import { CHALLENGE_LEVEL_MULTIPLE } from '../../utils/constants';
import Text from '../Text';

interface ILevelOptionProps {
    levelOption: IGameLevel;
}

export const LevelOption = (props: ILevelOptionProps): JSX.Element => {
    const { level, stars } = props.levelOption;
    const { handleLevelSelection, gameSettings } = useAppContext();

    const isSelected = Number(level) === gameSettings.currentLevelNumber;
    const textStyle: StyleSheetTypes[] = Number(level) % CHALLENGE_LEVEL_MULTIPLE === 0 ? [s.level_option_text, s.red_text] : [s.level_option_text];

    const textContents: JSX.Element = (
        <>
            <Text style={textStyle}>{level}</Text>
            <Text style={[s.level_option_text, { fontSize: 30 }]}>{stars}</Text>
        </>
    );

    // TODO: implement "locked" style
    return (
        <Pressable onPress={(): void => handleLevelSelection(Number(level))}>
            <View
                style={[s.level_option_container, isSelected ? s.level_option_selected_container : s.level_option_not_selected_container]}>
                {textContents}
            </View>
        </Pressable>
    );
};
