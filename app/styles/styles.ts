import { ImageStyle, Platform, TextStyle, ViewStyle } from 'react-native';

import { defaultTheme } from './themes';

export type StyleSheetTypes = ViewStyle | TextStyle | ImageStyle;

const { baseUnit, color } = defaultTheme;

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
};

export const baseShadow: StyleSheetTypes = {
    // backgroundColor: 'rgba(255, 255, 255 0)', // needed for shadow Android
    // elevation: 15, // shadow for Android, this needs help
    overflow: 'visible', // needed for shadow Android
    shadowColor: color.black, // shadow for iOS
    shadowOffset: {
        // shadow for iOS
        width: 4,
        height: 4,
    },
    shadowOpacity: 0.2, // shadow for iOS
    shadowRadius: 3, // shadow for iOS
};

export const iOSShadow = (): ViewStyle | ImageStyle | null => (Platform.OS === 'ios' ? baseShadow : null);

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
export const platformBottom: number = Platform.OS === 'ios' ? -35 : 0;
