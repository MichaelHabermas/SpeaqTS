# How the plan works

This folder turns Speaq's product documents ([PRD](../1_PRD.md), [plan](../5_PLAN.md), [tasks](../9_TASKS.md),
[pedagogy](../4_PEDAGOGY.md), [monetization](../8_MONETIZATION_STRATEGY.md)) into ordered, sized work. Those documents
stay as written: they are Michael's product thinking. This folder says what to build next and in what order.

| File | What it holds |
|---|---|
| [STATUS_AUDIT.md](STATUS_AUDIT.md) | What the code actually does today, compared with the plan's ticked boxes |
| [EPICS.md](EPICS.md) | Every epic, its features and their user stories, with acceptance criteria |
| [ROADMAP.md](ROADMAP.md) | The waves in order, with goals and exit criteria |
| [waves/](waves/) | One file per wave planned to slice level |
| [OPEN_QUESTIONS.md](OPEN_QUESTIONS.md) | Decisions waiting on Michael |
| [../decisions/](../decisions/) | Architecture Decision Records (ADRs) |

## 1. Vocabulary

```mermaid
flowchart TB
    E["EPIC<br/>a big capability, several waves<br/>E05 Go Fish"]
    F["FEATURE<br/>a visible chunk of an epic, 1-3 waves<br/>E05.F02 Go Fish in all six languages"]
    S["USER STORY<br/>one learner- or developer-visible outcome<br/>E05.F02.S01 As a Spanish learner I can play every Go Fish level"]
    L["SLICE<br/>smallest mergeable step, about 30-120 minutes, has a check<br/>W05-S02 fill Spanish request/response maps"]
    W["WAVE<br/>a time-box that groups slices and ends in a demo<br/>W05 Go Fish everywhere"]
    E --> F --> S --> L
    W -. "schedules" .-> L
```

| Level | ID format | Size | GitHub |
|---|---|---|---|
| Epic | `E05` | several waves | issue, label `epic` |
| Feature | `E05.F02` | 1-3 waves | issue, label `feature`, sub-issue of its epic |
| User story | `E05.F02.S01` | 1-5 slices | listed in [EPICS.md](EPICS.md) and in its feature's issue |
| Slice | `W05-S02` | about 30-120 minutes, under ~200 changed lines | issue, label `slice`, sub-issue of its feature, in its wave's milestone |
| Wave | `W05` | ends in a demo on a device | milestone |
| Spike | `W11-S01 [spike]` | time-boxed | a slice whose output is a decision (usually an ADR), not code |
| Bug | `BUG-0001` | | issue, label `bug` |

Epics say **what**; waves say **when**. A wave can pull slices from several epics.

## 2. Rolling-wave detail

The next waves (W00 to W03) are planned down to slices. Later waves are planned to story level in [ROADMAP.md](ROADMAP.md)
and sliced when the wave before them closes, because the upgrade and Michael's answers will change them. This is
deliberate, not unfinished.

## 3. Slice template

```text
### W02-S03 Port playback to expo-audio            (story E02.F02.S01)
Goal:      one sentence.
Files:     the files expected to change.
Steps:     numbered, small.
Check:     how you know it works (test, type-check, manual run on a device).
```

## 4. Definition of Ready (before starting a slice)

- Its story and acceptance criteria are written.
- Any decision it depends on has an Accepted ADR, or the slice is a spike.
- The check you will use is known.

## 5. Definition of Done (before merging to `dev`)

1. `npm run typeCheck` and `npm run lint` pass.
2. Tests pass, and new logic has a test (once the test harness lands in W01).
3. The app starts, and both games are playable on at least one device or simulator for changes that touch runtime code.
4. Docs updated: an ADR if a decision changed, the wave file's slice marked done with a line on what happened.
5. The PR body has a standalone `Closes #<issue>` line.

## 6. Working a ticket

1. Pick a Todo slice in the current wave, assign yourself, and move it to **In progress**.
2. Branch from `dev`: `<issue number>-<short-name>`.
3. Commit with the slice ID: `W02-S03: port playback to expo-audio`.
4. Open a PR into `dev` with `Closes #<number>` and move the card to **In review**.
5. Merge; the card moves to **Done**. **Blocked** always names what it is waiting on.

See [ADR-0001](../decisions/ADR-0001-branching-and-workflow.md) for how `dev` reaches `main`.

## 7. Board fields

| Field | Type | Values |
|---|---|---|
| Status | single select | Backlog, Todo, Blocked, In progress, In review, Done |
| Work type | single select | Epic, Feature, Slice, Spike, Bug, Chore |
| Plan ID | text | `E05`, `E05.F02`, `W02-S03`, `BUG-0001` |
| Story | text | `E05.F02.S01` (slices only) |
| Epic | single select | E01 to E17 with their names |
| Wave | single select | W00 to W13, Later |
| Priority | single select | P0 Critical, P1 High, P2 Medium, P3 Low |
| Size | single select | XS (<1h), S (1-2h), M (half day), L (1-2 days), XL (split it) |
| Estimate (h) | number | hours |
| Area | single select | Platform, Audio, Gameplay, Content, UI/UX, Backend, CI and tooling, Docs and planning, Monetization, Analytics, Release |
| Game | single select | Match and Memory, Go Fish, War, Catch a Ride, Story navigation, Cross-game, None |
| Language | single select | All, English, Spanish, French, Italian, German, Russian |
| Platform | single select | iOS and Android, iOS, Android, Backend, None |
| Decision | single select | None, Needs Michael, Needs ADR, Decided |
| ADR | text | `ADR-0005` |
| Risk | single select | Low, Medium, High |
| Blocked by | text | issue number or what it waits on |
| Start date, Target date | date | |

Waves are also milestones, and epics, features and slices are linked as parent and sub-issues, so the board's
built-in Milestone, Parent issue and Sub-issues progress fields work too.

## 8. Status markers in plan files

`[x]` done · `[~]` in progress · `[ ]` not started · `[spike]` investigation whose output is a decision ·
`[michael]` waiting on Michael.
