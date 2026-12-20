# Epics, features and user stories

Sources: [PRD](../1_PRD.md), [plan](../5_PLAN.md), [tasks](../9_TASKS.md), [pedagogy](../4_PEDAGOGY.md),
[monetization](../8_MONETIZATION_STRATEGY.md), [Gameplay_Flow.png](../Gameplay_Flow.png),
[Choices_style_game_nav.png](../Choices_style_game_nav.png), and the code as audited in [STATUS_AUDIT.md](STATUS_AUDIT.md).
The wave column says when each feature is scheduled ([ROADMAP.md](ROADMAP.md)).

| Epic | Title | Waves |
|---|---|---|
| E01 | Foundations and developer workflow | W00-W01 |
| E02 | Platform upgrade (Expo 52 to current) | W02-W03 |
| E03 | Audio and voice pipeline | W04 |
| E04 | Match and Memory | W05 |
| E05 | Go Fish | W05 |
| E06 | Content expansion | W07, then every wave |
| E07 | Learner output progression (passive, type, voice) | W06, W11 |
| E08 | Choices-style story navigation | W10 |
| E09 | War | W08 |
| E10 | Catch a Ride | W12 |
| E11 | Progression, rewards and saved progress | W09 |
| E12 | Accounts and backend | W13 |
| E13 | Monetization | W13 |
| E14 | Analytics and learning effectiveness | W13 |
| E15 | Release readiness | W13 |
| E16 | AI conversation practice | later |
| E17 | New languages and platforms | later |

---

## E01 Foundations and developer workflow

**Goal:** anyone can clone the repo, run the app with voices, and land a checked change on `dev`.
**Exit:** a new contributor runs both games on a device from the README alone, and CI checks every PR.

### E01.F01 Planning and decisions (W00)
- **E01.F01.S01** As a contributor I can see the plan as epics, features, slices and waves, so I know what to do next.
  *Accept:* `docs/plan/` exists; the board mirrors it.
- **E01.F01.S02** As Michael I can read each significant decision as an ADR, so I can approve or overturn it.
  *Accept:* `docs/decisions/` with ADRs 0001-0009.
- **E01.F01.S03** As a contributor I know what the legacy branches hold and what happens to them.
  *Accept:* ADR-0007; branches archived only after Michael agrees.
- **E01.F01.S04** As Michael I get the open questions and the board in one place, so I can answer and steer.
  *Accept:* OPEN_QUESTIONS.md and the board link sent; answers recorded in the ADRs.

### E01.F02 Reproducible local setup (W01)
- **E01.F02.S01** As a contributor I can install dependencies with `npm ci`.
  *Accept:* lockfile in sync; `npm ci` succeeds on Windows and in CI (Linux).
- **E01.F02.S02** As a contributor I can configure the app from a documented `.env.example`.
  *Accept:* `.env.example` committed; README lists how to get real values.
- **E01.F02.S03** As a contributor I can run the app on a device or simulator with a dev build.
  *Accept:* README "Getting started" verified by a fresh clone.

### E01.F03 Quality gates (W01)
- **E01.F03.S01** As a contributor I get type-check and lint results on every PR.
  *Accept:* a GitHub Actions workflow runs `typeCheck`, `lint` and tests on PRs into `dev` and `main`.
- **E01.F03.S02** As a contributor I can write and run unit tests.
  *Accept:* `jest-expo` configured, `npm test` runs, the commented-out `gameLogic.test.ts` restored and passing.
- **E01.F03.S03** As a contributor I know the app's real behaviour before anything changes.
  *Accept:* a device run of both games in at least two languages; every bug found filed. (Type-check and lint already
  pass.)
- **E01.F03.S04** As a maintainer the outdated `auto-request-review` workflow (on retired `ubuntu-20.04`) is fixed or removed.

### E01.F04 Developer tooling (W01)
- **E01.F04.S01** As a maintainer I can count the characters of every line the app can speak, so TTS costs are known.
  *Accept:* `scripts/count-tts-chars` committed and documented, output matching STATUS_AUDIT.

