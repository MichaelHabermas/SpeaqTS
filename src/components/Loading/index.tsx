import { Image, ImageBackground, StyleSheet, View } from 'react-native';
import { AppText, FontEnum } from '../AppText';
import { assets } from '@/src/assets';
import { defaultTheme } from '@/src/styles/themes';
import { flexCentered, fullSize } from '@/src/styles/styles';
import { getTabletResize } from '@/src/utils/responsive';

const { color } = defaultTheme;

export const Loading = () => {
  return (
    <ImageBackground source={assets.menuAssets.loadingBackground} style={s.container}>
      <View style={s.content}>
        {/* Main Logo */}
        <Image source={assets.menuAssets.speaqLogo} style={s.logo} resizeMode='contain' />

        {/* Star Field Background */}
        <Image source={assets.menuAssets.starField} style={s.starField} resizeMode='cover' />

        {/* Central Star Socket */}
        <View style={s.starContainer}>
          <Image source={assets.menuAssets.starSocket} style={s.starSocket} resizeMode='contain' />
          <Image source={assets.menuAssets.star} style={s.star} resizeMode='contain' />
        </View>

        {/* Loading Text */}
        <View style={s.textContainer}>
          <AppText fontFam={FontEnum.bowlby} fontSize={getTabletResize(32, 24)} style={s.loadingText}>
            Loading...
          </AppText>
          <AppText fontFam={FontEnum.alfa} fontSize={getTabletResize(18, 14)} style={s.subText}>
            Preparing your adventure
          </AppText>
        </View>

        {/* Character Icons */}
        <View style={s.characterContainer}>
          <Image source={assets.chars.icons.andrea} style={s.characterIcon} resizeMode='contain' />
          <Image source={assets.chars.icons.jessica} style={s.characterIcon} resizeMode='contain' />
          <Image source={assets.chars.icons.sasha} style={s.characterIcon} resizeMode='contain' />
          <Image source={assets.chars.icons.steven} style={s.characterIcon} resizeMode='contain' />
          <Image source={assets.chars.icons.toby} style={s.characterIcon} resizeMode='contain' />
        </View>

        {/* Decorative Elements */}
        <View style={s.decorativeContainer}>
          <View style={[s.decorativeDot, { backgroundColor: color.gold }]} />
          <View style={[s.decorativeDot, { backgroundColor: color.light_blue }]} />
          <View style={[s.decorativeDot, { backgroundColor: color.pink }]} />
          <View style={[s.decorativeDot, { backgroundColor: color.green }]} />
        </View>
      </View>
    </ImageBackground>
  );
};

const s = StyleSheet.create({
  container: {
    ...fullSize,
    ...flexCentered,
  },
  content: {
    ...flexCentered,
    width: '100%',
    height: '100%',
    position: 'relative',
  },
  logo: {
    width: getTabletResize(200, 150),
    height: getTabletResize(80, 60),
    marginBottom: getTabletResize(40, 20),
    zIndex: 3,
  },
  starField: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    opacity: 0.3,
    zIndex: 1,
  },
  starContainer: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: getTabletResize(30, 20),
    zIndex: 2,
  },
  starSocket: {
    width: getTabletResize(120, 80),
    height: getTabletResize(120, 80),
  },
  star: {
    position: 'absolute',
    width: getTabletResize(80, 60),
    height: getTabletResize(80, 60),
  },
  textContainer: {
    alignItems: 'center',
    marginVertical: getTabletResize(20, 15),
    zIndex: 3,
  },
  loadingText: {
    color: color.gold,
    marginBottom: getTabletResize(8, 4),
  },
  subText: {
    color: color.white,
    opacity: 0.8,
  },
  characterContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: getTabletResize(30, 20),
    gap: getTabletResize(8, 4),
    zIndex: 3,
  },
  characterIcon: {
    width: getTabletResize(40, 30),
    height: getTabletResize(40, 30),
    opacity: 0.7,
  },
  decorativeContainer: {
    position: 'absolute',
    bottom: getTabletResize(60, 40),
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: getTabletResize(12, 8),
    zIndex: 3,
  },
  decorativeDot: {
    width: getTabletResize(12, 8),
    height: getTabletResize(12, 8),
    borderRadius: getTabletResize(6, 4),
    opacity: 0.6,
  },
});
