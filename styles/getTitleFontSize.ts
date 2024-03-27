import { Language } from '@/ts/enums/Language';
import { WINDOW_WIDTH } from '@/utils/constants';
import { deviceSize } from '@/utils/responsive';
import { defaultTheme } from './themes';

const { baseUnit } = defaultTheme;

export const getResponsiveFontSize = (fontSizeMultiplier: number = 2, scaleFactor: number = 0.3): number => {
    // Adjust the baseFontSize and scaleFactor as needed
    const scaled = (WINDOW_WIDTH - 320) * scaleFactor;
    const adjustedFontSize = baseUnit * fontSizeMultiplier;

    return adjustedFontSize + scaled;
};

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

    if (deviceSize.isTablet) {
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
