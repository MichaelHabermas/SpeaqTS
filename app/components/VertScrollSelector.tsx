import React, { useContext } from 'react';
import { Image, ImageStyle, Platform, ScrollView, StyleProp, View } from 'react-native';

import { assets } from '../assets';
import Text from '../components/Text';
import AppContext from '../contexts/appContext/appContext';
import { IAppContext, IUserProfile, Language } from '../contexts/appContext/IAppContext';
import { StyleSheetTypes } from '../styles/config/styles';

interface IVertScrollSelector {
    profile: IUserProfile;
    scrollOptions: Language[] | string[];
    setNewProfile: (profile: IUserProfile) => void;
    style: StyleSheetTypes;
    value: string;
}

// temp variables
const SELECTION_WIDTH = 190;
const SPACING_FOR_SELECTION_INSET = 60;

const VertScrollSelector = (props: IVertScrollSelector): JSX.Element => {
    const { styles } = useContext<IAppContext>(AppContext);
    const { profile, scrollOptions, setNewProfile, style, value } = props;

    const handleScroll = (e): void => {
        const { contentOffset } = e.nativeEvent;
        const { x } = contentOffset;
        const index: number = Math.round(x / SELECTION_WIDTH);

        setNewProfile({
            ...profile,
            [value]: scrollOptions[index] !== 'Choose' ? scrollOptions[index] : null, // needed to prevent an 'undefined object' bug
        });
    };

    return (
        <View style={[styles.vertScrollSelectorContainer, style]}>
            <Image source={assets.menuAssets.menuItemMarker} style={styles.indicator as StyleProp<ImageStyle>} />
            <ScrollView
                contentContainerStyle={{
                    // contentInset alternative for Android
                    paddingHorizontal:
                        // Horizontal spacing before and after the ScrollView
                        Platform.OS === 'android' ? SPACING_FOR_SELECTION_INSET : 0,
                }}
                contentInset={{
                    // iOS ONLY
                    top: 0,
                    // Left spacing for the very first card
                    left: SPACING_FOR_SELECTION_INSET,
                    bottom: 0,
                    // Right spacing for the very last card
                    right: SPACING_FOR_SELECTION_INSET,
                }}
                decelerationRate='fast'
                // Change the direction to horizontal
                horizontal
                onScroll={(e): void => handleScroll(e)}
                // Reduce the number of events fired
                scrollEventThrottle={16000}
                showsHorizontalScrollIndicator={false}
                snapToAlignment='center'
                // Calculate the size for a card including marginLeft and marginRight
                snapToInterval={SELECTION_WIDTH + 10}
            >
                {scrollOptions.map((option, index) => {
                    return (
                        <View key={index} style={styles.option}>
                            <Text style={styles.vertScrollSelectorOptionText}>{option}</Text>
                        </View>
                    );
                })}
            </ScrollView>
        </View>
    );
};

export default VertScrollSelector;
