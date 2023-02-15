import React, { useContext } from 'react';
import { Image, ImageStyle, Pressable, StyleProp, View } from 'react-native';

import { assets } from '../assets';
import Text, { FontEnum } from '../components/Text';
import AppContext from '../contexts/appContext/appContext';
import { IAppContext } from '../contexts/appContext/IAppContext';

interface IMenuButton {
    chosen: boolean;
    onPress: () => void;
    title: string;
}

const MenuButton = (props: IMenuButton): JSX.Element => {
    const { chosen, onPress, title } = props;
    const { styles } = useContext<IAppContext>(AppContext);

    return (
        <Pressable onPress={onPress}>
            <View style={styles.menuButtonContainer}>
                {chosen && <Image style={styles.club as StyleProp<ImageStyle>} source={assets.menuAssets.orangeClub} />}
                <Text style={styles.selectionItem} fontFam={FontEnum.bowlby}>
                    {title}
                </Text>
            </View>
        </Pressable>
    );
};

export default MenuButton;
