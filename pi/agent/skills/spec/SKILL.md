---
name: spec
description: Write an implementation spec to work/<feature-slug>/spec.md.
disable-model-invocation: true
---

# Spec

## Process

### 1. Align

- Treat the full argument as the request unless the user names a feature.
- Derive a kebab-case feature slug if no name is given.
- Read referenced files and relevant code so the spec fits the project as
  it exists.
- Identify decisions, dependencies, invariants, contracts, and error
  behavior that need review before coding.
- Ask only when a missing decision would materially change the spec and
  code cannot answer it.
- Ask one question at a time, with your recommended answer.
- Continue only when the spec can be written without guessing.

### 2. Write

Write `work/<feature-slug>/spec.md`. Keep simple specs short. Expand only
where decisions, invariants, or interfaces need review.

- **What**: one-paragraph summary.
- **Context**: why this matters, what exists today, links to relevant code.
- **Requirements**: specific, testable statements of what the system must do.
- **Design**: the chosen approach: components, data flow, interfaces, file
  changes.
- **Decisions**: choices the agent would otherwise make alone. For each,
  state the choice, alternatives considered, why this one, and whether it is
  reversible. Mark assumptions as `Assumption:`.
- **Versions** *(when relevant)*: runtimes, services, frameworks, and
  dependencies the implementation relies on, with the current stable/LTS
  choice and source.
- **Invariants** *(when relevant)*: what must not break, and how to check it.
- **Error Behavior** *(when relevant)*: failure paths, error shapes, recovery.
- **Testing Strategy**: what proves the change works.
- **Out of Scope**: what this spec deliberately does not cover.

## Rules

- Write one implementation spec that combines requirements and design.
- Smallest safe change that fully solves the problem.
- If two implementations would behave differently, specify the default.
- Match existing patterns in the codebase. If the spec proposes a new
  pattern, justify it explicitly.
- If the spec is getting long, split the task instead of expanding the
  document.
