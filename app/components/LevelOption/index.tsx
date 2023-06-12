import React from 'react';
import { TouchableWithoutFeedback, View } from 'react-native';

import s from './styles';
import { CHALLENGE_LEVEL_MULTIPLE } from '../../utils/constants';
import Text from '../Text';

interface ILevelOption {
    handleLevelSelection: (level: number) => void;
    level: number;
    isSelected: boolean;
}

export const LevelOption = (props: ILevelOption): JSX.Element => {
    const { handleLevelSelection, level, isSelected } = props;

    const textStyle = level % CHALLENGE_LEVEL_MULTIPLE === 0 ? [s.level_option_text, s.red_text] : [s.level_option_text];
    isSelected && console.log('isSelected', level, isSelected);
    return (
        <TouchableWithoutFeedback onPress={(): void => handleLevelSelection(level)}>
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
        </TouchableWithoutFeedback>
    );
};
