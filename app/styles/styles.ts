import { osName } from 'expo-device';
import { ImageStyle, Platform, TextStyle, ViewStyle } from 'react-native';

import { defaultTheme } from './themes';

const { baseUnit, color } = defaultTheme;

export type StyleSheetTypes = ViewStyle | TextStyle | ImageStyle;

export enum OS {
    Android = 'android', // 'Android',
    iOS = 'ios', // 'iOS',
    Windows = 'Windows',
}

export const border: StyleSheetTypes = {
    borderStyle: 'solid',
    borderColor: color.red,
    borderWidth: 1,
};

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
    // top: 5,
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
    // backgroundColor: 'rgba(255, 255, 255 0)',
    elevation: 15,
    // overflow: 'visible',
};

export const baseWebShadow: StyleSheetTypes = {
    // TODO: Make web shadows
};

export const baseShadow = (): ViewStyle | ImageStyle => {
    console.log(Platform.OS);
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

// TODO: fix all these with Constants?
export const platformBottom: number = osName === OS.iOS ? -35 : 0;
