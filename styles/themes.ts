import { ColorValue } from 'react-native';

import { palette } from './palette';

type Color = Record<string, ColorValue>;

interface ISize {
    XS: number;
    S: number;
    M: number;
    L: number;
    XL: number;
    XXL: number;
}

const baseUnit = 12;

export interface ITheme {
    color: Color;
    gradients: Record<string, string[]>;
    baseUnit: typeof baseUnit;
    spacing: ISize;
    font: ISize;
}

const baseSizes: ISize = {
    XS: baseUnit,
    S: baseUnit * 1.5,
    M: baseUnit * 2,
    L: baseUnit * 3,
    XL: baseUnit * 3.5,
    XXL: baseUnit * 5,
};

export const defaultTheme: ITheme = {
    color: {
        black: palette.black,
        black_transparent: palette.black_transparent,
        white: palette.white,
        light_blue: palette.light_blue,
        dodger_blue: palette.dodger_blue,
        max_blue: palette.max_blue,
        pink: palette.shocking_pink,
        gold: palette.gold,
        yellow: palette.paris_daisy_yellow,
        gorse: palette.gorse,
        green: palette.elphaba_green,
        red: palette.red,
    },
    gradients: {
        // needs to be cst as string[] for the Linear Gradient module
        main_button_gradient: [palette.paris_daisy_yellow, palette.elphaba_green] as string[],
    },
    baseUnit,
    spacing: { ...baseSizes },
    font: { ...baseSizes },
} as const;

// this can be modified to include more themes in the future
export const useTheme = (): ITheme => defaultTheme;
