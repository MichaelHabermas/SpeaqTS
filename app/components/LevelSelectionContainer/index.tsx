import React from 'react';
import { ScrollView, View } from 'react-native';

import { IGameLevel } from '../../contexts/appContext/IAppContext';
import LevelOption from '../LevelOption';
import s from './styles';

interface ILevelSelectionContainer {
    handleLevelSelection: (level: number) => void;
    levelCards: IGameLevel[];
}

const LevelSelectionContainer = (props: ILevelSelectionContainer): JSX.Element => {
    const { handleLevelSelection, levelCards } = props;

    return (
        <View style={s.level_selection_container}>
            <ScrollView showsVerticalScrollIndicator={false}>
                <View style={s.level_selection_container_sub_container}>
                    {levelCards.map((levelCard, index) => (
                        <LevelOption
                            key={index}
                            isSelected={levelCard.isSelected}
                            handleLevelSelection={handleLevelSelection}
                            level={levelCard.level}
                        />
                    ))}
                </View>
            </ScrollView>
        </View>
    );
};

export default LevelSelectionContainer;
