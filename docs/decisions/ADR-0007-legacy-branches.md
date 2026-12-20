# ADR-0007: What to do with the legacy branches

- **Status:** Proposed
- **Date:** 2026-12-20
- **Wave:** W00
- **Decider:** Michael (only he can say whether a branch still matters)

## Context

Besides `main`, the repository has three branches. Each was compared with `main` on 2026-12-20.

| Branch | Last commit | Ahead / behind `main` | What it holds |
|---|---|---|---|
| `expo-53` | 2025-08-28 | 2 ahead / 21 behind | Upgrade to Expo 53, React 19, RN 0.79; `expo-av` replaced by `expo-audio` in the audio provider; a draft `newAudioContextProvider.tsx`; `moduleResolution: bundler`. Built on the layout before the code moved into `src/`. |
| `firebase` | 2023-03-18 | 1 ahead / 251 behind | A Firebase prototype: app, Firestore, Auth and Storage set up from `FB_*` variables, with a sample `temp.json`. Built on the 2023 layout. |
| `obj_keys_num_vs_int` | 2024-06-30 | 1 ahead / 56 behind | One file, `data/go_fish_levels/types.ts`, an earlier shape of the Go Fish level types. `main` has since moved this to `src/ts/types/GoFish.ts` and `src/data/go_fish_levels/index.ts`. |

## Options

1. Merge each branch into `dev`: none merge cleanly, because all predate the `src/` move.
2. Use them as references and re-apply what still matters on `dev`, then archive the branches.

## Decision

Proposed:

- **`expo-53`:** do not merge. Use its package versions and its `expo-audio` port as the reference for the SDK 53 step
  (W02). Archive it once that step lands.
- **`firebase`:** do not merge. Whether Speaq should use Firebase for accounts and progress is an architecture
  decision for Michael ([ADR-0008](ADR-0008-user-data-and-accounts.md)).
- **`obj_keys_num_vs_int`:** superseded by `main`. Archive.

"Archive" means tagging the tip (`archive/<branch>`) and then deleting the branch, so nothing is lost. The repository's
ruleset blocks branch deletion, so the deletion is Michael's to do (or he narrows the ruleset, see ADR-0001).

## Consequences

- No branch is deleted without Michael's agreement.
