import { ReactElement, useEffect } from 'react';
import { FlatList, View } from 'react-native';

import s from './styles';
import { useAppContext } from '../../contexts/appContext/AppContextProvider';
import { defaultTheme } from '../../styles/themes';
import { WINDOW_WIDTH } from '../../utils/constants';
import { LevelOption } from '../LevelOption';
const { baseUnit } = defaultTheme;

const CARD_PADDING = 7;
const CARD_WIDTH = baseUnit * 10.5;
const ITEM_WIDTH = CARD_WIDTH + CARD_PADDING;

export const LevelSelectionContainer = (): ReactElement => {
    const { levelOptions, resetLevelOptions } = useAppContext();

    const numOfColumns = (): number => {
        let columns = Math.floor(WINDOW_WIDTH / ITEM_WIDTH);

        if (columns > 5) {
            return 5;
        } else if (columns < 3) {
            return 3;
        }
        return columns;
    };

    useEffect(() => {
        if (!levelOptions.length) {
            resetLevelOptions();
        }
    }, []);

    return (
        <View style={s.level_selection_container}>
            <FlatList
                keyExtractor={(item): string => String(item.level)}
                data={levelOptions}
                numColumns={numOfColumns()}
                showsVerticalScrollIndicator={false}
                columnWrapperStyle={s.column_wrapper}
                renderItem={({ item }): ReactElement => <LevelOption levelOption={item} />}
            />
        </View>
    );
};
