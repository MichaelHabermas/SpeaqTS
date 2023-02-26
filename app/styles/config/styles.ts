// import Constants from 'expo-constants';
import { ImageStyle, Platform, TextStyle, ViewStyle } from 'react-native';

import { ITheme, useTheme } from './themes';
// import { startScreen, gameOverScreen, gamePlayScreen } from '../screenStyles';

export type StyleSheetTypes = ViewStyle | TextStyle | ImageStyle;
// export interface IStyles extends Record<string, StyleSheetTypes>{}

const theme: ITheme = useTheme();
const { baseUnit, color } = theme;

export const border: StyleSheetTypes = {
    borderStyle: 'solid',
    borderColor: 'red',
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
    marginBottom: baseUnit,
    width: '100%',
};
// TODO: fix all these with Constants
export const platformBottom: number = Platform.OS === 'ios' ? -35 : 0;
