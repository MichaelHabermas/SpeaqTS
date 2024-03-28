import { getTabletResize } from '@/utils/responsive';
import { AppText } from 'components/AppText';
import { ReactElement } from 'react';
import { FlatList, Image, NativeScrollEvent, NativeSyntheticEvent, StyleSheet, View } from 'react-native';
import { assets } from '@/assets';
import { StyleSheetTypes } from '@/styles/styles';
import { defaultTheme } from '@/styles/themes';
import { WINDOW_WIDTH } from '@/utils/constants';

const { color, font } = defaultTheme;
const CONTAINER_WIDTH_AS_PERCENT = 0.785;
export const ITEM_WIDTH = WINDOW_WIDTH * CONTAINER_WIDTH_AS_PERCENT;

export interface IHorizontalSelectorProps {
    scrollOptions: string[];
    update: (item: string) => void;
    initialItem?: string;
    style?: StyleSheetTypes;
}

export const HorizontalScrollSelector = (props: IHorizontalSelectorProps): ReactElement => {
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
                <AppText style={s.optionText} fontSize={getTabletResize(font.XXL, font.L)}>
                    {item}
                </AppText>
            </View>
        );
    };

    return (
        <View style={[s.c, style]}>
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
                    // console.warn('ScrollToIndexFailed: ', info);
                }}
            />
        </View>
    );
};

const s = StyleSheet.create({
    c: {
        backgroundColor: color.white,
        borderRadius: 100,
        justifyContent: 'center',
        width: '100%',
    },
    contentContainer: {
        alignItems: 'center',
    },
    indicator: {
        alignSelf: 'center',
        aspectRatio: 6.5 / 3,
        height: '100%',
        position: 'absolute',
        width: 'auto',
    },
    option: {
        width: ITEM_WIDTH,
    },
    optionText: {
        color: color.light_blue,
        textAlign: 'center',
        textAlignVertical: 'center',
        textShadowColor: color.black,
        textShadowOffset: {
            height: 0,
            width: 0,
        },
        textShadowRadius: 1,
    },
});
