# W03 SDK 55 to 58 — status: not started

Goal: the app runs on the latest stable Expo SDK (58 as of December 2026) with the New Architecture, and EAS builds
have no machine-specific settings ([ADR-0003](../../decisions/ADR-0003-expo-upgrade-path.md)).

Each step follows the SDK's changelog and upgrade guide; slices may split if a step breaks more than expected.

### [ ] W03-S01 SDK 55 (E02.F01.S03)
Goal:  upgrade and fix; confirm no `expo-av` remains; New Architecture on.
Check: both games on iOS and Android.

### [ ] W03-S02 SDK 56 (E02.F01.S04)
Check: as above.

### [ ] W03-S03 SDK 57 (E02.F01.S05)
Check: as above.

### [ ] W03-S04 SDK 58 (E02.F01.S06)
Check: as above; `expo-doctor` clean.

### [ ] W03-S05 EAS configuration (E02.F03.S01, E02.F03.S02)
Goal:  move the Android service-account path and the iOS `TODO` values out of `eas.json` into EAS secrets or
       documented setup; check `app.json` plugins and permissions for the new SDK.
Files: `eas.json`, `app.json`, README.
Check: an EAS development build for Android succeeds; iOS when the Apple account details are available `[michael]`.

### [ ] W03-S06 Demo and dev-to-main PR
Goal:  both games on SDK 58 from an EAS dev build; PR from `dev` to `main` summarising the upgrade.
