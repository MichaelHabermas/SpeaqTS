import React, { useContext } from 'react';
import { ScrollView, View } from 'react-native';

import AppContext from '../contexts/appContext/appContext';
import { IAppContext, IGameLevel } from '../contexts/appContext/IAppContext';
import LevelOption from './LevelOption';

interface ILevelSelectionContainer {
    handleLevelSelection: (level: number) => void;
    levelCards: IGameLevel[];
}

const LevelSelectionContainer = (props: ILevelSelectionContainer): JSX.Element => {
    const { handleLevelSelection, levelCards } = props;
    const { styles } = useContext<IAppContext>(AppContext);

    return (
        <View style={styles.levelSelectionContainerContainer}>
            <ScrollView showsVerticalScrollIndicator={false}>
                <View style={styles.levelSelectionContainerSubContainer}>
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
