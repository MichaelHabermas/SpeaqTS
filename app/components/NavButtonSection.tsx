import React, { useContext } from 'react';
import { View } from 'react-native';

import next from '../assets/buttons/forward_icon_dark.png';
import home from '../assets/buttons/home_icon_dark.png';
import replay from '../assets/buttons/replay_icon_dark.png';
import AppContext from '../contexts/appContext/appContext';
import { IAppContext, ScreenName } from '../contexts/appContext/IAppContext';
import { IScreenNavigationProps } from '../screens/screenTypes';
import NavButton from './NavButton';

const NavButtonSection = ({ navigation }: IScreenNavigationProps): JSX.Element => {
    const { styles, increaseLevel } = useContext<IAppContext>(AppContext);

    const handleNavigation = (route: ScreenName, shouldProgress) => {
        if (shouldProgress) {
            increaseLevel();
            console.log('FIX ME');
        }
        navigation.navigate(route);
    };

    return (
        <View style={styles.navButtonSectionContainer}>
            <View style={styles.navButtonSectionButtonsContainer}>
                <NavButton
                    icon={home}
                    onPress={() => handleNavigation(ScreenName.Start, true)}
                    positionAndSize={styles.navButtonSectionNavButtonPos}
                    shape={styles.navButtonSectionNavButton}
                />
                <NavButton
                    icon={replay}
                    onPress={() => handleNavigation(ScreenName.GamePlay, false)}
                    positionAndSize={styles.navButtonSectionNavButtonPos}
                    shape={styles.navButtonSectionNavButton}
                />
                <NavButton
                    icon={next}
                    onPress={() => handleNavigation(ScreenName.GamePlay, true)}
                    // GamePlay
                    positionAndSize={styles.navButtonSectionNavButtonPos}
                    shape={styles.navButtonSectionNavButton}
                />
            </View>
        </View>
    );
};

export default NavButtonSection;
