import React, { useContext } from 'react';
import { Image, ImageStyle, Pressable, StyleProp, View } from 'react-native';

import { assets } from '../assets';
import Text, { Font } from '../components/Text';
import AppContext from '../contexts/appContext/appContext';
import { IAppContext } from '../contexts/appContext/IAppContext';
import { StyleSheetTypes } from '../styles/config/styles';

interface IMenuButton {
    chosen: boolean;
    onPress: () => void;
    title: string;
    style?: StyleSheetTypes;
}

const MenuButton = (props: IMenuButton): JSX.Element => {
    // TODO: use style...? (it is being passed in...)
    const { chosen, onPress, title, style } = props;
    const { styles } = useContext<IAppContext>(AppContext);

    return (
        <Pressable onPress={onPress}>
            <View style={styles.menuButtonContainer}>
                {chosen && <Image style={styles.club as StyleProp<ImageStyle>} source={assets.menuAssets.orangeClub} />}
                <Text style={styles.selectionItem} fontFam={Font.bowlby}>
                    {title}
                </Text>
            </View>
        </Pressable>
    );
};

export default MenuButton;
