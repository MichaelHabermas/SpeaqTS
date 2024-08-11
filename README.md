# SpeaqTS

Typescript version of Speaq, a foreign language learning game

## Running the App

`npm i; npm start`

Open android studio, or use your phone to scan the generated QR code.

## Pushing to EAS

1. Update version in package.json
2. Update version in app.json
3. Increment android.versionCode in app.json
4. Run `npx expo install --check`
5. Run `npx expo-doctor@latest`
6. Run `npm ci; tsc --noEmit`
7. Save and push changes to GitHub
8. Run `npm run autoSubmit`

alt: `npx expo install --check; npx expo-doctor@latest; npm ci; npm ci`

alt2: `npx expo install --check; npx expo-doctor@latest; npm ci; tsc --noEmit; npx expo start`

alt3: `npx expo install --check; npx expo-doctor@latest; npm ci; tsc --noEmit; npm run autoSubmit`

## Google Play Store Process

1. In Internal Testing, create a new release, and publish/save
2. In Closed Testing, set new build to a track so it can be reviewed.
3. In Pre-launch report overview, wait for possible errors and address
4. After Review complete (.5 - 2 days), Internal download should be ready

## Debugging

- Open the developer menu:
- If you’re using a physical device, shake it.
- If you’re using an iOS simulator, press `Cmd-Ctrl-Z` in macOS.
- If you’re using an Android emulator, press `Cmd-M` in macOS or `Ctrl-M` in Windows.

### Debug Logging

- `npx react-native log-android`
- `npx react-native log-ios`

## Unsorted

- Create a development build locally, rather than remotely on EAS:
  - `npx expo run:[android|ios]` or
  - `eas build --local`
- Create and install a preview build for testing
  - `eas build -p android --profile preview`
  - Prebuild to test in Android studio: 
    - `npx expo prebuild -p android`
    - in Android Studio
      - `start "C:\Program Files\Android\Android Studio" ./android`
- Create and install the development build on
  - an Android Emulator or device `eas build --profile development --platform android`
  - an iOS Simulator `eas build --profile development-simulator --platform ios`
  - an iOS device:
    - eas device:create
    - `eas build --profile development --platform ios`
- Publish an update: `eas update --branch [branch-name] --message "[message]"`
- To have the app working on their devices, we had to run `expo build:ios -t 'simulator' --release-channel staging` (which generated one .ipa file ready to be installed into the device emulator) and `expo build:android -t 'simulator' --release-channel staging`, an .apk file that could also be installed on an emulator or on an actual device, since Android is more flexible about applications being installed on their system.