---
name: skill
description: Create or revise a SKILL.md file when a user wants to build or improve a skill.
disable-model-invocation: true
---

# Skill

## Process

1. Define what the skill does, when it triggers, and what it does not do. Clarify with the user if ambiguous.
2. Write a `name` and `description` frontmatter field: one sentence saying what the skill does and when to invoke it.
3. Structure the file: `# Title`, `## Process`, `## Rules` — no prose outside these three sections.
4. Audit the draft against Rules.
5. Tighten until nothing can be removed without losing correctness.

## Rules

- Write for an agent to execute, not a human to read.
- Do not tell the agent what it already knows.
- If you do not need it, leave it out.
- Every enumeration item is necessary, not illustrative.
- Prefer the simplest wording that still improves outcomes.
- If it does not change behavior, remove it.
