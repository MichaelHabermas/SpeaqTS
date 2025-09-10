// These are the constants used in BE.
// const HASH_KEY_OFFSET = parseInt(process.env.EXPO_PUBLIC_HASH_OFFSET || process.env.HASH_OFFSET || '811c9dc5', 16);
// const HASH_KEY_PRIME = parseInt(process.env.EXPO_PUBLIC_HASH_PRIME || process.env.HASH_PRIME || '01000193', 16);

// import { HASH_KEY_OFFSET, HASH_KEY_PRIME } from '@env';

const HASH_KEY_OFFSET = 0x811c9dc5;
const HASH_KEY_PRIME = 0x01000193;

export const hashStringToKey = (input: string): string => {
  if (!HASH_KEY_OFFSET || !HASH_KEY_PRIME) {
    throw new Error('Hash constants are not set');
  }

  let hash = HASH_KEY_OFFSET;

  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash *= HASH_KEY_PRIME;
  }

  const h = hash >>> 0;
  return h.toString(16);
};
