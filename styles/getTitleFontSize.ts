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
    let baseline = baseUnit * 4;
    const { German, Spanish, French, Italian, Russian } = Language;

    if ([German, Spanish, French, Italian, Russian].includes(userLanguage)) {
        baseline -= baseUnit;
    }

    if (deviceSize.isTablet) {
        baseline += baseUnit * 3;
    } else if (deviceSize.isSmallPhone) {
        baseline -= baseUnit;
    }

    return baseline;
};