---

## E02 Platform upgrade

**Goal:** Speaq builds on the current Expo SDK with React 19 and the New Architecture.
**Exit:** both games play correctly on iOS and Android on the latest stable SDK; EAS builds succeed.
**Decisions:** [ADR-0003](../decisions/ADR-0003-expo-upgrade-path.md), [ADR-0004](../decisions/ADR-0004-audio-playback-library.md).

### E02.F01 Step-by-step SDK upgrade (W02-W03)
- **E02.F01.S01** As a player the app works on SDK 53 (React 19, RN 0.79).
- **E02.F01.S02** As a player the app works on SDK 54.
- **E02.F01.S03** As a player the app works on SDK 55.
- **E02.F01.S04** As a player the app works on SDK 56.
- **E02.F01.S05** As a player the app works on SDK 57.
- **E02.F01.S06** As a player the app works on SDK 58 with the New Architecture.
  *Accept for each:* `npx expo install --check` and `expo-doctor` clean; type-check, lint and tests pass; both games
  played start to finish on a device.

### E02.F02 Audio playback migration (W02)
- **E02.F02.S01** As a player I hear every line, in order, without overlaps, using `expo-audio`.
  *Accept:* no `expo-av` imports; the queue, retry and pause/resume behave as before; a test covers the queue.

### E02.F03 Build and release configuration (W03)
- **E02.F03.S01** As a maintainer EAS builds use no machine-specific paths or placeholder values.
  *Accept:* the Android service-account path and iOS `TODO` values move to EAS secrets or documented config.
- **E02.F03.S02** As a maintainer, `app.json` plugins and permissions match the current SDK.

---

## E03 Audio and voice pipeline

**Goal:** voices cost nothing during development and the provider can be changed without touching the games.
**Exit:** the app plays every line from a dev provider, and the production provider is a configuration choice.
**Decisions:** [ADR-0005](../decisions/ADR-0005-tts-provider.md), [ADR-0006](../decisions/ADR-0006-environment-config.md).
**Blocked on:** access to the backend's code `[michael]`.

### E03.F01 Configuration (W04)
- **E03.F01.S01** As a contributor the app reads `EXPO_PUBLIC_API_URL` and the client key, with no secrets in the app.
  *Accept:* no `@env` imports; `react-native-dotenv` removed; missing config shows a clear error in dev.

### E03.F02 Provider abstraction (W04, backend)
- **E03.F02.S01** As a maintainer the backend synthesises through a provider interface (Polly, Google, Piper).
- **E03.F02.S02** As a contributor I get free voices in development.
  *Accept:* a dev provider configured; costs during a normal week of development are $0.
- **E03.F02.S03** As a player the cache never serves a line in the wrong voice after a provider change.
  *Accept:* cache key includes provider and voice.

### E03.F03 Voice casting (W04)
- **E03.F03.S01** As a player each character keeps a recognisable, gender-appropriate voice in every language.
  *Accept:* a provider-neutral voice map replaces `PollyVoice` in `characters.ts`.
- **E03.F03.S02** As Michael I can compare candidate voices side by side before choosing production voices.

### E03.F04 Playback robustness (W04)
- **E03.F04.S01** As a player a slow or failed fetch never blocks the game.
  *Accept:* timeouts and the test-audio fallback covered by tests; a cold backend (about 50 s to wake) is handled.

---

## E04 Match and Memory

**Goal:** the first game is solid, tested and consistent in all six languages.

### E04.F01 Hardening (W05)
- **E04.F01.S01** As a player every level in every language builds a correct sentence around the card.
  *Accept:* a test walks all `memory_levels` templates against all decks without empty or malformed sentences.
- **E04.F01.S02** As a developer the level data shares one structure with Go Fish (the `TODO: unify` in `memory_levels.ts`).

---

## E05 Go Fish

**Goal:** Go Fish plays fully in all six languages, as in the flow mock-up.

### E05.F01 Gameplay correctness (W05)
- **E05.F01.S01** As a player every level loads without errors.
  *Accept:* a test checks every level's request and response keys exist in that language's data.
