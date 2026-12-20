# ADR-0004: Audio playback library

- **Status:** Proposed
- **Date:** 2026-12-20
- **Wave:** W02
- **Decider:** Michael

## Context

Playback lives in `src/contexts/audioContext/useProvideAudio.tsx` and uses `expo-av` (`Audio.Sound`, status callbacks,
a pool of two sound objects and a queue). `expo-av` is deprecated and is removed in later SDKs, so it has to be
replaced to upgrade at all. Michael's `expo-53` branch already ports most of the provider to `expo-audio`
(`createAudioPlayer`, `player.play()`, `player.remove()`), but on the old file layout.

## Options

1. `expo-audio`: Expo's supported replacement, similar ideas, player objects instead of sounds.
2. A third-party player (for example `react-native-track-player`): more features than a game needs and a native
   dependency to maintain.

## Decision

Proposed: option 1, porting the playback layer behind the existing `IAudioContext` interface, so that the games do not
change. Michael's `expo-53` work is the starting point.

## Consequences

- The "finished playing" signal changes from `onPlaybackStatusUpdate` to `expo-audio`'s status events; the queue logic
  that depends on it needs a test.
- The pooling approach may no longer be needed, as `expo-audio` players are cheap to create. Measure before removing it.
