import { WINDOW_WIDTH } from '@/utils/constants';
import { deviceSize, getResponsiveHeight, getResponsiveWidth } from '@/utils/responsive';
import { ColorValue, ImageStyle, Platform, TextStyle, ViewStyle } from 'react-native';
import { defaultTheme } from './themes';

const { baseUnit, color, font } = defaultTheme;

export type StyleSheetTypes = ViewStyle | TextStyle | ImageStyle;

export enum OS {
    Android = 'android',
    iOS = 'ios',
    Windows = 'Windows',
}

export const border = (bColor: ColorValue = color.red, width: number = 1): StyleSheetTypes => ({
    borderStyle: 'solid',
    borderColor: bColor,
    borderWidth: width,
});

export const centered: StyleSheetTypes = {
    alignItems: 'center',
    justifyContent: 'center',
};

export const flexCentered: StyleSheetTypes = {
    ...centered,
    flex: 1,
};

export const usableScreenWidth = WINDOW_WIDTH - (deviceSize.isTablet ? 40 : 20);

export const fullSize: StyleSheetTypes = {
    height: '100%',
    width: '100%',
};

export const lockedOption: StyleSheetTypes = {
    position: 'absolute',
    backgroundColor: color.black,
    opacity: 0.3,
    alignSelf: 'center',
};

export const baseShadowStyleIOS: StyleSheetTypes = {
    shadowColor: color.black,
    shadowOffset: {
        width: 4,
        height: 4,
    },
    shadowOpacity: 0.2,
    shadowRadius: 3,
};

export const baseShadowStyleAndroid: StyleSheetTypes = {
    elevation: 15,
};

export const baseWebShadow: StyleSheetTypes = {
    // TODO: Make web shadows
};

export const baseShadow = (): ViewStyle | ImageStyle => {
    if (Platform.OS === OS.iOS) {
        return baseShadowStyleIOS;
    } else if (Platform.OS === OS.Android) {
        return baseShadowStyleAndroid;
    }
    // else if (osName === OS.Windows) {
    //     return baseWebShadow;
    // }
    return {};
};

export const transparentTextShadow: StyleSheetTypes = {
    textShadowColor: color.black_transparent,
    textShadowOffset: {
        height: 0,
        width: 0,
    },
    textShadowRadius: 0,
};

export const baseContainer: StyleSheetTypes = {
    borderRadius: 15,
    height: 70,
    justifyContent: 'center',
    marginBottom: baseUnit, // TODO: remove all margins
    width: '100%',
};

export const biggerThan = (breakPoint: number, smallerSize: number = font.M, biggerSize: number = font.L): number =>
    WINDOW_WIDTH > breakPoint ? biggerSize : smallerSize;

// TODO: fix all these with Constants?
export const platformBottom: number = Platform.OS === OS.iOS ? -35 : 0;

export const selectionContainer: StyleSheetTypes = {
    alignItems: 'center',
    height: getResponsiveHeight(deviceSize.isTablet ? 70 : 65),
    marginBottom: platformBottom,
    width: '100%',
};

export const cardGap: number = getResponsiveWidth(1);

export const optionsGap: number = getResponsiveWidth(2);

export const cardAspectRatio: number = 3 / 4;

const MIN_NAV_BTN_SIZE = 50;
const MAX_NAV_BTN_SIZE = deviceSize.isTablet ? 100 : 80;

const getMaxNavBtnSize = (): number => {
    const fifthWidth = getResponsiveWidth(16);
    if (fifthWidth < MIN_NAV_BTN_SIZE) {
        return MIN_NAV_BTN_SIZE;
    }
    if (fifthWidth > MAX_NAV_BTN_SIZE) {
        return MAX_NAV_BTN_SIZE;
    }
    return fifthWidth;
};

export const maxNavBtnSize = getMaxNavBtnSize();
