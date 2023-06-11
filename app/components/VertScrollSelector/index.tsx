import React from 'react';
import { Image, ImageStyle, NativeScrollEvent, NativeSyntheticEvent, Platform, ScrollView, StyleProp, View } from 'react-native';

import s from './styles';
import { assets } from '../../assets';
import { StyleSheetTypes } from '../../styles/styles';
import { Language } from '../../ts/enums/Language';
import { IUserProfile } from '../../ts/interfaces/IUserProfile';
import Text from '../Text';

interface IVertScrollSelectorProps {
    profile: IUserProfile;
    scrollOptions: Language[] | string[];
    setNewProfile: (profile: IUserProfile) => void;
    style: StyleSheetTypes;
    value: string;
}

// temp variables
const SELECTION_WIDTH = 190;
const SPACING_FOR_SELECTION_INSET = 60;

export const VertScrollSelector = (props: IVertScrollSelectorProps): JSX.Element => {
    const { profile, scrollOptions, setNewProfile, style, value } = props;

    const handleScroll = (e: NativeSyntheticEvent<NativeScrollEvent>): void => {
        const { contentOffset } = e.nativeEvent;
        const { x } = contentOffset;
        const index: number = Math.round(x / SELECTION_WIDTH);

        setNewProfile({
            ...profile,
            [value]: scrollOptions[index] !== 'Choose' ? scrollOptions[index] : null, // needed to prevent an 'undefined object' bug
        });
    };

    return (
        <View style={[s.vertScrollSelectorContainer, style]}>
            <Image source={assets.menuAssets.menuItemMarker} style={s.indicator as StyleProp<ImageStyle>} />
            <ScrollView
                contentContainerStyle={{ // contentInset alternative for Android
                    paddingHorizontal: Platform.OS === 'android' ? SPACING_FOR_SELECTION_INSET : 0, // Horizontal spacing before and after the ScrollView
                }}
                contentInset={{ // iOS ONLY
                    top: 0,
                    left: SPACING_FOR_SELECTION_INSET, // Left spacing for the very first card
                    bottom: 0,
                    right: SPACING_FOR_SELECTION_INSET, // Right spacing for the very last card
                }}
                decelerationRate={'fast'}
                horizontal
                onScroll={(e: NativeSyntheticEvent<NativeScrollEvent>): void => handleScroll(e)}
                scrollEventThrottle={16000} // Reduce the number of events fired
                showsHorizontalScrollIndicator={false}
                snapToAlignment='center'
                snapToInterval={SELECTION_WIDTH + 10} // Calculate the size for a card including marginLeft and marginRight
            >
                {scrollOptions.map((option, index) => {
                    return (
                        <View key={index} style={s.option}>
                            <Text style={s.vertScrollSelectorOptionText}>{option}</Text>
                        </View>
                    );
                })}
            </ScrollView>
        </View>
    );
};