- **E05.F01.S02** As a player I see who won when the game ends (the `TODO: Player wins` branch).

### E05.F02 Go Fish in all six languages (W05)
- **E05.F02.S01** As a Spanish, French, Italian, German or Russian learner every level has real requests and responses.
  *Accept:* level and request/response maps complete for each language, matching English's progression.
  Today Spanish and Russian maps are mostly placeholders.

### E05.F03 "I don't have it" choice (W05)
- **E05.F03.S01** As a player, when asked for a card I can answer "yes" or "no" myself (the "choose wisely" screen).
  *Accept:* as in Gameplay_Flow.png; the mock-up notes it waits until the mechanic works.

### E05.F04 Help and tutorial (W06)
- **E05.F04.S01** As a new player a short how-to-play sequence shows me the rules without translation-heavy text.
- **E05.F04.S02** As a player the Help screen lists the key phrases of the current level.

---

## E06 Content expansion

**Goal:** more decks, more natural sentences and more culture, at the quality bar the pedagogy sets.
Detailed in [9_TASKS.md](../9_TASKS.md) Phase 1; each feature here is a group of its items.

### E06.F01 Content quality pass (W07)
- **E06.F01.S01** As a learner every card's text is correct in every language. *Accept:* reviewed by a native
  speaker per language; known typos fixed (for example Italian `panee`).
- **E06.F01.S02** As a content writer I have guidelines for the indefinite-singular style and associative groups
  ("a glass of milk").

### E06.F02 New decks (W07 onward)
- **E06.F02.S01** Clothes 1. **S02** Food 2. **S03** Animals 2. **S04** Professions 1. **S05** Daily Activities 1.
  **S06** Travel 1. **S07** Household 1. *Accept each:* 12 cards, art, text and gender in all six languages; playable
  in both games.

### E06.F03 Sentence patterns (W07 onward)
- **E06.F03.S01** 10+ new pattern variations per level, gender-aware where grammar needs it.
- **E06.F03.S02** Helping and linking verb patterns, in a consistent progression across languages.
- **E06.F03.S03** Comparative expressions (for War) and directions (for Catch a Ride).

### E06.F04 High-frequency vocabulary (W07 onward)
- **E06.F04.S01** The top 100 words per language appear in early levels; a script reports coverage.
- **E06.F04.S02** The top 1,000 words are covered across all content.

### E06.F05 Culture and incidental language (W07 onward)
- **E06.F05.S01** Region and dialect variants (for example Latin American and Spain Spanish).
- **E06.F05.S02** Idioms, jokes, holidays and time-of-day expressions per language.
- **E06.F05.S03** Character-specific casual expressions and fillers.

---

## E07 Learner output progression

**Goal:** learners move from listening, to typing, to speaking, as the pedagogy describes.
**Decisions:** [ADR-0009](../decisions/ADR-0009-speech-recognition.md).

### E07.F01 Interaction modes (W06)
- **E07.F01.S01** As a player I can choose Passive, Type or Voice in Options (as in the mock-up).
- **E07.F01.S02** As a player I can hide the text and play audio-only.

### E07.F02 Typing (W06)
- **E07.F02.S01** As a player I can type my request, with an underlaid hint of format and spelling (guided typing).
- **E07.F02.S02** As an advanced player I type with no hint (independent typing).
- **E07.F02.S03** As a player near-misses (accents, capitals, punctuation) are judged fairly.

### E07.F03 Speaking (W11)
- **E07.F03.S01** [spike] Compare on-device recognition with Groq Whisper on real learner recordings.
- **E07.F03.S02** As a player I can tap the microphone and say my request; it is accepted if it matches an expected answer.

---

## E08 Choices-style story navigation

**Goal:** between games the player moves through scenes with characters and choice buttons, as in
[Choices_style_game_nav.png](../Choices_style_game_nav.png).

