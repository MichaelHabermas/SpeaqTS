# W02 SDK 53 and 54 — status: not started

Goal: the app runs on Expo SDK 54 with React 19 and `expo-audio`, one SDK step at a time
([ADR-0003](../../decisions/ADR-0003-expo-upgrade-path.md), [ADR-0004](../../decisions/ADR-0004-audio-playback-library.md)).

Where we start: SDK 52, React 18, RN 0.76, `expo-av`. Michael's `expo-53` branch (2025-08-28) has the SDK 53 package
set and an `expo-audio` port on the pre-`src/` layout; use it as the reference, do not merge it
([ADR-0007](../../decisions/ADR-0007-legacy-branches.md)).

### [ ] W02-S01 Audio queue tests before the migration (E02.F02.S01)
Goal:  pin the current playback behaviour (queue order, no overlap, retry up to three times, fallback audio) with
       tests against a mocked player, so the port can be checked.
Files: `src/contexts/audioContext/__tests__/`.
Check: tests pass on `expo-av`.

### [ ] W02-S02 SDK 53 packages (E02.F01.S01)
Goal:  `npx expo install expo@^53 --fix`; React 19; RN 0.79; `@types/react` 19; TypeScript 5.8.
Files: `package.json`, `package-lock.json`, `tsconfig.json` (`moduleResolution: bundler`, as on `expo-53`).
Check: `expo install --check`, `expo-doctor`, type-check.

### [ ] W02-S03 Port playback to `expo-audio` (E02.F02.S01)
Goal:  replace `expo-av` behind `IAudioContext`, starting from `expo-53`'s port; the games do not change.
Files: `src/contexts/audioContext/useProvideAudio.tsx`, `app.json` plugin entry.
Check: W02-S01 tests pass; every line heard in order on a device.

### [ ] W02-S04 Fix SDK 53 breakage (E02.F01.S01)
Goal:  whatever the run shows (React 19 types, router 5, reanimated, safe-area-context 5).
Check: both games played start to finish on iOS and Android.

### [ ] W02-S05 SDK 54 (E02.F01.S02)
Goal:  `npx expo install expo@^54 --fix` and its breaking changes.
Check: as W02-S04.

### [ ] W02-S06 Demo
Goal:  both games on SDK 54 on a device; archive the `expo-53` branch if Michael agrees.
