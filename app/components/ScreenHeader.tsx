import React, { useContext } from 'react';
import { ImageSourcePropType, View } from 'react-native';

import AppContext from '../contexts/appContext/appContext';
import { IAppContext } from '../contexts/appContext/IAppContext';
import NavButton from './NavButton';
import Text, { FontEnum } from './Text';

interface IScreenHeader {
    navLeftIcon?: ImageSourcePropType;
    navRightIcon?: ImageSourcePropType;
    navLeft?: () => void;
    navRight?: () => void;
    showLeftButton?: boolean;
    showRightButton?: boolean;
    showTitle?: boolean;
    title?: string;
    titleOffset?: number;
}

const ScreenHeader = (props: IScreenHeader): JSX.Element => {
    const {
        navLeftIcon,
        navRightIcon,
        navLeft,
        navRight,
        showLeftButton = false,
        showRightButton = false,
        showTitle = false,
        title,
        titleOffset,
    } = props;

    const { styles } = useContext<IAppContext>(AppContext);

    return (
        <View style={styles.screenHeaderContainer}>
            {showTitle && (
                <Text style={[styles.headerText, { marginTop: titleOffset }]} fontFam={FontEnum.bowlby}>
                    {title}
                </Text>
            )}
            {showLeftButton && (
                <NavButton
                    icon={navLeftIcon}
                    onPress={navLeft}
                    positionAndSize={[styles.buttonPos, styles.leftButton]}
                />
            )}
            {showRightButton && (
                <NavButton
                    icon={navRightIcon}
                    onPress={navRight}
                    positionAndSize={[styles.buttonPos, styles.rightButton]}
                />
            )}
        </View>
    );
};

export default ScreenHeader;
