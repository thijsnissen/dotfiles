---
name: review
description: Review a code change for correctness, security, contracts, and tests
  when the user asks for a review of a file, diff, commit, or focus area.
disable-model-invocation: true
---

# Review

## Process

1. Find the change from the user's request or the conversation. Ask if unclear.
2. If `REVIEW.md` exists at the repo root, follow it.
3. Review to disprove, not confirm. Verify behavior from code and tests; treat
   confident prose as non-evidence.
4. Check task behavior, edge cases, failure paths, security boundaries,
   contracts, and existing patterns.
5. Check whether tests prove changed behavior.
6. Flag dead code left by the change: unused variables, compatibility shims with
   no consumers, comments narrating removed code.
7. Flag over-engineering: new dependencies duplicating existing capability,
   hand-rolled code covered by the standard library or platform, abstractions
   with one implementation, config nobody sets, wrappers that only delegate.
   Name what to cut and what replaces it.
8. List findings as blockers, then important, then nits. For each: location,
   severity, bug, impact, and fix direction when it changes the next action.
9. End with one sentence on whether the tests run the changed code, and what is
   missing if they do not.

## Rules

- Flag pre-existing problems only if the change reaches or worsens them.
- Do not fix anything.
- **blocker**: must fix before merge.
- **important**: should fix.
- **nit**: minor; the author can ignore it.
- Tests that do not run the changed branch, mock the function under test, or
  assert what the code does instead of what it should do are blockers.
