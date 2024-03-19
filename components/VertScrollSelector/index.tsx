import { AppText } from 'components/AppText';
import { ITEM_WIDTH } from '@/components/VertScrollSelector/constants';
import { ReactElement } from 'react';
import { FlatList, Image, NativeScrollEvent, NativeSyntheticEvent, View } from 'react-native';
import s from './styles';
import { assets } from '@/assets';
import { StyleSheetTypes } from '@/styles/styles';

interface IVertScrollSelectorProps<TItem extends string> {
    scrollOptions: TItem[];
    update: (item: TItem) => void;
    initialItem?: TItem;
    style?: StyleSheetTypes;
}

export const VertScrollSelector = <TItem extends string>(props: IVertScrollSelectorProps<TItem>): ReactElement => {
    const { scrollOptions, style, update, initialItem } = props;

    const contentWidth: number = scrollOptions.length * ITEM_WIDTH;

    const handleScroll = (e: NativeSyntheticEvent<NativeScrollEvent>): void => {
        const offsetX = e.nativeEvent.contentOffset.x;
        const index: number = Math.round(offsetX / ITEM_WIDTH);
        update(scrollOptions[index]);
    };

    const renderItem = ({ item }: { item: string }): ReactElement => {
        return (
            <View style={s.option}>
                <AppText style={s.optionText}>{item}</AppText>
            </View>
        );
    };

    return (
        <View style={[s.container, style]}>
            <Image source={assets.menuAssets.menuItemMarker} style={s.indicator} />
            <FlatList
                keyExtractor={(item): string => item}
                contentContainerStyle={[s.contentContainer, { width: contentWidth }]}
                data={scrollOptions}
                decelerationRate={'fast'}
                horizontal
                onScroll={handleScroll}
                showsHorizontalScrollIndicator={false}
                renderItem={renderItem}
                snapToAlignment={'center'}
                snapToInterval={ITEM_WIDTH}
                scrollEventThrottle={100}
                initialScrollIndex={initialItem ? scrollOptions.indexOf(initialItem) : 0}
                onScrollToIndexFailed={(info): void => {
                    console.warn('ScrollToIndexFailed: ', info);
                }}
            />
        </View>
    );
};
