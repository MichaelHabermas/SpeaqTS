import { Language } from '@/ts/enums/Language';
import { WINDOW_HEIGHT, WINDOW_WIDTH } from '@/utils/constants';
import { defaultTheme } from '@/styles/themes';

const { baseUnit, font } = defaultTheme;

export const deviceSize = {
    isSmallPhone: WINDOW_WIDTH < 350,
    isMedPhone: WINDOW_WIDTH >= 350 && WINDOW_WIDTH < 475,
    isTablet: WINDOW_WIDTH >= 475,
};

const isValidPercentValue = (val: number): boolean => {
    return val > 0 || val <= 100;
};

export const getResponsiveHeight = (percentOfScreenHeight: number): number => {
    if (isValidPercentValue(percentOfScreenHeight)) {
        return (percentOfScreenHeight / 100) * WINDOW_HEIGHT;
    }
    throw new Error('Invalid Percentage input.');
};

export const getResponsiveWidth = (percentOfScreenWidth: number): number => {
    if (isValidPercentValue(percentOfScreenWidth)) {
        return (percentOfScreenWidth / 100) * WINDOW_WIDTH;
    }
    throw new Error('Invalid Percentage input.');
};

export const bubbleTextFontSize = (): number => {
    if (deviceSize.isTablet) {
        return baseUnit * 3;
    } else if (deviceSize.isMedPhone) {
        return baseUnit * 1.8;
    } else if (deviceSize.isSmallPhone) {
        return baseUnit * 1.6;
    } else {
        return baseUnit * 1.6;
    }
};

export const getTabletResize = (tabletSize: number, otherSize: number): number => {
    return deviceSize.isTablet ? tabletSize : otherSize;
};

export const fontLangAdjust = (size: number, userLanguage: Language): number => {
    const { German, Spanish, Italian, Russian } = Language;
    return size - ([German, Spanish, Italian, Russian].includes(userLanguage) ? 10 : 0);
};

export const getTabletResizeUnit = (tabletSize: number, otherSize: number): number => {
    return baseUnit * (deviceSize.isTablet ? tabletSize : otherSize);
};

const multiplier: number = getTabletResize(0.05, 0.2);
export const getLineHeight = (fontSize: number): number => fontSize * multiplier + fontSize;

export const menuOptionsLabelFontSize = getTabletResize(font.XXL, font.L);
