import { ColorValue } from 'react-native';

import { palette } from './palette';

type Color = Record<string, ColorValue>;

interface ISize {
    S: number;
    M: number;
    L: number;
    XL: number;
}

export interface ITheme {
    color: Color;
    gradients: Record<string, string[]>;
    baseUnit: number;
    spacing: ISize;
    font: ISize;
}

const baseUnit = 10;

// TODO: update this
const defaultTheme: ITheme = {
    color: {
        black: palette.black,
        black_transparent: palette.black_transparent,
        white: palette.white,
        light_blue: palette.light_blue,
        dodger_blue: palette.dodger_blue,
        shocking_pink: palette.shocking_pink,
        gold: palette.gold,
        paris_daisy_yellow: palette.paris_daisy_yellow,
        gorse: palette.gorse,
        Elphaba_green: palette.Elphaba_green,
        red: palette.red,
    },
    gradients: {
        // needs to be cst as string[] for the Linear Gradient module
        main_button_gradient: [palette.paris_daisy_yellow, palette.Elphaba_green] as string[],
    },
    baseUnit: baseUnit,
    spacing: {
        S: baseUnit * 1.5, // currently unused, need?
        M: baseUnit * 2,
        L: baseUnit * 3, // currently unused, need?
        XL: baseUnit * 5,
    },
    font: {
        S: baseUnit * 1.5, // currently unused, need?
        M: baseUnit * 2, // currently unused, need?
        L: baseUnit * 3,
        XL: baseUnit * 5,
    },
};

// this can be modified to include more themes in the future
export const useTheme = (): ITheme => defaultTheme;
