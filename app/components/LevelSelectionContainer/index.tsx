import React from 'react';
import { ScrollView, View } from 'react-native';

import s from './styles';
import { useAppContext } from '../../contexts/appContext/AppContextProvider';
import LevelOption from '../LevelOption';


const LevelSelectionContainer = (): JSX.Element => {
    const { handleLevelSelection, levelOptions } = useAppContext();

    return (
        <View style={s.level_selection_container}>
            <ScrollView showsVerticalScrollIndicator={false}>
                <View style={s.level_selection_container_sub_container}>
                    {levelOptions.map((levelCard) => (
                        <LevelOption
                            key={levelCard.level}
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
