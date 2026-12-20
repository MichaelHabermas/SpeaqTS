# Open questions for Michael

Answers go into the linked ADR (which then becomes Accepted) or the plan file. Ordered by what blocks work soonest.

| # | Question | Blocks | Where |
|---|---|---|---|
| 1 | Can we have the `.env` values (`API_URL`, `API_AUTH_KEY`), or a dev key for the backend? | Hearing any voice (W01) | [ADR-0006](../decisions/ADR-0006-environment-config.md) |
| 2 | Where does the backend (`speak-js-be.onrender.com`) live, and can we have access to its code? | W04 | [ADR-0005](../decisions/ADR-0005-tts-provider.md) |
| 3 | Is the step-by-step upgrade to SDK 58 OK, using your `expo-53` work as the reference? | W02 | [ADR-0003](../decisions/ADR-0003-expo-upgrade-path.md) |
| 4 | Can `expo-53`, `firebase` and `obj_keys_num_vs_int` be archived (tagged, then deleted) once their useful parts are on `dev`? | Tidy-up | [ADR-0007](../decisions/ADR-0007-legacy-branches.md) |
| 5 | Are you tracking Speaq anywhere else (Jira, Trello)? Anything there that is not in the docs? | Plan accuracy | [ADR-0002](../decisions/ADR-0002-planning-model.md) |
| 6 | Several boxes in `5_PLAN.md` are ticked that we could not find in the code (analytics, offline mode, store, typing, beta). Were they done somewhere else, or planned? | Plan accuracy | [STATUS_AUDIT.md](STATUS_AUDIT.md) |
| 7 | Is the switch to a free development voice (Google free tier or Piper) OK, keeping Polly or choosing later for production? | W04 | ADR-0005 |
| 8 | Accounts and saved progress: device only, Firebase (as prototyped), Supabase, or the Render backend? | W09, W13 | [ADR-0008](../decisions/ADR-0008-user-data-and-accounts.md) |
| 9 | Pricing: the mock-up's single $4.99/month, or the three tiers in the monetization strategy? | W13 | [EPICS.md E13](EPICS.md#e13-monetization) |
| 10 | Which comes first after the upgrade: Go Fish in all languages, typing, or War? | W05-W08 order | [ROADMAP.md](ROADMAP.md) |
| 11 | Do you have native speakers to review content per language? | E06 quality | [EPICS.md E06](EPICS.md#e06-content-expansion) |
| 12 | The "Base" ruleset covers every branch (signed commits, no force push, no deletion). Could it apply to `main` and `dev` only, so merged feature branches can be deleted? | Branch tidiness | [ADR-0001](../decisions/ADR-0001-branching-and-workflow.md#repository-rules) |
| 13 | Apple developer account details for iOS builds (the `TODO` values in `eas.json`). | W03 iOS build | [WAVE-03](waves/WAVE-03-sdk-55-58.md) |
