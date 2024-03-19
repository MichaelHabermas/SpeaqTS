import { Language } from '@/ts/enums/Language';
import { WINDOW_WIDTH } from '@/utils/constants';
import { defaultTheme } from './themes';

const { baseUnit } = defaultTheme;

// export const getResponsiveFontSize = (fontSizeMultiplier = 2, minWidth = 300, maxWidth = 800): number => {
//     const scaleFactor = (WINDOW_WIDTH - minWidth) / (maxWidth - minWidth); // Linear scaling
//     const baseFontSize = baseUnit * fontSizeMultiplier;
//     const minFontSize = baseUnit * 2;
//     console.log(WINDOW_WIDTH, scaleFactor, Math.min(Math.max(baseFontSize * scaleFactor, minFontSize), baseFontSize));
//     // Ensure a minimum font size to avoid extremely small text
//     return Math.min(Math.max(baseFontSize * scaleFactor, minFontSize), baseFontSize);
//
//     // return Math.max(baseFontSize * scaleFactor, minFontSize);
// };
export const getResponsiveFontSize = (fontSizeMultiplier: number = 2, scaleFactor: number = 0.3): number => {
    // Adjust the baseFontSize and scaleFactor as needed
    const scaled = (WINDOW_WIDTH - 320) * scaleFactor;
    const adjustedFontSize = baseUnit * fontSizeMultiplier;
    console.log(WINDOW_WIDTH, scaleFactor, scaled, adjustedFontSize);
    return adjustedFontSize + scaled;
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
