# ADR-0002: Planning model

- **Status:** Accepted for contributors; Proposed to Michael for the repository
- **Date:** 2026-12-20
- **Wave:** W00
- **Decider:** Tom for contributor planning; Michael for the repository's issues, labels and milestones

## Context

The original plan ([5_PLAN.md](../5_PLAN.md), [9_TASKS.md](../9_TASKS.md)) is a list of phases and checkboxes. Many
boxes are ticked for work that is not in the code (see [STATUS_AUDIT.md](../plan/STATUS_AUDIT.md)), and nothing says
what order to do things in or how big each item is. Michael may be tracking elsewhere (for example Jira).

## Options

1. Keep the checklists and tick boxes as work lands.
2. Restructure into epics, features, user stories, slices and waves, tracked as GitHub issues on a project board.

## Decision

Option 2, as described in [PLAN_OVERVIEW.md](../plan/PLAN_OVERVIEW.md). The issues, labels and milestones were
created in the repository before Michael saw the model; if he prefers another tracker or shape, they are closed or
reshaped and this ADR is superseded.

- Epics (`E05`) say **what**; waves (`W05`) say **when**.
- Epics and features become GitHub issues, with features as sub-issues of their epic.
- Slices become issues once their wave is planned in detail (rolling-wave planning), as sub-issues of their feature.
- Waves are GitHub milestones.
- The board lives on a contributor account for now and moves to Michael's account later. All work items are real
  issues in this repository, never board-only draft cards, so the move only re-adds issues and copies field values.
- The original documents stay as written; they are Michael's product thinking. The plan files reference them.

## Consequences

- Every change can be traced back to a story and an epic.
- The plan must be kept in step with the issues. The plan files are the source of truth for scope; the issues are the
  source of truth for status.
- If Michael uses another tracker, the issue IDs (`E05.F02`, `W03-S04`) make mapping straightforward.
