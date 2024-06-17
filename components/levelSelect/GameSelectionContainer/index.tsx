import { getResponsiveWidth } from '@/utils/responsive';
import { ReactElement } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { OptionsList } from '../OptionsList';
import { optionsGap, selectionContainer } from '@/styles/styles';
import { useAppContext } from '@/contexts/appContext/AppContextProvider';

// TODO: make this reusable with DeckSelectionContainer
export const GameSelectionContainer = (): ReactElement => {
    const { gameOptions } = useAppContext();

    return (
        <View style={s.c}>
            <FlatList
                style={s.c_list}
                keyExtractor={({ name }): string => name}
                data={gameOptions}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={s.contentContainerStyle}
                renderItem={({ item }): ReactElement => <OptionsList option={item} />}
            />
        </View>
    );
};

const s = StyleSheet.create({
    c: {
        ...selectionContainer,
        alignContent: 'center',
        alignSelf: 'center',
    },
    c_list: {
        maxWidth: getResponsiveWidth(90),
    },
    contentContainerStyle: {
        gap: optionsGap,
        width: '100%',
    },
});
