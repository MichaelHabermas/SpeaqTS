import React from 'react';
import { Pressable, View } from 'react-native';

import s from './styles';
import { useAppContext } from '../../contexts/appContext/AppContextProvider';
import { CHALLENGE_LEVEL_MULTIPLE } from '../../utils/constants';
import Text from '../Text';

interface ILevelOption {
    level: number;
    isSelected: boolean;
}

export const LevelOption = (props: ILevelOption): JSX.Element => {
    const { level, isSelected } = props;
    const { handleLevelSelection } = useAppContext();

    const textStyle = level % CHALLENGE_LEVEL_MULTIPLE === 0 ? [s.level_option_text, s.red_text] : [s.level_option_text];

    return (
        <Pressable onPress={(): void => handleLevelSelection(level)}>
            <View>
                <View style={[s.level_option_container, s.level_option_not_selected_container]}>
                    <Text style={textStyle}>{level}</Text>
                    {/* TODO: 3 stars, countdown if challenge level */}
                </View>
                {isSelected && (
                    <View style={[s.level_option_container, s.level_option_selected_container]}>
                        <Text style={textStyle}>{level}</Text>
                        {/* TODO: 3 stars, countdown if challenge level */}
                    </View>
                )}
            </View>
        </Pressable>
    );
};
