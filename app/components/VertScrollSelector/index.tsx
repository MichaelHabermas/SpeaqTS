import { FlatList, Image, NativeScrollEvent, NativeSyntheticEvent, View } from 'react-native';

import { ITEM_WIDTH } from './constants';
import s from './styles';
import { assets } from '../../assets';
import { StyleSheetTypes } from '../../styles/styles';
import { imageStyleProps } from '../../ts/types/imageStyleProps';
import Text from '../Text';

interface IVertScrollSelectorProps<TItem extends string> {
    scrollOptions: TItem[];
    update: (item: TItem) => void;
    initialItem?: TItem;
    style?: StyleSheetTypes;
}

export const VertScrollSelector = <TItem extends string>(props: IVertScrollSelectorProps<TItem>): JSX.Element => {
    const { scrollOptions, style, update, initialItem } = props;

    const contentWidth: number = scrollOptions.length * ITEM_WIDTH;

    const handleScroll = (e: NativeSyntheticEvent<NativeScrollEvent>): void => {
        const offsetX = e.nativeEvent.contentOffset.x;
        const index: number = Math.round(offsetX / ITEM_WIDTH);
        update(scrollOptions[index]);
    };

    const renderItem = ({ item }: { item: string }): JSX.Element => {
        return (
            <View style={s.option}>
                <Text style={s.optionText}>{item}</Text>
            </View>
        );
    };

    return (
        <View style={[s.container, style]}>
            <Image source={assets.menuAssets.menuItemMarker} style={s.indicator as imageStyleProps} />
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
                scrollEventThrottle={1600}
                initialScrollIndex={initialItem ? scrollOptions.indexOf(initialItem) : 0}
                onScrollToIndexFailed={(info): void => {
                    console.warn('ScrollToIndexFailed: ', info);
                }}
            />
        </View>
    );
};
