import { ReactElement, useEffect, useRef } from 'react';
import { View, StyleSheet, ImageBackground, Animated, Easing } from 'react-native';
import { assets } from '@/src/assets';
import { AppText, FontEnum } from '../AppText';
import { defaultTheme } from '@/src/styles/themes';
import { getTitleFontSize } from '@/src/styles/getTitleFontSize';
import { useAppContext } from '@/src/contexts/appContext/AppContextProvider';
import { getTabletResize } from '@/src/utils/responsive';
import { Language } from '@/src/ts/enums/Language';

const { color } = defaultTheme;

export const AppLoading = (): ReactElement => {
  const { userProfile } = useAppContext();

  // Animation values
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;
  const rotateAnim = useRef(new Animated.Value(0)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const starAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Initial fade in and scale up
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 800,
        easing: Easing.out(Easing.back(1.2)),
        useNativeDriver: true,
      }),
    ]).start();

    // Continuous rotation for loading indicator
    const rotateAnimation = Animated.loop(
      Animated.timing(rotateAnim, {
        toValue: 1,
        duration: 2000,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    );

    // Pulse animation for the logo
    const pulseAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.1,
          duration: 1000,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1000,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ]),
    );

    // Star twinkle animation
    const starAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(starAnim, {
          toValue: 1,
          duration: 1500,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(starAnim, {
          toValue: 0,
          duration: 1500,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ]),
    );

    rotateAnimation.start();
    pulseAnimation.start();
    starAnimation.start();

    return () => {
      rotateAnimation.stop();
      pulseAnimation.stop();
      starAnimation.stop();
    };
  }, []);

  const rotate = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  const starOpacity = starAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.3, 1],
  });

  const titleFontSize = getTitleFontSize(userProfile?.userLanguage ?? Language.English);

  return (
    <View style={s.container} accessibilityLabel='Loading'>
      <ImageBackground source={assets.menuAssets.loadingBackground} style={s.background}>
        <Animated.View
          style={[
            s.content,
            {
              opacity: fadeAnim,
              transform: [{ scale: scaleAnim }],
            },
          ]}
        >
          {/* Main Logo with Pulse Animation */}
          <Animated.View
            style={[
              s.logoContainer,
              {
                transform: [{ scale: pulseAnim }],
              },
            ]}
          >
            <ImageBackground source={assets.menuAssets.speaqLogo} style={s.logo} />
          </Animated.View>

          {/* Animated Stars */}
          <View style={s.starsContainer}>
            <Animated.View
              style={[
                s.star,
                s.star1,
                {
                  opacity: starOpacity,
                  transform: [{ rotate: '0deg' }],
                },
              ]}
            >
              <ImageBackground source={assets.menuAssets.star} style={s.starImage} />
            </Animated.View>
            <Animated.View
              style={[
                s.star,
                s.star2,
                {
                  opacity: starOpacity,
                  transform: [{ rotate: '120deg' }],
                },
              ]}
            >
              <ImageBackground source={assets.menuAssets.star} style={s.starImage} />
            </Animated.View>
            <Animated.View
              style={[
                s.star,
                s.star3,
                {
                  opacity: starOpacity,
                  transform: [{ rotate: '240deg' }],
                },
              ]}
            >
              <ImageBackground source={assets.menuAssets.star} style={s.starImage} />
            </Animated.View>
          </View>

          {/* Loading Text */}
          <View style={s.textContainer}>
            <AppText style={s.loadingText} fontFam={FontEnum.bowlby} fontSize={titleFontSize * 0.6}>
              Loading...
            </AppText>

            {/* Animated Loading Dots */}
            <View style={s.dotsContainer}>
              <Animated.View
                style={[
                  s.dot,
                  s.dot1,
                  {
                    opacity: starOpacity,
                  },
                ]}
              />
              <Animated.View
                style={[
                  s.dot,
                  s.dot2,
                  {
                    opacity: starOpacity,
                  },
                ]}
              />
              <Animated.View
                style={[
                  s.dot,
                  s.dot3,
                  {
                    opacity: starOpacity,
                  },
                ]}
              />
            </View>
          </View>

          {/* Rotating Loading Indicator */}
          <Animated.View
            style={[
              s.loadingIndicator,
              {
                transform: [{ rotate }],
              },
            ]}
          >
            <View style={s.indicatorRing} />
            <View style={s.indicatorRing2} />
          </Animated.View>
        </Animated.View>
      </ImageBackground>
    </View>
  );
};

const s = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: color.black,
  },
  background: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    height: '100%',
  },
  logoContainer: {
    marginBottom: getTabletResize(40, 20),
    shadowColor: color.gold,
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.8,
    shadowRadius: 20,
    elevation: 20,
  },
  logo: {
    width: getTabletResize(200, 120),
    height: getTabletResize(200, 120),
    resizeMode: 'contain',
  },
  starsContainer: {
    position: 'absolute',
    width: getTabletResize(300, 200),
    height: getTabletResize(300, 200),
    justifyContent: 'center',
    alignItems: 'center',
  },
  star: {
    position: 'absolute',
    width: getTabletResize(40, 25),
    height: getTabletResize(40, 25),
  },
  star1: {
    top: 0,
  },
  star2: {
    right: 0,
    top: '50%',
    marginTop: getTabletResize(-20, -12),
  },
  star3: {
    bottom: 0,
    left: '50%',
    marginLeft: getTabletResize(-20, -12),
  },
  starImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
  },
  textContainer: {
    alignItems: 'center',
    marginTop: getTabletResize(60, 30),
  },
  loadingText: {
    color: color.gold,
    textShadowColor: color.black,
    textShadowOffset: {
      width: 2,
      height: 2,
    },
    textShadowRadius: 8,
    marginBottom: getTabletResize(20, 10),
  },
  dotsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dot: {
    width: getTabletResize(12, 8),
    height: getTabletResize(12, 8),
    borderRadius: getTabletResize(6, 4),
    backgroundColor: color.gold,
    marginHorizontal: getTabletResize(4, 2),
    shadowColor: color.gold,
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.8,
    shadowRadius: 4,
    elevation: 4,
  },
  dot1: {
    // First dot - no additional styling
  },
  dot2: {
    // Second dot - no additional styling
  },
  dot3: {
    // Third dot - no additional styling
  },
  loadingIndicator: {
    position: 'absolute',
    bottom: getTabletResize(100, 60),
    width: getTabletResize(60, 40),
    height: getTabletResize(60, 40),
    justifyContent: 'center',
    alignItems: 'center',
  },
  indicatorRing: {
    position: 'absolute',
    width: getTabletResize(60, 40),
    height: getTabletResize(60, 40),
    borderRadius: getTabletResize(30, 20),
    borderWidth: getTabletResize(3, 2),
    borderColor: color.light_blue,
    borderTopColor: 'transparent',
  },
  indicatorRing2: {
    position: 'absolute',
    width: getTabletResize(40, 25),
    height: getTabletResize(40, 25),
    borderRadius: getTabletResize(20, 12),
    borderWidth: getTabletResize(2, 1),
    borderColor: color.gold,
    borderBottomColor: 'transparent',
  },
});
