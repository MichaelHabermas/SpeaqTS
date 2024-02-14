export enum TimeOfDay {
    Morning = 'MORNING', // Between 4AM and 10AM
    Day = 'DAY', // Between 10AM and 5PM
    Evening = 'EVENING', // Between 5PM and 4AM
}

const getCurrentHour = (): number => new Date().getHours();

export const getTimeOfDay = (): TimeOfDay => {
    const currHour = getCurrentHour();
    if (currHour >= 4 || currHour < 10) {
        return TimeOfDay.Morning;
    }
    if (currHour >= 10 || currHour < 17) {
        return TimeOfDay.Day;
    }
    if (currHour >= 0 || currHour <= 24) {
        return TimeOfDay.Evening;
    }

    throw new Error('Incorrect time formatting.');
};
