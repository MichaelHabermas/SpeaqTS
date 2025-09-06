declare module '@env' {
  export const API_URL: string;
  export const API_AUTH_KEY: string;
  export const HASH_OFFSET: string;
  export const HASH_PRIME: string;
}

// Add this for EXPO_PUBLIC variables
// declare namespace NodeJS {
//   interface ProcessEnv {
//     EXPO_PUBLIC_API_URL: string;
//     EXPO_PUBLIC_API_AUTH_KEY: string;
//     EXPO_PUBLIC_HASH_OFFSET: string;
//     EXPO_PUBLIC_HASH_PRIME: string;
//   }
// }
