# Roadmap

Waves in order. Each ends in a demo on a real device or simulator and a PR from `dev` to `main` when it is worth
showing Michael. W00 to W03 are planned down to slices in [waves/](waves/); later waves are at story level and get
sliced when the wave before them closes ([PLAN_OVERVIEW.md](PLAN_OVERVIEW.md#2-rolling-wave-detail)).

```mermaid
flowchart LR
    W00[W00 Plan] --> W01[W01 Baseline] --> W02[W02 SDK 53-54] --> W03[W03 SDK 55-58]
    W03 --> W04[W04 Voices]
    W03 --> W05[W05 Both games solid]
    W05 --> W06[W06 Typing]
    W05 --> W07[W07 Content]
    W05 --> W08[W08 War]
    W06 --> W09[W09 Saved progress]
    W08 --> W09
    W09 --> W10[W10 Story navigation]
    W06 --> W11[W11 Speaking]
    W10 --> W12[W12 Catch a Ride]
    W11 --> W13[W13 Beta]
    W12 --> W13
```

| Wave | Name | Goal | Epics | Exit (the demo) | Detail | Tentative dates |
|---|---|---|---|---|---|---|
| W00 | The plan | Plan, decisions, board and issues in place | E01 | Board reviewed with Michael | [slices](waves/WAVE-00-plan.md) | 2026-12-20 to 2026-12-27 |
| W01 | Baseline | The app as it is runs for anyone, with gates | E01 | Fresh clone, `npm ci`, both games on a device; CI green | [slices](waves/WAVE-01-baseline.md) | 2026-12-28 to 2027-01-10 |
| W02 | SDK 53 and 54 | First upgrade steps, `expo-audio` | E02 | Both games on SDK 54 | [slices](waves/WAVE-02-sdk-53-54.md) | 2027-01-11 to 2027-01-24 |
| W03 | SDK 55 to 58 | Current SDK, New Architecture, clean EAS config | E02 | Both games on SDK 58; EAS dev build | [slices](waves/WAVE-03-sdk-55-58.md) | 2027-01-25 to 2027-02-14 |
| W04 | Voices | Free dev voices, provider-neutral casting, no secrets in the app | E03 | Every line plays from the dev provider | stories: E03 all | 2027-02-15 to 2027-02-28 |
| W05 | Both games solid | Match and Memory and Go Fish correct in six languages, with "I don't have it" | E04, E05 | A full Go Fish game in each language | stories: E04.F01, E05.F01-F03 | 2027-02-15 to 2027-03-07 |
| W06 | Typing | Passive / Type modes, guided and independent typing, tutorial | E07, E05 | A Go Fish level played by typing | stories: E07.F01-F02, E05.F04 | 2027-03-08 to 2027-03-21 |
| W07 | Content I | Quality pass and the first new decks | E06 | New decks playable in both games | stories: E06.F01-F02 (first three decks) | 2027-03-22 to 2027-04-04 |
| W08 | War | The third game | E09 | A War game in each language | stories: E09 all | 2027-04-05 to 2027-04-25 |
| W09 | Saved progress | Reliable progress and first rewards | E11 | Progress survives reinstall paths; achievements show | stories: E11 all | 2027-04-26 to 2027-05-09 |
| W10 | Story navigation | Choices-style scenes between games | E08 | Story leads into a game | stories: E08 all | 2027-05-10 to 2027-05-23 |
| W11 | Speaking | Speech recognition, after a spike | E07 | A Go Fish level played by voice | stories: E07.F03 | 2027-05-24 to 2027-06-06 |
| W12 | Catch a Ride | Prototype the runner | E10 | Drive and follow directions | stories: E10.F01 | 2027-06-07 to 2027-06-27 |
| W13 | Beta | Accounts (if chosen), store, analytics, store listings, closed beta | E12-E15 | TestFlight and Play internal beta | stories: E12-E15 | 2027-06-28 to 2027-07-25 |
| later | | AI conversation, new languages, web | E16, E17 | | | |

Dates are tentative, assuming part-time work, and exist so the board's Roadmap has something to show; each milestone carries its wave's due date. They move when waves are re-planned.

W04 and W05 can run in parallel once W03 is done. Content (E06) continues in small slices in every wave after W07.

## What changes the order

- **Backend access** (W04): without the backend code, W04 shrinks to the app side only.
- **Michael's answers** in [OPEN_QUESTIONS.md](OPEN_QUESTIONS.md), especially accounts (W09/W13) and pricing (W13).
- **What the upgrade breaks** (W02-W03): a hard break may add slices.
