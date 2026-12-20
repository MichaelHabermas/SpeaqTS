# Status audit (2026-12-20)

What the code on `main` (`6f2c87b`, 2025-11-19) actually does, compared with the ticked boxes in
[5_PLAN.md](../5_PLAN.md). Found by searching `src/` and `app/`, reading the data files and running the tooling. Where
the code does not show something, it may still exist elsewhere (for example in the backend); those items are
[question 6](OPEN_QUESTIONS.md) for Michael.

## What exists

| Area | State |
|---|---|
| Stack | Expo SDK 52.0.47, React Native 0.76.9, React 18.3, TypeScript, `expo-router` 4, Context API |
| Screens (`app/`) | start, user-profile, level-select, greeting, game-play, game-over, options, options-reset, help, sentence-help, test |
| Games | Match and Memory, Go Fish (`Game` enum has only these two) |
| Decks | 8 decks, 96 cards: Numbers 1-3, Food 1, Animals 1, Feelings 1, Prepositions 1, Shapes and Colors 1 |
| Languages | English, Spanish, French, Italian, German, Russian (Korean and Mandarin in the enum, unused) |
| Characters | 4 or more, each with a name per language and a male or female Polly voice per language |
| Audio | `expo-av` playback with a queue, a pool of two sounds, three retries, a local cache, and the backend (`POST /api/audio`) for synthesis |
| Progress | Levels, stars, locks and challenge levels; stored on the device (AsyncStorage, `expo-sqlite` helper) |
| Incidental language | Openers, closers, considering, waiting, jokes, positive and negative points, rejections, by level group, time of day and gender |
| Translations | UI strings through `i18n-js` |

## Ticked in the plan but not found in the code

| Plan item (5_PLAN.md) | Finding |
|---|---|
| Implement basic analytics tracking / analytics dashboard | No analytics code or SDK |
| Offline mode capabilities | No offline handling beyond the audio cache |
| Implementation of monetization framework | No store, subscription or purchase code (the Store screen exists only in the mock-up) |
| Design and implement user onboarding flow / tutorial refinements | No tutorial or how-to-play screens (in the mock-up only) |
| Implement initial guided typing / independent typing interfaces | No typing input; no Passive / Type / Voice modes (in the mock-up's Options only) |
| Design initial speech recognition interface | No recording or recognition; microphone permission declared in `app.json` only |
| Develop achievement/rewards system | Only a string in the reset warning |
| Establish CI/CD pipeline | No build or test workflow; only `auto-request-review` |
| Full QA testing; closed beta; record voices with professional actors; CDN for audio | Nothing in the repository shows these |
| Content for all six languages complete | Go Fish level maps are incomplete outside English (below) |

## Go Fish data by language

Each language has request and response templates and a level map (`GFLevels`) saying which requests and responses each
level uses. English's map is complete. Spanish's map mostly uses empty-string keys as placeholders
(`'4': { '': { y: [''], n: [''] } }`), and Russian's covers only a few levels, so those levels would look up a request
that does not exist. To confirm on a device in W01 (W01-S06 adds a test for it).

## Legacy branches

See [ADR-0007](../decisions/ADR-0007-legacy-branches.md): `expo-53` (useful reference for the upgrade), `firebase`
(2023 prototype, an architecture question), `obj_keys_num_vs_int` (superseded).

## Build health

Run on Windows, Node 24, 2026-12-20:

| Check | Result |
|---|---|
| `npm ci` | **Fails**: `package-lock.json` is out of sync (`fsevents@2.3.3` missing) |
| `npm install` | Succeeds; adds 14 lines to the lockfile |
| `npm run typeCheck` | Passes |
| `npm run lint` | Passes |
| `npx expo install --check` | Three patch updates wanted: `expo` ~52.0.49, `expo-router` ~4.0.22, `expo-updates` ~0.27.5 |
| Tests | None run: the only test file (`src/utils/gameLogic/gameLogic.test.ts`) is commented out and there is no test script |
| Backend | `GET https://speak-js-be.onrender.com/` returned 200 after about 50 s (a cold start) |
| `.env` | Not in the repository and no example; audio needs `API_URL` and `API_AUTH_KEY` |
| `eas.json` | Android submit uses a path on Michael's machine; iOS submit values are `TODO` |

## TTS content size

Counted by enumerating every sentence the app can send to TTS from the real data files: Match and Memory templates ×
cards × endings, Go Fish requests and responses × cards × endings (by grammatical gender), every incidental line, and
each card on its own. Characters are counted as Polly bills them (Unicode characters, spaces and punctuation included).

| Category | Unique sentences | Characters |
|---|---|---|
| Go Fish requests | 63,411 | 2,531,190 |
| Go Fish responses | 69,740 | 2,420,605 |
| Match and Memory | 36,216 | 1,489,027 |
| Incidentals | 1,452 | 29,974 |
| Cards alone | 551 | 7,455 |
| **Total** | **171,370** | **6,478,251** |

| Language | Sentences | Characters |
|---|---|---|
| Russian | 49,015 | 1,547,344 |
| German | 30,222 | 1,351,223 |
| French | 24,814 | 1,101,729 |
| English | 26,023 | 984,848 |
| Italian | 26,382 | 972,444 |
| Spanish | 14,914 | 520,663 |

Each language has one male and one female voice and the cache stores each voice separately, so voicing everything in
both voices is about 13 million characters. Costs are in [ADR-0005](../decisions/ADR-0005-tts-provider.md). This is an
upper bound: levels only use some of the templates, and lines are voiced only when someone plays them. The counter
becomes a committed script in W01-S08.
