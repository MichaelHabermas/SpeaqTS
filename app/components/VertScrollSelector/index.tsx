import React from 'react';
import { FlatList, Image, ImageStyle, NativeScrollEvent, NativeSyntheticEvent, StyleProp, View } from 'react-native';

import { ITEM_WIDTH } from './constants';
import s from './styles';
import { assets } from '../../assets';
import { StyleSheetTypes } from '../../styles/styles';
import { Language } from '../../ts/enums/Language';
import { IUserProfile } from '../../ts/interfaces/IUserProfile';
import { CHOOSE_OPTION } from '../../utils/constants';
import Text from '../Text';

interface IVertScrollSelectorProps {
    profile: IUserProfile;
    scrollOptions: Language[] | string[];
    setNewProfile: (profile: IUserProfile) => void;
    style?: StyleSheetTypes;
    value: string;
}

export const VertScrollSelector = (props: IVertScrollSelectorProps): JSX.Element => {
    const { profile, scrollOptions, setNewProfile, style, value } = props;

    const contentWidth: number = (scrollOptions.length * ITEM_WIDTH);

    const handleScroll = (e: NativeSyntheticEvent<NativeScrollEvent>): void => {
        const offsetX = e.nativeEvent.contentOffset.x;
        const index: number = Math.round(offsetX / ITEM_WIDTH);
        
        setNewProfile({
            ...profile,
            [value]: scrollOptions[index] !== CHOOSE_OPTION ? scrollOptions[index] : null,
        });
    };

    const renderItem = ({ item }: { item: string }): JSX.Element => {
        return (
            <View style={s.option}><Text style={s.optionText}>{item}</Text></View>
        );
    };

    return (
        <View style={[s.container, style]}>
            <Image source={assets.menuAssets.menuItemMarker} style={s.indicator as StyleProp<ImageStyle>} />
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
            />
        </View>
    );
};
