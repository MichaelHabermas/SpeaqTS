# ADR-0005: Text-to-speech provider and audio caching

- **Status:** Proposed
- **Date:** 2026-12-20
- **Wave:** W04
- **Decider:** Michael

## Context

Every spoken line goes from the app to the backend (`POST {API_URL}/api/audio` with the sentence, a Polly voice name
and a hashed key). The backend returns the audio, from its cache when it has the line, otherwise from Amazon Polly. The
app keeps its own local cache too. The backend's code is not in this repository.

The AWS free tier that made Polly free has ended. We counted the app's full content space
([STATUS_AUDIT.md](../plan/STATUS_AUDIT.md#tts-content-size)): about 171,000 unique sentences and 6.5 million characters,
or about 13 million characters once each line is voiced by a male and a female voice. Voicing everything once would cost
roughly $52 with Polly standard voices or $207 with Polly neural voices (what the app uses), and is a one-off cost,
because the backend caches each line forever. In practice only the lines people play get voiced.

Bundling all the audio in the app is not practical: about 343,000 MP3 files is several gigabytes.

| Option | Cost for ~13M chars | All 6 languages | Notes |
|---|---|---|---|
| Amazon Polly neural (current) | ~$207 | yes | voices already mapped per character |
| Amazon Polly standard | ~$52 | yes | lower quality |
| Google Cloud TTS Neural2 | ~$190; 1M chars free every month | yes | the free tier renews monthly, not a trial |
| Google Cloud TTS Standard | ~$36; 4M chars free every month | yes | |
| xAI Grok TTS | ~$195 | yes (25+) | few voices, no free tier |
| Groq (Orpheus) | n/a | no (English and Arabic only) | ruled out |
| Piper (open source, self-hosted) | $0 plus hosting | yes | runs on CPU next to the backend |
| On-device (`expo-speech`) | $0 | yes | voice and quality vary by phone; no stable character voices |

## Options

1. Stay on Polly neural for everything.
2. Put the provider behind an interface in the backend. Use a free provider (Google's monthly free tier, or Piper) in
   development, and choose the production voice by listening tests.
3. Move to on-device speech: free, but loses the character voices that the product depends on.

## Decision

Proposed: option 2, keeping the lazy "voice once, cache forever" design. The app keeps sending the same request; the
cache key gains the provider and voice, so switching providers never serves the wrong audio.

## Consequences

- Needs the backend's code (open question for Michael).
- The character-to-voice mapping (`src/data/characters.ts`, `PollyVoice`) becomes provider-neutral.
- A pre-generation job for the most common lines (cards, first levels, incidentals) can come later, once costs are known.
