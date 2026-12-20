# W01 Baseline — status: not started

Goal: the app as it is today installs, runs and is checked automatically, so every later change is measured against a
known baseline.

Where we start: see [STATUS_AUDIT.md](../STATUS_AUDIT.md#build-health): `npm ci` fails (lockfile out of sync), there
is no `.env.example`, the only test file is commented out, and the only workflow is an auto-reviewer pinned to a
retired runner.

### [ ] W01-S01 Lockfile in sync and SDK 52 patches (E01.F02.S01)
Goal:  `npm ci` succeeds on a clean clone, and `expo install --check` is clean on SDK 52.
Files: `package.json`, `package-lock.json`.
Steps: 1. `npx expo install --fix` (patch updates only: `expo` ~52.0.49, `expo-router` ~4.0.22, `expo-updates`
       ~0.27.5). 2. Confirm `npm ci` on Windows and in CI (Linux).
Check: `npm ci` exit 0 on both; `npx expo install --check` clean.

### [ ] W01-S02 `.env.example` and config check (E01.F02.S02)
Goal:  a documented example of every variable, and a clear message in dev when one is missing.
Files: `.env.example`, `src/contexts/audioContext/useProvideAudio.tsx`, README.
Check: app starts without `.env` and says what is missing instead of failing silently.

### [ ] W01-S03 Getting started in the README (E01.F02.S03)
Goal:  a fresh clone to both games running on a device, from the README alone.
Files: `README.md` (Getting started, dev build, `.env`).
Check: followed step by step by someone who has not set it up before.

### [ ] W01-S04 Baseline run on a device (E01.F03.S03)
Goal:  type-check and lint already pass (STATUS_AUDIT); play both games in at least two languages on a device and
       record every bug found as a `BUG-NNNN` issue, including the Go Fish level-map gaps.
Check: a list of bugs on the board, or none.

### [ ] W01-S05 Test harness (E01.F03.S02)
Goal:  `npm test` runs Jest with `jest-expo`; `gameLogic.test.ts` restored.
Files: `package.json`, `jest.config.*`, `src/utils/gameLogic/gameLogic.test.ts`.
Check: `npm test` passes with the shuffle and sanity tests.

### [ ] W01-S06 Content integrity tests (E05.F01.S01, E04.F01.S01)
Goal:  tests that every Go Fish level's request and response keys exist, and every memory template builds a sentence
       for every card in every language. Failing cases are recorded as known failures to fix in W05, not skipped silently.
Files: `src/data/__tests__/`.
Check: `npm test` reports the known gaps by language.

### [ ] W01-S07 CI on pull requests (E01.F03.S01, E01.F03.S04)
Goal:  a GitHub Actions workflow runs `npm ci`, type-check, lint and tests on PRs into `dev` and `main`; the
       auto-reviewer moves to a supported runner or is removed.
Files: `.github/workflows/ci.yml`, `.github/workflows/auto-request-review.yml`.
Check: a PR shows the checks.

### [ ] W01-S08 TTS character counter (E01.F04.S01)
Goal:  `npm run count:tts` prints unique sentences and characters by language and category.
Files: `scripts/count-tts-chars.ts`, `package.json`.
Check: totals match STATUS_AUDIT (about 171,000 sentences, 6.5M characters).

### [ ] W01-S09 Demo and dev-to-main PR
Goal:  both games played on a device from a fresh clone; PR from `dev` to `main` with the W00-W01 summary.
