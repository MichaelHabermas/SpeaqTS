import { ReactElement } from 'react';
import { View } from 'react-native';

import s from './styles';
import next from '../../assets/buttons/forward_icon_dark.png';
import home from '../../assets/buttons/home_icon_dark.png';
import replay from '../../assets/buttons/replay_icon_dark.png';
import { useAppContext } from '../../contexts/appContext/AppContextProvider';
import { IScreenNavigationProps } from '../../navigation/navigationTypes';
import { ScreenName } from '../../ts/enums/ScreenName';
import { NavButton } from '../NavButton';

export const GameOverNavButtons = ({ navigation }: IScreenNavigationProps): ReactElement => {
    const { incrementGameLevel, resetGame, isGameInPlay } = useAppContext();

    const handleNavigation = (route: ScreenName, shouldProgress: boolean): void => {
        if (shouldProgress) {
            incrementGameLevel();
        }
        if (route === ScreenName.GamePlay) {
            isGameInPlay.current = true;
        }
        resetGame();
        navigation.navigate(route);
    };

    return (
        <View style={s.nav_button_section_container}>
            <NavButton
                icon={home}
                onPress={(): void => handleNavigation(ScreenName.Start, true)}
                positionAndSize={s.nav_button_section_nav_button_pos}
                shape={s.nav_button_section_nav_button}
            />
            <NavButton
                icon={replay}
                onPress={(): void => handleNavigation(ScreenName.GamePlay, false)}
                positionAndSize={s.nav_button_section_nav_button_pos}
                shape={s.nav_button_section_nav_button}
            />
            <NavButton
                icon={next}
                onPress={(): void => handleNavigation(ScreenName.GamePlay, true)}
                positionAndSize={s.nav_button_section_nav_button_pos}
                shape={s.nav_button_section_nav_button}
            />
        </View>
    );
};
