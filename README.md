# SpeaqTS

Typescript version of Speaq, a foreign language learning game

## Running the App

`git clean -fXq; npm i; npm start`

Open android studio, or use your phone to scan the generated QR code.

(Best with Git Bash)

```Javascript
npx expo-doctor
npx expo-doctor@latest
npx expo install --check
npx expo install --fix
```

## Pushing to EAS

1. Update version in package.json
2. Update version in app.json
3. Increment android.versionCode in app.json
4. Run `npx expo install --check`
5. Run `npx expo-doctor@latest`
6. Run `npm i`
7. Push changes to GitHub
8. Run `npm run autoSubmit`

alt: `npx expo install --check; npx expo-doctor@latest; npm i`

## Google Play Store Process

1. In Internal Testing, create a new release, and publish
2. In Pre-launch report overview, wait for possible errors and address

## Debugging

- Open the developer menu:
- If you’re using a physical device, shake it.
- If you’re using an iOS simulator, press `Cmd-Ctrl-Z` in macOS.
- If you’re using an Android emulator, press `Cmd-M` in macOS or `Ctrl-M` in Windows.

## Unsorted

- Create a development build locally, rather than remotely on EAS:
  - `npx expo run:[android|ios]` or
  - `eas build --local`
- Create and install the development build on an Android Emulator `eas build --profile development --platform android`
- Create and install the development build on an iOS Simulator `eas build --profile development-simulator --platform ios`
- Create and install the development build on an Android device
  - `eas build --profile development --platform android`
- Create and install the development build on an iOS device:
  - eas device:create
  - `eas build --profile development --platform ios`
- Publish an update: `eas update --branch [branch-name] --message "[message]"`
