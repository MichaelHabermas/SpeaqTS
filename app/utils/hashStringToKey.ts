import * as Crypto from 'expo-crypto';

export const hashStringToKey = async (input: string): Promise<string> => await Crypto.digestStringAsync(Crypto.CryptoDigestAlgorithm.SHA512, input);
