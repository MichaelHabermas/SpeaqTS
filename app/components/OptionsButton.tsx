import React, { useContext } from 'react';
import { Pressable, View } from 'react-native';

import Text, { FontEnum } from '../components/Text';
import AppContext from '../contexts/appContext/appContext';
import { IAppContext } from '../contexts/appContext/IAppContext';
import { StyleSheetTypes } from '../styles/config/styles';

interface IOptionsButton {
    isSelected?: boolean;
    onPress: () => void;
    btnText: string;
    style?: StyleSheetTypes;
}

const OptionsButton = (props: IOptionsButton): JSX.Element => {
    const { isSelected = false, onPress, style, btnText = 'TEST' } = props;
    const { styles } = useContext<IAppContext>(AppContext);

    return (
        <>
            <Pressable onPress={onPress}>
                <View style={[styles.optionsButtonContainer, style]}>
                    <Text fontFam={FontEnum.alfa} style={styles.optionsButtonText}>
                        {btnText}
                    </Text>
                    {isSelected && (
                        <View style={[styles.optionsButtonContainer, styles.optionsButtonSelectedContainer, style]}>
                            <Text fontFam={FontEnum.alfa} style={styles.optionsButtonText}>
                                {btnText}
                            </Text>
                        </View>
                    )}
                </View>
            </Pressable>
        </>
    );
};

export default OptionsButton;
