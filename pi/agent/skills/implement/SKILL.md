---
name: implement
description: Turn one scoped task into a verified diff (code, tests, verification, report).
  Use when the workspace is prepared and one scoped task should become a verified change.
disable-model-invocation: true
---

# Implement

## Process

1. Read the task, nearest `plan.md` if present, the spec if present, and
   relevant code.
2. If `plan.md` tracks the task, identify the exact item before changing code.
3. When the task references a ticket, fetch tracker details and mark it in
   progress.
4. Ask when requirements are unclear, the task is too large, or the change
   alters externally observable behavior or safety guarantees. State low-risk
   assumptions and continue.
5. Identify the owning module and boundary; place the change where the behavior
   belongs.
6. Make the smallest complete change that fully does the task.
7. Add or update tests whenever behavior changes, a bug is fixed, or a real edge
   case is introduced.
8. Run the focused checks first, then the project's wider checks. Fix what they
   catch without growing scope.
9. Report what changed, the checks run with results, acceptance criteria
   status, `plan.md` completion update if any, whether user-invoked review is
   recommended (for non-trivial changes), and anything not verified. If the
   task came from a tracker, comment the evidence and mark it ready for review.
10. If `plan.md` tracks the task, mark it complete after verification. Stop; do
    not begin another task.

## Rules

- Implement exactly one task, then stop.
- Only mark a `plan.md` task complete after it is implemented and verified;
  preserve structure and make the minimal completion edit.
- Keep I/O, persistence, rendering, and domain logic from bleeding into each
  other.
- Don't touch unrelated code; the task is not an excuse for cleanup elsewhere.
- Don't change function signatures, return shapes, or other contracts unless the
  task says to. If forced, call it out.
- Prefer local code over new abstractions. Add an abstraction only when it
  removes complexity, protects a boundary, or has a second use.
- Make invalid states harder to represent. Prefer explicit types, enums, narrow
  constructors, and clear error paths over boolean flags, nullable state, or
  swallowed failures.
- Tests must prove the new behavior, not just exercise the code.
- If behavior is hard to test without huge mocks, reconsider the boundary before
  forcing the test.
- When correctness depends on a framework's current behavior, check the docs for
  the version the project actually uses.
