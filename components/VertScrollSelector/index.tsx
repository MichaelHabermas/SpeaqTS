import { AppText } from 'components/AppText';
import { ReactElement } from 'react';
import { FlatList, Image, NativeScrollEvent, NativeSyntheticEvent, StyleSheet, View } from 'react-native';
import { assets } from '@/assets';
import { centered, StyleSheetTypes } from '@/styles/styles';
import { defaultTheme } from '@/styles/themes';
import { WINDOW_WIDTH } from '@/utils/constants';

const { color } = defaultTheme;
const CONTAINER_WIDTH_AS_PERCENT = 0.785;
export const ITEM_WIDTH = WINDOW_WIDTH * CONTAINER_WIDTH_AS_PERCENT;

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
                <AppText style={s.optionText} fontSize={35}>
                    {item}
                </AppText>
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
                // onScrollToIndexFailed={(info): void => {
                //     console.warn('ScrollToIndexFailed: ', info);
                // }}
            />
        </View>
    );
};

const s = StyleSheet.create({
    container: {
        backgroundColor: color.white,
        borderRadius: 50,
        height: 60,
        justifyContent: 'center',
        width: '100%',
    },
    contentContainer: {
        alignItems: 'center',
    },
    indicator: {
        alignSelf: 'center',
        position: 'absolute',
    },
    option: {
        ...centered,
        width: ITEM_WIDTH,
    },
    optionText: {
        alignContent: 'center',
        color: color.light_blue,
        textAlign: 'center',
        textShadowColor: color.black,
        textShadowOffset: {
            height: 0,
            width: 0,
        },
        textShadowRadius: 1,
    },
});
