import React, { useContext } from 'react';
import { Image, ImageStyle, StyleProp, View } from 'react-native';

import AppContext from '../contexts/appContext/appContext';
import { IAppContext, ICharacter } from '../contexts/appContext/IAppContext';
import Text from './Text';

interface ISpeechBubble {
    character: ICharacter;
    text: string;
}

const SpeechBubble = (props: ISpeechBubble): JSX.Element => {
    const { styles } = useContext<IAppContext>(AppContext);
    const { character, text } = props;

    return (
        <View style={styles.speaker}>
            <Image style={styles.speakerImage as StyleProp<ImageStyle>} source={character.image} />
            <View style={styles.speakerTextContainer}>
                <Text style={styles.speakerText}>{text}</Text>
            </View>
        </View>
    );
};

export default SpeechBubble;
