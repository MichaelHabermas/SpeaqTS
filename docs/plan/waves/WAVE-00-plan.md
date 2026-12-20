# W00 The plan — status: in review

Goal: the project has a plan anyone can pick up: what exists, what is next, in what order, and which decisions are
Michael's. The board and issues mirror this folder.

Where we start (2026-12-20): `main` last changed 2025-11-19. The docs describe the product well, but
[5_PLAN.md](../../5_PLAN.md) ticks many items the code does not have ([STATUS_AUDIT.md](../STATUS_AUDIT.md)). A `dev`
branch was created from `main` for this work ([ADR-0001](../../decisions/ADR-0001-branching-and-workflow.md)).

### [x] W00-S01 Audit the code against the plan (E01.F01.S01)
Goal:  record what the app does today, which branches exist, and how big the TTS content is.
Files: `docs/plan/STATUS_AUDIT.md`.
Check: every "not in code" claim backed by a search of `src/` and `app/`.

### [x] W00-S02 ADRs for the decisions found (E01.F01.S02)
Goal:  write ADRs 0001-0009, Accepted for workflow and planning, Proposed for everything Michael decides.
Files: `docs/decisions/`.

### [x] W00-S03 Epics, roadmap and the first waves (E01.F01.S01)
Goal:  break the PRD, plan and tasks into epics, features, stories and waves; slice W00-W03.
Files: `docs/plan/`.

### [x] W00-S04 Board, labels and milestones (E01.F01.S01)
Goal:  a GitHub project board with the fields in [PLAN_OVERVIEW.md](../PLAN_OVERVIEW.md); labels `epic`, `feature`,
       `slice`, `spike`, `needs-michael`; one milestone per wave.
Check: board views by wave, by epic and by status.
Done 2026-12-20: board https://github.com/users/decagondev/projects/20 with the fields in PLAN_OVERVIEW (`Type` is
       reserved by GitHub, so it is `Work type`) and views Epics, Delivery, Roadmap, Milestones, Features by epic and
       Needs Michael. Labels and milestones W00-W13 (with tentative due dates) in the repo. The board cannot be linked
       to the repo, as it belongs to another account.

### [x] W00-S05 Issues for epics, features and W01-W03 slices (E01.F01.S01)
Goal:  every epic and feature as an issue, features as sub-issues of their epic, W01-W03 slices as sub-issues of their
       feature, each on the board with its fields set, in wave order.
Check: the board's counts match this folder.
Done 2026-12-20: issues #22-#111: 17 epics, 46 features, 27 slices, generated from EPICS.md and the wave files,
       linked as sub-issues and placed on the board with every field set.

### [ ] W00-S06 Questions for Michael (E01.F01.S03)
Goal:  send [OPEN_QUESTIONS.md](../OPEN_QUESTIONS.md) and the board link to Michael; record his answers in the ADRs.
Check: each `[michael]` item answered or explicitly deferred.
