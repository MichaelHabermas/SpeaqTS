# ADR-0009: Speech recognition

- **Status:** Proposed
- **Date:** 2026-12-20
- **Wave:** W11
- **Decider:** Michael

## Context

The flow mock-up ([Gameplay_Flow.png](../Gameplay_Flow.png)) has an Options screen with **Passive / Type / Voice**
interaction modes and a microphone button in Go Fish. The plan expects learners to earn the right to speak their
answers. Nothing in the code records or recognises speech yet; `app.json` already asks for microphone permission.

Most answers are short and predictable ("Do you have a three?"), so the task is mostly checking a learner's attempt
against a known set of acceptable answers, not open transcription.

| Option | Cost | Notes |
|---|---|---|
| On-device recogniser (iOS Speech, Android SpeechRecognizer, through an Expo module) | free | works offline on many devices; quality and languages vary by phone |
| Groq Whisper large-v3-turbo | ~$0.04 per audio hour; free tier | fast; bills at least 10 s per request |
| xAI Grok STT | $0.10 per audio hour (batch) | |
| OpenAI Whisper | ~$0.36 per audio hour | |

Whisper-style models tend to "correct" what they hear, which can hide a learner's mistakes.

## Options

1. On-device first, with a cloud fallback.
2. Cloud (Groq Whisper) only.

## Decision

Proposed: option 1, compared through a spike in W11 against recordings from real learners in all six languages, scored
against expected answers with fuzzy matching.

## Consequences

- Recordings of children are personal data: nothing is uploaded without consent, and nothing is stored.
