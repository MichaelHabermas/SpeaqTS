import React from 'react';
import { View } from 'react-native';

import next from '../../assets/buttons/forward_icon_dark.png';
import home from '../../assets/buttons/home_icon_dark.png';
import replay from '../../assets/buttons/replay_icon_dark.png';
import { useAppContext } from '../../contexts/appContext/AppContextProvider';
import { IAppContext, ScreenName } from '../../contexts/appContext/IAppContext';
import { IScreenNavigationProps } from '../../screens/screenTypes';
import NavButton from '../NavButton';
import s from './styles';

const NavButtonSection = ({ navigation }: IScreenNavigationProps): JSX.Element => {
    const { increaseLevel }: IAppContext = useAppContext();

    const handleNavigation = (route: ScreenName, shouldProgress) => {
        if (shouldProgress) {
            increaseLevel();
        }
        navigation.navigate(route);
    };

    return (
        <View style={s.nav_button_section_container}>
            <NavButton
                icon={home}
                onPress={() => handleNavigation(ScreenName.Start, true)}
                positionAndSize={s.nav_button_section_nav_button_pos}
                shape={s.nav_button_section_nav_button}
            />
            <NavButton
                icon={replay}
                onPress={() => handleNavigation(ScreenName.GamePlay, false)}
                positionAndSize={s.nav_button_section_nav_button_pos}
                shape={s.nav_button_section_nav_button}
            />
            <NavButton
                icon={next}
                onPress={() => handleNavigation(ScreenName.GamePlay, true)}
                positionAndSize={s.nav_button_section_nav_button_pos}
                shape={s.nav_button_section_nav_button}
            />
        </View>
    );
};

export default NavButtonSection;
