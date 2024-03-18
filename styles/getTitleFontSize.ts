import { Language } from '@/ts/enums/Language';
import { WINDOW_WIDTH } from '@/utils/constants';
import { PixelRatio } from 'react-native';

import { defaultTheme } from './themes';

const { baseUnit } = defaultTheme;

const fontScale = PixelRatio.getFontScale();
const getFontSize = (size: number): number => size / fontScale;

/**
 * dp or dip > Density-independent Pixels - an abstract unit that is based on the physical density of the screen.
 * These units are relative to a 160 dpi screen, so one dp is one pixel on a 160 dpi screen. The ratio of dp-to-pixel will change with the screen density, but not necessarily in direct proportion.
 * dp(123) converts 123px (px as in your mockup design) to dp.
 * Not for fonts (maybe)
 */
export const dp = (px: number): number => {
    return px / PixelRatio.get();
};

// for font size
export const sp = (px: number): number => {
    return px / (PixelRatio.getFontScale() * PixelRatio.get());
};

/**
 * TFontBase = 40
 * SM: TFontBase, line margin _, appWidth 360
 * M: TFontBase+10, line margin -12, appWidth 411 (Pixel 7 Pro), appWidth 414 (IPhone 11)
 * Tablet: _, line margin _, appWidth _
 */
export const getTitleFontSize = (userLanguage: Language): number => {
    let baseline = baseUnit * 3.25;

    if ([Language.German].includes(userLanguage)) {
        baseline -= baseUnit * 1.25;
    }
    if ([Language.French, Language.Italian, Language.Russian].includes(userLanguage)) {
        baseline -= baseUnit;
    }
    if ([Language.Spanish].includes(userLanguage)) {
        baseline -= baseUnit * 1.25;
    }

    if (WINDOW_WIDTH > 400) {
        baseline += 16;

        if ([Language.German, Language.French].includes(userLanguage)) {
            baseline -= 2;
        }

        if ([Language.Spanish].includes(userLanguage)) {
            baseline -= 10;
        }
    }

    return baseline;
};
