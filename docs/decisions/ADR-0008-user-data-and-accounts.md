# ADR-0008: User data, progress and accounts

- **Status:** Proposed (question for Michael)
- **Date:** 2026-12-20
- **Wave:** W09 (progress), W13 (accounts)
- **Decider:** Michael

## Context

Progress (levels, stars, unlocks, the user's profile) is stored on the device (`src/utils/appStorage`, AsyncStorage and
`expo-sqlite`). There are no accounts, so progress is lost when a phone is replaced, and subscriptions
([8_MONETIZATION_STRATEGY.md](../8_MONETIZATION_STRATEGY.md)) need some idea of a user. In 2023 Michael prototyped
Firebase (the `firebase` branch). The audience includes children aged 10 and over, which brings children's-privacy rules
(COPPA in the US, GDPR-K in the EU) into any account or analytics design.

## Options

1. Device only, with store-managed subscriptions (no accounts): simplest; progress cannot be restored.
2. Firebase (Auth and Firestore): quick to set up, as prototyped; vendor lock-in.
3. Supabase or similar (Postgres, Auth): open source and self-hostable.
4. Extend the existing Render backend with accounts.

## Decision

Not yet made. Proposed interim: keep progress on the device behind a storage interface (W09), so the choice can be
made later without touching the games.

## Consequences

- Monetization (E13) and cloud sync wait on this decision.
- Any option with accounts needs a privacy review for under-13 users before release.
