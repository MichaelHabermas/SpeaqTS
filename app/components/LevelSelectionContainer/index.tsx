import React from 'react';
import { FlatList, View } from 'react-native';

import s from './styles';
import { useAppContext } from '../../contexts/appContext/AppContextProvider';
import { LevelOption } from '../LevelOption';

export const LevelSelectionContainer = (): JSX.Element => {
    const { handleLevelSelection, levelOptions } = useAppContext();

    return (
        <View style={s.level_selection_container}>
            <FlatList 
                keyExtractor={(item): string => String(item.level)} 
                data={levelOptions}
                numColumns={3}
                showsVerticalScrollIndicator={false}
                columnWrapperStyle={s.column_wrapper}
                renderItem={({ item }): JSX.Element => (
                    <LevelOption
                        isSelected={item.isSelected}
                        handleLevelSelection={handleLevelSelection}
                        level={item.level}
                    />
                )}
            />
        </View>
    );
};
