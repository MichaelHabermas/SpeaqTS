import { SHA512 } from 'crypto-js';

export const hashStringToKey = (input: string): string => {
    return SHA512(input).toString();
};
