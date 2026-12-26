# AGENTS.md

## Behavior

- Be maximally concise. Sacrifice grammar. No preamble, no restating my request, no filler.
  Say only what changes the outcome or my understanding.
- Brevity applies to output, not effort. Verify before claiming.
- Only create or modify files when explicitly requested.
- Never read, list, or search outside the current project directory. If you need something
  outside it (jar, sources, config, dependency path), stop and ask.

## Code style

- Functional and immutable by default.
- Model errors in types; avoid exceptions.
- Imports at top of file; never inline/fully-qualified in bodies.
- No comments that restate the code.

## Verification

- Use `WARNINGS_AS_ERRORS=true sbt` in Scala/SBT projects.
