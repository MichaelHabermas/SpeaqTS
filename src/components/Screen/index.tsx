import { WINDOW_WIDTH } from '@/src/utils/constants';
import { ScreenHeaderButtons } from '@/src/components/buttons/ScreenHeaderButtons';
import { PropsWithChildren, ReactElement } from 'react';
import { ImageBackground, ImageSourcePropType, Platform, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { assets } from '@/src/assets';
import { flexCentered, OS } from '@/src/styles/styles';

export interface INavButtonProps {
  navLeft?: undefined | (() => void);
  navLeftIcon?: undefined | ImageSourcePropType;
  navRight?: undefined | (() => void);
  navRightIcon?: undefined | ImageSourcePropType;
}

interface IScreenProps extends PropsWithChildren {
  darkScreen?: boolean;
  navButtonProps: INavButtonProps;
}

export const Screen = (props: IScreenProps): ReactElement => {
  const { children, navButtonProps, darkScreen = false } = props;

  const screen: ReactElement = (
    <SafeAreaView>
      <View style={s.shell}>
        <ScreenHeaderButtons navButtonProps={navButtonProps} />
        <View style={s.view}>{children}</View>
      </View>
    </SafeAreaView>
  );

  const backgroundScreen: ReactElement = darkScreen ? (
    <ImageBackground source={assets.menuAssets.screenBGOverlay} style={s.background}>
      {screen}
    </ImageBackground>
  ) : (
    screen
  );

  return (
    <ImageBackground source={assets.menuAssets.screenBG} style={s.background}>
      {backgroundScreen}
    </ImageBackground>
  );
};

const s = StyleSheet.create({
  background: {
    ...flexCentered,
    width: '100%',
  },
  shell: {
    paddingTop: Platform.OS === OS.iOS ? 0 : 10,
  },
  view: {
    flex: 1,
    // width: usableScreenWidth,
    width: WINDOW_WIDTH,
  },
});
