import { useRouter } from 'expo-router';
import { ReactElement } from 'react';
import { StyleSheet, View } from 'react-native';
import next from '@/assets/buttons/forward_icon_dark.png';
import home from '@/assets/buttons/home_icon_dark.png';
import replay from '@/assets/buttons/replay_icon_dark.png';
import { useAppContext } from '@/contexts/appContext/AppContextProvider';
import { ScreenName } from '@/ts/enums/ScreenName';
import { NavButton } from '../../buttons/NavButton';
import { baseShadow, border } from '@/styles/styles';
import { getTabletResize } from '@/utils/responsive';

export const GameOverNavButtons = (): ReactElement => {
    const router = useRouter();
    const { incrementGameLevel } = useAppContext();

    const handleNavigation = (route: ScreenName, shouldProgress: boolean): void => {
        if (shouldProgress) {
            incrementGameLevel();
        }
        router.replace(route);
    };

    return (
        <View style={s.c}>
            <NavButton
                icon={home}
                onPress={(): void => handleNavigation(ScreenName.Start, true)}
                positionAndSize={s.button_pos}
            />
            <NavButton
                icon={replay}
                onPress={(): void => handleNavigation(ScreenName.Greeting, false)}
                positionAndSize={s.button_pos}
            />
            <NavButton
                icon={next}
                onPress={(): void => handleNavigation(ScreenName.Greeting, true)}
                positionAndSize={s.button_pos}
            />
        </View>
    );
};

const buttonSize = getTabletResize(100, 90);

const s = StyleSheet.create({
    button_pos: {
        ...baseShadow(),
        height: buttonSize,
        width: buttonSize,
    },
    c: {
        alignItems: 'center',
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'space-evenly',
        width: '100%',
    },
});
