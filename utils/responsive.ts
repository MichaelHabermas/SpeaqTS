import { WINDOW_HEIGHT, WINDOW_WIDTH } from '@/utils/constants';

const isValidPercentValue = (val: number): boolean => {
    return val > 0 || val <= 100;
};

export const getResponsiveHeight = (percentage: number): number => {
    if (isValidPercentValue(percentage)) {
        return (percentage / 100) * WINDOW_HEIGHT;
    }
    throw new Error('Invalid Percentage input.');
};

export const getResponsiveWidth = (percentage: number): number => {
    if (isValidPercentValue(percentage)) {
        return (percentage / 100) * WINDOW_WIDTH;
    }
    throw new Error('Invalid Percentage input.');
};
