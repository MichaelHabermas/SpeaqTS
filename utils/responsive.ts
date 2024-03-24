import { WINDOW_HEIGHT, WINDOW_WIDTH } from '@/utils/constants';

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
