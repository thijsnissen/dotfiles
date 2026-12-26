---
name: show-me
description: Explain the current topic visually with the smallest fitting format, i.e.
  pseudocode, trees, diffs, Mermaid, or a focused HTML artifact.
disable-model-invocation: true
---

# Show Me

## Process

1. Pick the smallest format that makes the point clear; combine formats only
   when one cannot carry the point.
2. When triggers collide, prefer the smallest: pseudocode > call tree >
   file/component tree > diff > Mermaid > HTML.
3. Render the visual next to the brief text it supports; skip the preamble.

## Rules

- Branching logic or an algorithm: text pseudocode.

  ```text
  on(save)
    if content is unchanged
      return cached result
    write new content
    return fresh result
  ```
- Who-calls-whom at runtime: call tree; two-space indent, no punctuation:

  ```text
  submitForm
    createSession
      persistPrompt
      launchAgent
    navigateToSession
  ```

- UI structure: component tree; annotate the modules and state that matter
  with `(path)`:

  ```tsx
  <SessionPage> (apps/example/src/routes/session.tsx)
    useSessionEvents()
    <SessionToolbar>
      <RunSkillButton> (packages/ui)
  ```

- File responsibility or a broad refactor: shallow file tree; box-drawing
  chars, `#` purpose annotations:

  ```text
  src/
  ├── commands/       # parses user actions
  ├── sessions/       # owns session state
  └── transport/      # sends API requests
  ```

- Interaction across three or more actors: Mermaid.

  ```mermaid
  sequenceDiagram
    User->>UI: choose command
    UI->>Daemon: send expanded prompt
    Daemon-->>UI: stream result
  ```

- Change to an existing shape: `diff`, matched to the topic (component tree,
  file tree, call stack, or control flow):

  ```diff
   src/
   ├── commands/
  +│   └── show-me.ts       # expands the slash command
   ├── sessions/
  -└── transport.ts
  +└── transport/
  +    ├── client.ts
  +    └── stream.ts
  ```

- Mostly-new code, a copyable target shape, or when trimming context would
  hide ownership or order: whole code block.
- A visual too dense for Mermaid: one focused HTML file (diagram, infographic,
  or short deck); match the product's colors, type, spacing, and components,
  use real data, support desktop and mobile.
