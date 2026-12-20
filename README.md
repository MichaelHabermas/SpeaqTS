# Speaq

[![Expo](https://img.shields.io/badge/Expo-SDK-blue.svg?style=flat&logo=expo)](https://expo.dev/)
[![React Native](https://img.shields.io/badge/React_Native-TypeScript-blue.svg?style=flat&logo=react)](https://reactnative.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-3178C6.svg?style=flat&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Backend](https://img.shields.io/badge/Backend-Render-46E3B7.svg?style=flat&logo=render)](https://speak-js-be.onrender.com)
[![Amazon Polly](https://img.shields.io/badge/Voice-Amazon_Polly-FF9900.svg?style=flat&logo=amazon-aws)](https://aws.amazon.com/polly/)

A React Native mobile application for learning foreign languages through interactive games and exercises. Built with Expo and TypeScript, Speaq helps users practice vocabulary, pronunciation, and conversation skills.

## Features

- Innovative and Interactive language learning games and exercises
- Core Principles:
  - Shared Context
  - Goal-orientation (towards a specific task that is Separate from the language learning, where the language learned is the tool by which is used to Accomplish the Goal)
  - Comprehensible Inputs and Outputs
  - "The Internalization of Expected Responses": The user learns to respond in the language expected of them, rather than translating from their native language into the language they are learning.
  - "The Transactional Nature of Language": Language is used as a tool to accomplish a goal, and is not learned in isolation.
  - "Harness the Power of Incidental Language": Not everything is meant to prompt a separate response, and not everything is meant to be responded to. Incidental Language can occur at many points int the interaction, but is used sporadically during the actual gameplay in order to keep the user engaged and interested. Some Examples:
    - At the beginning of the Game: "Hello, how are you?", "Are you ready to play?", "Great to see you!"
    - At the end of the Game: "Goodbye, see you next time!", "Thanks for playing!", "I had a great time!"
    - After a successful interaction: "Great job!"
    - Right before making a choice (a la 'Go Fish'): "Give me a second...", "Let me think...", "So, what should I choose?"
- Games that are centered around a basic human intent or experience
  - 'Match and Memory' is the basic and initial skill of connecting picture concepts to words and Sentences
  - 'Go Fish' is essentially an information-gap exercise, where a person develops the skills and language of Making Requests and culturally accurate Responses
  - 'War' is a game that teaches the basic human skill of comparing and contrasting values
  - 'Catch a Ride' is a game similar to an endless runner, where the user is the driver in a car, and has their friend giving directions, remarking on landmarks, and making small talk.
    - Example directions: "Take the second left", "Keep going straight", "Take a right at the big tree", "Stop at the church"
    - Example small talk: "I'm so hungry, lets stop for lunch later", "How's the weather in your city?", "I'm going to the gym later, are you coming?", How's your mom been doing?", and can even tell simple jokes that are common to the culture
- "Choices" style on inter-gameplay navigation
- Focuses on the natural acquisition of language through immersion
- Avoids explicit teachings of grammatical structures
- Avoids explicit memorization of vocabulary
- As much as is possible, avoids translations of words and sentences
- Progressively more challenging, as the user earns the right to type-in or speak their statements, questions, or responses to a given prompt, or to begin one.
- Progress tracking and performance metrics
- Multiple language support
- Clean, modern mobile UI optimized for both Android and iOS
- Offline mode support for learning on the go
- TypeScript for type safety and enhanced developer experience
- Advanced audio system with multi-layer caching and high-quality voice synthesis
- Backend API for audio processing and management (<https://speak-js-be.onrender.com>m>)

## Audio System Architecture

Speaq features an advanced audio system that provides natural-sounding voices for all supported languages:

- **Text-to-Speech**: Integration with Amazon Polly for high-quality voice synthesis
- **Multi-Layer Caching**: Both local device caching and server-side caching for optimal performance
- **Audio Pooling**: Efficient reuse of audio objects to minimize memory usage and improve performance
- **Queue Management**: Smart processing of audio requests to prevent overlapping speech
- **Resilient Playback**: Automatic retry mechanism for handling network issues
- **Gender and Language Matching**: Appropriate voice selection based on character gender and language

## Backend Services

Speaq uses a custom backend API hosted on Render:

- **API Endpoint**: <https://speak-js-be.onrender.com>m>
- **Audio Processing**: Handles text-to-speech conversion and audio file management
- **Caching Layer**: Stores frequently used audio files for quick retrieval
- **Authentication**: Secure access to API services
- **Language Management**: Organizes audio files by language tables

## Quick Start

### Prerequisites

- Node.js 18+
- npm
- Expo CLI
- Android Studio (for Android development) or Xcode (for iOS development)
- Environment variables configuration (see .env.example)

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/yourusername/SpeaqTS.git
   cd SpeaqTS
   ```

2. **Set up environment variables**

   Create a `.env` file in the root directory with the following variables:

   ```bash
   EXPO_PUBLIC_API_URL=https://example.com
   EXPO_PUBLIC_API_AUTH_KEY=your_auth_key_here
   ```

3. **Install dependencies**

   ```bash
   npm i
   ```

4. **Start the development server**

   ```bash
   npm start
   ```

5. **Launch on device or emulator**
   - Open Android Studio or use the Expo Go app to scan the QR code
   - For iOS development, use your phone to scan the generated QR code

## Development Workflow

### Running in Development Mode

```bash
# Check Expo installation and dependencies
npx expo install --check
npx expo-doctor@latest

# Install dependencies and start
npm ci
tsc --noEmit
npx expo start
```

### Creating Development Builds

#### Local Development Build

```bash
# For Android
npx expo run:android

# For iOS
npx expo run:ios

# Or using EAS
eas build --local
```

#### Preview Build for Testing

```bash
# For Android
eas build -p android --profile preview

# Pre-build for Android Studio testing
npx expo prebuild -p android
# Then open in Android Studio
start "C:\Program Files\Android\Android Studio" ./android
```

#### Install Development Build on Device

```bash
# For Android
eas build --profile development --platform android

# For iOS Simulator
eas build --profile development-simulator --platform ios

# For iOS Device
eas device:create
eas build --profile development --platform ios
```

#### Post-Build Process

1. In Internal Testing, create a new release, and publish/save
2. In Closed Testing, set new build to a track so it can be reviewed.
3. In Pre-launch report overview, wait for possible errors and address
4. After Review complete (.5 - 2 days), Internal download should be ready

### Legacy Build Methods

```bash
# For iOS simulator with staging channel
expo build:ios -t 'simulator' --release-channel staging

# For Android simulator or device with staging channel
expo build:android -t 'simulator' --release-channel staging
```

## Debugging

### Opening Developer Menu

- **Physical Device**: Shake it
- **iOS Simulator**: Press `Cmd-Ctrl-Z` (macOS)
- **Android Emulator**: Press `Cmd-M` (macOS) or `Ctrl-M` (Windows)

### Debug Logging

```bash
# For Android
npx react-native log-android

# For iOS
npx react-native log-ios
```

## Deployment Process

### Publishing Updates

```bash
# Publish an update to a specific branch
eas update --branch [branch-name] --message "[message]"
```

### Submitting to App Stores

#### Preparation Checklist

1. Update version in `package.json`
2. Update version in `app.json`
3. Increment `android.versionCode` in `app.json`
4. Verify dependencies are up to date

   ```bash
   npx expo install --check
   npx expo-doctor@latest
   ```

5. Verify the build compiles correctly

   ```bash
   npm ci
   tsc --noEmit
   ```

6. Save and push changes to GitHub
7. Run build and submission process

   ```bash
   npm run autoSubmit
   ```

#### Google Play Store Process

1. In Internal Testing, create a new release and publish/save
2. In Closed Testing, set new build to a track so it can be reviewed
3. In Pre-launch report overview, wait for possible errors and address
4. After Review completion (0.5 - 2 days), Internal download should be ready

## Pushing to EAS

1. Update version in package.json
2. Update version in app.json
3. Increment android.versionCode in app.json
4. Run `npx expo install --check`
5. Run `npx expo-doctor@latest`
6. Run `npm ci; tsc --noEmit`
7. Save and push changes to GitHub
8. Run `npm run autoSubmit`

## Project Structure

```bash
SpeaqTS/
├── app/                     # Main application code
│   ├── components/          # Reusable UI components
│   ├── screens/             # Screen components
│   ├── navigation/          # Navigation configuration
│   ├── hooks/               # Custom React hooks
│   ├── utils/               # Utility functions
│   ├── services/            # API and service integration
│   ├── assets/              # Static assets
│   └── constants/           # Constants and configuration
├── android/                 # Android-specific files
├── contexts/                # React Context providers
│   ├── audioContext/        # Audio system context
│   ├── appContext/          # Application state context
│   └── ...                  # Other contexts
├── ios/                     # iOS-specific files
├── .expo/                   # Expo configuration
├── app.json                 # Expo app configuration
├── package.json             # Project dependencies and scripts
├── tsconfig.json            # TypeScript configuration
├── babel.config.js          # Babel configuration
└── README.md                # This file
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

- Contributors currently branch new work from `dev` and returns to it through a PR; `dev` reaches `main` in reviewed batches
  ([ADR-0001](docs/decisions/ADR-0001-branching-and-workflow.md)).
- The plan (epics, waves, slices) is in [docs/plan/](docs/plan/PLAN_OVERVIEW.md), and decisions are in
  [docs/decisions/](docs/decisions/README.md).

## Development Commands Reference

### Local Development Builds

- Create a development build locally, rather than remotely on EAS:
  - `npx expo run:[android|ios]` or
  - `eas build --local`

### Preview and Testing Builds

- Create and install a preview build for testing
  - `eas build -p android --profile preview`
  - Prebuild to test in Android studio:
    - `npx expo prebuild -p android`
    - in Android Studio
      - `start "C:\Program Files\Android\Android Studio" ./android`

### Device Installation Commands

- Create and install the development build on
  - an Android Emulator or device `eas build --profile development --platform android`
  - an iOS Simulator `eas build --profile development-simulator --platform ios`
  - an iOS device:
    - eas device:create
    - `eas build --profile development --platform ios`

### Update and Distribution Commands

- Publish an update: `eas update --branch [branch-name] --message "[message]"`
- To have the app working on their devices, we had to run `expo build:ios -t 'simulator' --release-channel staging` (which generated one .ipa file ready to be installed into the device emulator) and `expo build:android -t 'simulator' --release-channel staging`, an .apk file that could also be installed on an emulator or on an actual device, since Android is more flexible about applications being installed on their system.

## License

This project is licensed under the terms of the license included in the repository.
