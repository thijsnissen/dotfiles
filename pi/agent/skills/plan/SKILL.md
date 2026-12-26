---
name: plan
description: Break a spec, brief, or user instruction into agent-sized tasks, using
  phases only when they clarify larger work, delivered as a doc or inline.
disable-model-invocation: true
---

# Plan

## Process

1. Use the source the user specifies. Reuse the spec's feature slug when a spec
   exists. Read it and relevant code before choosing task
   boundaries. Ask for clarification when missing information would materially change
   the plan. If the input is too vague, stop instead of fabricating tasks.
2. Skip phases for bugs, small features, and short task lists. Use phases for
   multi-system work, long delivery paths, or anything that needs milestones. Name
   each phase with a short title and one-sentence outcome goal. Order phases by
   dependency and risk. Keep phases outcome-based, not layer-based.
3. Break the work into tasks sized for one agent execution.
   - Prefer vertical slices: each slice cuts through all relevant layers
     end-to-end and is independently verifiable.
   - Order tasks by dependency and risk.
   - Add a "Shared decisions" section before the task list for cross-cutting
     choices (naming conventions, API contracts, data models) that would
     otherwise be repeated per task.
   - If phases are used, assign each task to exactly one phase.
   - Tasks with unmet dependencies must name the blocking task or phase.
4. Write the plan to `work/<feature-slug>/plan.md`, creating the directory if it
   does not exist.

For each task, include:

- Phase and phase goal, when phases are used
- Goal
- Context
- Relevant files or references
- Proposed approach
- Acceptance criteria
- Verify
- Out of scope

## Rules

- Each task must carry enough context for an agent with no prior session.
- Acceptance criteria describe outcomes, not implementation steps.
- Verify steps must be concrete and runnable without inventing missing inputs.
- If a task mixes unrelated concerns, split it.
- Include error behavior in the task that owns it.
