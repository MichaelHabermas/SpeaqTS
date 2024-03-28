import { WINDOW_WIDTH } from '@/utils/constants';
import { getResponsiveHeight, getResponsiveWidth, getTabletResize } from '@/utils/responsive';
import { ColorValue, ImageStyle, Platform, TextStyle, ViewStyle } from 'react-native';
import { defaultTheme } from './themes';

const { color } = defaultTheme;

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

export const fullSize: StyleSheetTypes = {
    height: '100%',
    width: '100%',
};

export const lockedOption: StyleSheetTypes = {
    position: 'absolute',
    backgroundColor: color.black,
    opacity: 0.3,
    alignSelf: 'center',
    top: 0,
    bottom: 0,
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

// TODO: fix all these with: const insets = useSafeAreaInsets(), pass as a param
export const platformBottom: number = Platform.OS === OS.iOS ? -35 : 0;

export const selectionContainer: StyleSheetTypes = {
    alignItems: 'center',
    height: getResponsiveHeight(70),
    marginBottom: platformBottom,
    width: '100%',
};

export const cardGap: number = getResponsiveWidth(1);

export const optionsGap: number = getResponsiveWidth(2);

export const cardAspectRatio: number = 3 / 4;

export const usableScreenWidth = WINDOW_WIDTH - getTabletResize(40, 20);

const MIN_NAV_BTN_SIZE = 50;
const MAX_NAV_BTN_SIZE = getTabletResize(100, 80);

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
