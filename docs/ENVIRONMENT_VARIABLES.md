# Expo Environment Variables Guide

## Overview

This guide covers the proper handling of environment variables in Expo applications, including both public and non-public variables, with examples specific to the SpeaqTS project.

## Table of Contents

1. [Public vs Non-Public Variables](#public-vs-non-public-variables)
2. [Current Project Setup](#current-project-setup)
3. [Recommended Approaches](#recommended-approaches)
4. [Implementation Examples](#implementation-examples)
5. [Best Practices](#best-practices)
6. [Security Considerations](#security-considerations)
7. [Troubleshooting](#troubleshooting)

## Public vs Non-Public Variables

### Public Variables (`EXPO_PUBLIC_` prefix)

- **Accessible via**: `process.env`
- **Bundled in**: Client-side code
- **Use case**: API URLs, public keys, configuration that's safe to expose
- **Example**: `EXPO_PUBLIC_API_URL`, `EXPO_PUBLIC_API_AUTH_KEY`

### Non-Public Variables (no prefix)

- **Accessible via**: `@env` import (with react-native-dotenv)
- **Bundled in**: Client-side code (but not automatically exposed)
- **Use case**: Server-side configuration, sensitive data that shouldn't be easily discoverable
- **Example**: `REGION`, `ACCESS_KEY_ID`, `SECRET_ACCESS_KEY`

## Current Project Setup

### Dependencies

```json
{
  "devDependencies": {
    "react-native-dotenv": "^3.4.11"
  }
}
```

### Babel Configuration

```javascript
// babel.config.js
module.exports = function (api) {
    api.cache(true);
    return {
        presets: ['babel-preset-expo'],
        plugins: ['module:react-native-dotenv'],
    };
};
```

### TypeScript Declarations

```typescript
// types/env.d.ts
declare module '@env' {
  export const API_URL: string;
  export const API_AUTH_KEY: string;
  export const HASH_OFFSET: string;
  export const HASH_PRIME: string;
}

// For EXPO_PUBLIC variables (commented out in current setup)
declare namespace NodeJS {
  interface ProcessEnv {
    EXPO_PUBLIC_API_URL: string;
    EXPO_PUBLIC_API_AUTH_KEY: string;
    EXPO_PUBLIC_HASH_OFFSET: string;
    EXPO_PUBLIC_HASH_PRIME: string;
  }
}
```

### Current Implementation

```typescript
// contexts/audioContext/AudioContextProvider.tsx
import { API_URL, API_AUTH_KEY } from '@env';

const apiUrl = API_URL || '';
const apiAuthKey = API_AUTH_KEY || '';
```

## Recommended Approaches

### 1. Hybrid Approach (Recommended)

Use both methods based on the sensitivity of your variables:

#### For Public Variables

```typescript
// Use process.env for EXPO_PUBLIC_ variables
const apiUrl = process.env.EXPO_PUBLIC_API_URL || '';
const apiAuthKey = process.env.EXPO_PUBLIC_API_AUTH_KEY || '';
```

#### For Non-Public Variables

```typescript
// Use @env import for sensitive variables
import { REGION, ACCESS_KEY_ID, SECRET_ACCESS_KEY } from '@env';
```

### 2. Environment File Structure

Create a `.env` file in your project root:

```env
# Public variables (accessible via process.env)
EXPO_PUBLIC_API_URL=https://api.example.com
EXPO_PUBLIC_API_AUTH_KEY=your_public_key
EXPO_PUBLIC_HASH_OFFSET=12345
EXPO_PUBLIC_HASH_PRIME=97

# Non-public variables (accessible via @env import)
REGION=us-east-1
ACCESS_KEY_ID=your_access_key
SECRET_ACCESS_KEY=your_secret_key
IDENTITY_POOL_ID=your_pool_id
BACKUP_POLLY_POST_URL=https://backup-api.example.com

# Firebase configuration
FB_API_KEY=your_firebase_api_key
FB_AUTH_DOMAIN=your-project.firebaseapp.com
FB_PROJECT_ID=your-project-id
FB_STORAGE_BUCKET=your-project.appspot.com
FB_MESSAGING_SENDER_ID=123456789
FB_APP_ID=1:123456789:web:abcdef
FB_MEASUREMENT_ID=G-XXXXXXXXXX
```

### 3. Updated TypeScript Declarations

```typescript
// types/env.d.ts
declare module '@env' {
  // Non-public variables (server-side only)
  export const REGION: string;
  export const ACCESS_KEY_ID: string;
  export const SECRET_ACCESS_KEY: string;
  export const IDENTITY_POOL_ID: string;
  export const BACKUP_POLLY_POST_URL: string;

  // Firebase config
  export const FB_API_KEY: string;
  export const FB_AUTH_DOMAIN: string;
  export const FB_PROJECT_ID: string;
  export const FB_STORAGE_BUCKET: string;
  export const FB_MESSAGING_SENDER_ID: string;
  export const FB_APP_ID: string;
  export const FB_MEASUREMENT_ID: string;

  // Legacy variables (consider migrating to EXPO_PUBLIC_)
  export const API_URL: string;
  export const API_AUTH_KEY: string;
  export const HASH_OFFSET: string;
  export const HASH_PRIME: string;
}

// For EXPO_PUBLIC variables
declare namespace NodeJS {
  interface ProcessEnv {
    EXPO_PUBLIC_API_URL: string;
    EXPO_PUBLIC_API_AUTH_KEY: string;
    EXPO_PUBLIC_HASH_OFFSET: string;
    EXPO_PUBLIC_HASH_PRIME: string;
  }
}
```

## Implementation Examples

### Example 1: Audio Context Provider (Updated)

```typescript
// contexts/audioContext/AudioContextProvider.tsx
import { testAudio } from '@/src/assets/audio/testAudio/testAudio';
import { createContext, ReactElement, useContext, useEffect, useRef, useState } from 'react';
import { Audio, AVPlaybackStatus, AVPlaybackStatusSuccess } from 'expo-av';
import { useAppContext } from '../appContext/AppContextProvider';
import { IAudioContext } from './IAudioContext';
import { IAudioFetch, IAudioFetchBody, IAudioRequest } from './IAudioFetchBody';
import { IRequestData } from '@/src/ts/interfaces/IRequestData';
import { IAudioFileData } from './IAudioFileData';
import { constructAudioFileKey } from '@/src/utils/appStorage/memoryStorageUtils';
import { constructBase64AudioUri } from '@/src/utils/polly/pollyUtils';
import { removeConsecutiveDuplicates } from '@/src/utils/removeConsecutiveDuplicates';
import { isEqual } from 'lodash';
import { audioCache } from './audioCache';
import { Logger } from '@/src/utils/logger';

// Use process.env for public variables
const apiUrl = process.env.EXPO_PUBLIC_API_URL || '';
const apiAuthKey = process.env.EXPO_PUBLIC_API_AUTH_KEY || '';

// For non-public variables, use @env import
import { REGION, ACCESS_KEY_ID } from '@env';

// ... rest of your component
```

### Example 2: Using app.config.js for Complex Configuration

```javascript
// app.config.js
export default ({ config }) => ({
  ...config,
  name: 'SpeaqTS',
  extra: {
    // Non-public variables
    region: process.env.REGION,
    accessKeyId: process.env.ACCESS_KEY_ID,
    secretAccessKey: process.env.SECRET_ACCESS_KEY,
    identityPoolId: process.env.IDENTITY_POOL_ID,
    backupPollyPostUrl: process.env.BACKUP_POLLY_POST_URL,

    // Firebase config
    firebase: {
      apiKey: process.env.FB_API_KEY,
      authDomain: process.env.FB_AUTH_DOMAIN,
      projectId: process.env.FB_PROJECT_ID,
      storageBucket: process.env.FB_STORAGE_BUCKET,
      messagingSenderId: process.env.FB_MESSAGING_SENDER_ID,
      appId: process.env.FB_APP_ID,
      measurementId: process.env.FB_MEASUREMENT_ID,
    },
  },
});
```

### Example 3: Accessing Configuration in Components

```typescript
// Using process.env for public variables
import Constants from 'expo-constants';

const MyComponent = () => {
  // Public variables
  const apiUrl = process.env.EXPO_PUBLIC_API_URL;
  const apiKey = process.env.EXPO_PUBLIC_API_AUTH_KEY;

  // Non-public variables from app.config.js
  const region = Constants.expoConfig?.extra?.region;
  const accessKeyId = Constants.expoConfig?.extra?.accessKeyId;

  // Non-public variables from @env
  import { REGION, ACCESS_KEY_ID } from '@env';

  return (
    // Your component JSX
  );
};
```

## Best Practices

### 1. Variable Naming

- Use `EXPO_PUBLIC_` prefix for variables that are safe to expose
- Use descriptive names for non-public variables
- Avoid generic names like `KEY` or `SECRET`

### 2. Environment-Specific Configuration

```env
# .env.development
EXPO_PUBLIC_API_URL=https://dev-api.example.com
API_AUTH_KEY=dev_key_123

# .env.production
EXPO_PUBLIC_API_URL=https://api.example.com
API_AUTH_KEY=prod_key_456
```

### 3. Validation

```typescript
const validateEnvVars = () => {
  const requiredVars = [
    'EXPO_PUBLIC_API_URL',
    'EXPO_PUBLIC_API_AUTH_KEY'
  ];

  const missing = requiredVars.filter(varName => !process.env[varName]);

  if (missing.length > 0) {
    throw new Error(`Missing required environment variables: ${missing.join(', ')}`);
  }
};

// Call this in your app initialization
validateEnvVars();
```

### 4. Type Safety

```typescript
// utils/env.ts
export const env = {
  // Public variables
  API_URL: process.env.EXPO_PUBLIC_API_URL!,
  API_AUTH_KEY: process.env.EXPO_PUBLIC_API_AUTH_KEY!,

  // Non-public variables
  REGION: process.env.REGION!,
  ACCESS_KEY_ID: process.env.ACCESS_KEY_ID!,
} as const;

// This ensures all variables are defined and provides type safety
```

## Security Considerations

### 1. What NOT to Put in Environment Variables

- **Never put truly sensitive secrets** in any environment variable that gets bundled
- Database passwords
- Private keys
- API secrets that should never be exposed

### 2. What's Safe for Public Variables

- API endpoints
- Public API keys
- Feature flags
- Configuration that's meant to be public

### 3. What's Safe for Non-Public Variables

- Server configuration
- Keys that are less sensitive but shouldn't be easily discoverable
- Development-only configuration

### 4. Runtime Configuration for Sensitive Data

```typescript
// For truly sensitive data, fetch at runtime
const getSensitiveConfig = async () => {
  const response = await fetch('https://your-secure-config-server.com/config');
  return response.json();
};

// Use in your app
const config = await getSensitiveConfig();
const secretKey = config.secretKey;
```

## EAS Build Integration

### Setting Environment Variables in EAS

```bash
# Set secrets for your project
eas secret:create --scope project --name REGION --value us-east-1
eas secret:create --scope project --name ACCESS_KEY_ID --value your_key

# Set secrets for specific environments
eas secret:create --scope project --name API_URL --value https://api.example.com --environment production
```

### Using EAS Secrets in app.config.js

```javascript
// app.config.js
export default ({ config }) => ({
  ...config,
  extra: {
    region: process.env.REGION,
    accessKeyId: process.env.ACCESS_KEY_ID,
    // These will be populated from EAS secrets during build
  },
});
```

## Migration Guide

### From Current Setup to Recommended Approach

1. **Update your .env file**:

   ```env
   # Add EXPO_PUBLIC_ prefix to public variables
   EXPO_PUBLIC_API_URL=https://api.example.com
   EXPO_PUBLIC_API_AUTH_KEY=your_key
   ```

2. **Update your TypeScript declarations**:

   ```typescript
   // Add NodeJS.ProcessEnv interface for EXPO_PUBLIC_ variables
   declare namespace NodeJS {
     interface ProcessEnv {
       EXPO_PUBLIC_API_URL: string;
       EXPO_PUBLIC_API_AUTH_KEY: string;
     }
   }
   ```

3. **Update your code**:

   ```typescript
   // Change from:
   import { API_URL, API_AUTH_KEY } from '@env';

   // To:
   const apiUrl = process.env.EXPO_PUBLIC_API_URL || '';
   const apiAuthKey = process.env.EXPO_PUBLIC_API_AUTH_KEY || '';
   ```

## Troubleshooting

### Common Issues

1. **Variables are undefined**
   - Check if variables are prefixed with `EXPO_PUBLIC_` for process.env access
   - Verify .env file is in the project root
   - Restart the development server after adding new variables

2. **TypeScript errors**
   - Ensure proper type declarations in `types/env.d.ts`
   - Check if variable names match between .env and TypeScript declarations

3. **Build issues**
   - Verify all required variables are set in your build environment
   - Check EAS secrets if using EAS Build

### Debugging

```typescript
// Add this to debug environment variables
console.log('Environment variables:', {
  API_URL: process.env.EXPO_PUBLIC_API_URL,
  API_AUTH_KEY: process.env.EXPO_PUBLIC_API_AUTH_KEY,
  // Add other variables as needed
});
```

## Conclusion

The hybrid approach using both `process.env` for public variables and `@env` imports for non-public variables provides the best balance of security and functionality for Expo applications. Always consider the sensitivity of your data and choose the appropriate method accordingly.

For the SpeaqTS project, consider migrating to the `EXPO_PUBLIC_` prefix for your API variables while keeping sensitive configuration in non-public variables accessed via `@env` imports.
