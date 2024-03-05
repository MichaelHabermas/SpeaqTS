import { isEqual } from 'lodash';

export function removeConsecutiveDuplicates<T>(arr: T[]): T[] {
    if (arr.length <= 1) {
        return arr; // No need to process for arrays with 1 or less element
    }

    const result: T[] = [];
    let lastElement: T | undefined = undefined;

    for (const element of arr) {
        if (!isEqual(element, lastElement)) {
            result.push(element);
            lastElement = element;
        }
    }

    return result;
}
