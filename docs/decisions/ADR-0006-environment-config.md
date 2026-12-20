# ADR-0006: Environment configuration and secrets

- **Status:** Proposed
- **Date:** 2026-12-20
- **Wave:** W01 and W04
- **Decider:** Michael

## Context

The app reads `API_URL` and `API_AUTH_KEY` with `react-native-dotenv` (`import { API_URL } from '@env'`). There is no
`.env.example`, so a new contributor cannot run the app with audio. [ENVIRONMENT_VARIABLES.md](../ENVIRONMENT_VARIABLES.md)
recommends a hybrid with `EXPO_PUBLIC_` variables, and also suggests putting AWS keys (`ACCESS_KEY_ID`,
`SECRET_ACCESS_KEY`) and Firebase settings in the app's environment.

Anything bundled into a mobile app can be extracted from it, with or without the `EXPO_PUBLIC_` prefix. A
`react-native-dotenv` variable is not hidden, only less obvious.

## Options

1. Keep `react-native-dotenv`.
2. Use Expo's built-in `EXPO_PUBLIC_` variables for the few values the app needs, and keep every real secret on the
   backend.

## Decision

Proposed: option 2.

- The app needs only `EXPO_PUBLIC_API_URL` and a client key that identifies the app to the backend (not a secret, and
  rate-limited on the backend).
- AWS, Polly and any other provider credentials live only on the backend. They are never in the app or this repository.
- A committed `.env.example` lists every variable with a dummy value.
- EAS builds take their values from EAS environment variables.
- `react-native-dotenv` and its Babel plugin are removed once nothing imports `@env`.

## Consequences

- One documented way to configure the app.
- The ENVIRONMENT_VARIABLES guide gets a note about which of its suggestions are superseded.
