# ADR-0003: Expo SDK upgrade path

- **Status:** Proposed
- **Date:** 2026-12-20
- **Wave:** W02 to W03
- **Decider:** Michael

## Context

`main` is on Expo SDK 52 (React Native 0.76, React 18). As of December 2026 the latest stable SDK is 58, with a 59
canary. Expo ships three SDKs a year and supports only recent ones for EAS builds and store requirements, so SDK 52 will
not stay buildable for long. Between 52 and 58:

- React 19 arrives (SDK 53).
- `expo-av` is deprecated in favour of `expo-audio` and `expo-video`, and later removed (see ADR-0004).
- The New Architecture becomes the default, and then the only option.
- `react-native-reanimated`, `expo-router`, `react-native-screens` and others take major-version jumps.

Michael began this on the `expo-53` branch (August 2025). It is 21 commits behind `main` and predates the move of the
code into `src/`, so it cannot be merged as is (see ADR-0007).

## Options

1. Jump straight from 52 to 58: fewer steps, but every breaking change arrives at once and is hard to isolate.
2. One SDK at a time (52, 53, 54, 55, 56, 57, 58), with the app run and smoke-tested on each step. This is what Expo
   recommends.
3. Stay on 52: no work now, but builds and store submission will soon be blocked.

## Decision

Proposed: option 2. Each SDK step is one slice, landing on `dev` only when type-check, lint, tests and a manual run of
both games pass. The `expo-53` branch is used as a reference for step 53, especially its `expo-audio` port.

## Consequences

- Six or seven small, reviewable PRs instead of one large one.
- Each step needs a device or simulator run, so a working dev build (`expo-dev-client`) is a prerequisite (W01).
- The `eas.json` Android submit path (`C:\Users\haber\...`) is machine-specific and must move to an EAS secret.
