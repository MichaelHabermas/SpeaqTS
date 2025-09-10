import { useNavigationContext } from '@/src/contexts/navigationContext/NavigationContextProvider';
import { ReactElement } from 'react';
import { StyleSheet, View } from 'react-native';
import next from '@/src/assets/buttons/forward_icon_dark.png';
import home from '@/src/assets/buttons/home_icon_dark.png';
import replay from '@/src/assets/buttons/replay_icon_dark.png';
import { useAppContext } from '@/src/contexts/appContext/AppContextProvider';
import { ScreenName } from '@/src/ts/enums/ScreenName';
import { NavButton } from '../../buttons/NavButton';
import { baseShadow } from '@/src/styles/styles';
import { getTabletResize } from '@/src/utils/responsive';

export const GameOverNavButtons = (): ReactElement => {
  const { incrementGameLevel } = useAppContext();
  const { handleNavigate, dismissTo } = useNavigationContext();

  const handleNavigation = (route: ScreenName, shouldProgress: boolean): void => {
    if (shouldProgress) {
      incrementGameLevel();
    }
    handleNavigate(route);
  };

  const handleDismissTo = (route: ScreenName, shouldProgress: boolean = true): void => {
    if (shouldProgress) {
      incrementGameLevel();
    }
    dismissTo(route);
  };

  return (
    <View style={s.c}>
      <NavButton icon={home} onPress={(): void => handleDismissTo(ScreenName.Start)} positionAndSize={s.button_pos} />
      <NavButton icon={replay} onPress={(): void => handleNavigation(ScreenName.Greeting, false)} positionAndSize={s.button_pos} />
      <NavButton icon={next} onPress={(): void => handleDismissTo(ScreenName.Greeting)} positionAndSize={s.button_pos} />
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
