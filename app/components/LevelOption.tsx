import React, { useContext } from 'react';
import { TouchableWithoutFeedback, View } from 'react-native';

import AppContext from '../contexts/appContext/appContext';
import { IAppContext } from '../contexts/appContext/IAppContext';
import Text from './Text';

interface ILevelOption {
    handleLevelSelection: (level: number) => void;
    level: number;
    isSelected: boolean;
}

const LevelOption = (props: ILevelOption): JSX.Element => {
    const { handleLevelSelection, level, isSelected } = props;
    const { styles } = useContext<IAppContext>(AppContext);

    return (
        <TouchableWithoutFeedback onPress={() => handleLevelSelection(level)}>
            <View>
                <View style={[styles.levelOptionContainer, styles.levelOptionNotSelectedContainer]}>
                    <Text style={[styles.levelOptionText, level % 5 === 0 && styles.redText]}>{level}</Text>
                    {/* TODO: 3 stars, countdown if challenge level */}
                </View>
                {isSelected && (
                    <View style={[styles.levelOptionContainer, styles.levelOptionSelectedContainer]}>
                        <Text style={[styles.levelOptionText, level % 5 === 0 && styles.redText]}>{level}</Text>
                        {/* TODO: 3 stars, countdown if challenge level */}
                    </View>
                )}
            </View>
        </TouchableWithoutFeedback>
    );
};

export default LevelOption;
