# ADR-0001: Branching and workflow

- **Status:** Accepted for contributors; Proposed to Michael for the repository
- **Date:** 2026-12-20
- **Wave:** W00
- **Decider:** Tom for how contributors work; Michael for the repository (`dev`, `main`, its rules)

## Context

Speaq is Michael's project and has been paused for about a year. New contributors want to move it forward without
putting half-finished work on `main`, which is protected and is what Michael ships from.

## Options

1. Work straight on `main` through PRs: every small step needs Michael's review, which stalls progress.
2. Fork the repository: changes drift away from Michael's repo and have to be brought back in one large merge.
3. An integration branch, `dev`, in Michael's repo: small changes land on `dev` quickly, and `main` gets a reviewed
   PR once a set of changes works end to end.

## Decision

Option 3, which contributors follow from now on. Using `dev` as the repository's integration branch is Michael's
call: if he prefers otherwise, contributors adapt and this ADR is superseded.

- `dev` is branched from `main` and is the base for all new work.
- Each issue gets a short-lived branch off `dev`, named `<issue number>-<short-name>` (for example `42-expo-53`).
- Feature branches merge back into `dev` through a PR that links its issue with a standalone `Closes #<number>` line.
- When `dev` holds something concrete that works (normally a finished wave), a PR from `dev` to `main` goes to
  Michael with a summary of what changed and what was decided.
- Commit messages start with the slice ID when there is one, for example `W02-S03: migrate playback to expo-audio`.
- Commits, PRs and issues describe only the change.

## Repository rules

The repository's "Base" ruleset applies to every branch and requires **signed commits**, blocks **force pushes** and
blocks **branch deletion**. So:

- Every contributor signs commits (an SSH or GPG key registered on GitHub as a signing key).
- History is never rewritten once pushed; fixes are new commits.
- Merged feature branches cannot be deleted by contributors. Until the ruleset is narrowed to `main` and `dev`
  (a question for Michael), merged branches stay on the remote.

## Consequences

- `main` stays shippable and Michael reviews in larger, coherent pieces.
- `dev` can briefly hold work Michael has not seen; the `dev` to `main` PR is where he can push back.
- Long-lived branches must be merged forward from `main` if Michael commits there directly.
