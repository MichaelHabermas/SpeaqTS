import { getResponsiveWidth } from '@/utils/responsive';
import { ReactElement } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { useAppContext } from '@/contexts/appContext/AppContextProvider';
import { DeckOption } from '../DeckOption';
import { border, optionsGap, selectionContainer } from '@/styles/styles';

export const DeckSelectionContainer = (): ReactElement => {
    const { deckOptions } = useAppContext();

    return (
        <View style={s.c}>
            <FlatList
                style={s.c_list}
                keyExtractor={({ name }): string => name}
                data={deckOptions}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={s.contentContainerStyle}
                renderItem={({ item }): ReactElement => <DeckOption deckOption={item} />}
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
