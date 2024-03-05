import { useRouter } from 'expo-router';
import { ReactElement } from 'react';
import { View } from 'react-native';

import s from './styles';
import next from '@/assets/buttons/forward_icon_dark.png';
import home from '@/assets/buttons/home_icon_dark.png';
import replay from '@/assets/buttons/replay_icon_dark.png';
import { useAppContext } from '@/contexts/appContext/AppContextProvider';
import { ScreenName } from '@/ts/enums/ScreenName';
import { NavButton } from '../NavButton';

export const GameOverNavButtons = (): ReactElement => {
    const router = useRouter();
    const { incrementGameLevel, resetGame, isGameInPlay } = useAppContext();

    const handleNavigation = (route: ScreenName, shouldProgress: boolean): void => {
        if (shouldProgress) {
            incrementGameLevel();
        }
        if (route === ScreenName.Greeting) {
            isGameInPlay.current = true;
        }
        resetGame();
        router.replace(route);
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
                onPress={(): void => handleNavigation(ScreenName.Greeting, false)}
                positionAndSize={s.nav_button_section_nav_button_pos}
                shape={s.nav_button_section_nav_button}
            />
            <NavButton
                icon={next}
                onPress={(): void => handleNavigation(ScreenName.Greeting, true)}
                positionAndSize={s.nav_button_section_nav_button_pos}
                shape={s.nav_button_section_nav_button}
            />
        </View>
    );
};
