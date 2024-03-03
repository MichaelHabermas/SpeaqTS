/* eslint-disable no-bitwise */

// These are the constants used in BE.
const HASH_KEY_OFFSET = 0x811c9dc5;
const HASH_KEY_PRIME = 0x01000193;

export const hashStringToKey = (input: string): string => {
    let hash = HASH_KEY_OFFSET;

    for (let i = 0; i < input.length; i++) {
        hash ^= input.charCodeAt(i);
        hash *= HASH_KEY_PRIME;
    }

    const h = hash >>> 0;
    return h.toString(16);
};