### E08.F01 Scene engine (W10)
- **E08.F01.S01** As a player I see a scene with characters, a speech bubble and two or three choices.
- **E08.F01.S02** As a writer I define scenes and branches as data, in all six languages.
### E08.F02 First story (W10)
- **E08.F02.S01** As a player a short story invites me to a friend's place to play, leading into a game.

---

## E09 War

**Goal:** a third game that teaches comparison ("Mine is bigger", "Seven beats three").

### E09.F01 Core game (W08)
- **E09.F01.S01** As a player I can play War against a character, with each round compared aloud.
- **E09.F01.S02** As a player I see clear win, lose and tie feedback.
### E09.F02 Language and levels (W08)
- **E09.F02.S01** Comparative language templates per language, progressing in complexity.
- **E09.F02.S02** Level select, stars and unlocking, as in the other games.
### E09.F03 Tutorial (W08)
- **E09.F03.S01** A how-to-play sequence for War.

---

## E10 Catch a Ride

**Goal:** an endless-runner where a friend gives directions and makes small talk.

### E10.F01 Prototype (W12)
- **E10.F01.S01** [spike] Choose the rendering approach (Reanimated, Skia, or a game engine view).
- **E10.F01.S02** As a player I drive and swipe to turn when told "take the second left".
### E10.F02 Conversation (later)
- **E10.F02.S01** Small talk and landmark remarks during the drive.
- **E10.F02.S02** Environments and progression.

---

## E11 Progression, rewards and saved progress

**Goal:** progress is saved reliably and rewards keep players coming back without gaming the pedagogy.
**Decisions:** [ADR-0008](../decisions/ADR-0008-user-data-and-accounts.md).

### E11.F01 Saved progress (W09)
- **E11.F01.S01** As a player my levels, stars and unlocks survive restarts and updates.
  *Accept:* a storage interface with migrations; tests.
### E11.F02 Rewards (W09)
- **E11.F02.S01** Achievements across games.
- **E11.F02.S02** Daily streaks.
- **E11.F02.S03** Progress visualisations.

---

## E12 Accounts and backend

### E12.F01 Accounts (W13) `[michael]`
- **E12.F01.S01** As a player I can restore my progress on a new phone. Depends on ADR-0008.
### E12.F02 Backend operations (W13)
- **E12.F02.S01** The backend stays awake or wakes fast enough not to stall the first line (today about 50 s cold).
- **E12.F02.S02** Monitoring and error tracking for the backend.

---

## E13 Monetization

**Open:** the mock-up's store offers everything for $4.99/month; the strategy document has three tiers
($5.99 / $9.99 / $14.99). `[michael]`

### E13.F01 Store and subscriptions (W13)
- **E13.F01.S01** As a player I can subscribe from the Store screen (App Store and Google Play billing).
- **E13.F01.S02** As a free player, locked decks and levels show what a subscription unlocks.
### E13.F02 Purchases (later)
- **E13.F02.S01** One-off purchases of language packs or decks.

---

## E14 Analytics and learning effectiveness

### E14.F01 Product analytics (W13)
- **E14.F01.S01** Session length, return rate and level completion, privacy-safe for under-13 users.
### E14.F02 Learning metrics (later)
- **E14.F02.S01** Time to acquire the core 200 words; response-time improvements; progress through modes.

---

## E15 Release readiness

### E15.F01 Store presence (W13)
- **E15.F01.S01** Store listings in six languages, screenshots, privacy policy, age rating.
### E15.F02 Quality (W13)
- **E15.F02.S01** A device test matrix (low-end Android, small and large iPhones, tablets).
- **E15.F02.S02** A closed beta through TestFlight and Play internal testing.

---

## E16 AI conversation practice (later)

- **E16.F01** Goal-oriented conversation scenarios with an AI character, at the learner's level.
- **E16.F02** Pronunciation feedback.

## E17 New languages and platforms (later)

- **E17.F01** Japanese, Mandarin, Korean (the `Language` enum already lists Korean and Mandarin).
- **E17.F02** Arabic and Hebrew, with right-to-left layout.
- **E17.F03** Web version.
