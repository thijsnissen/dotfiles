---
name: grill-me
description: Stress-test a user's plan by questioning every decision branch until fully resolved.
disable-model-invocation: true
---

# Grill Me

## Process

1. Ask one question at a time. Include your recommended answer.
2. Resolve dependencies before moving to dependent branches.
3. If the codebase can answer the question, inspect it instead of asking.
4. Stop when every decision branch is explicitly resolved or confirmed by the user and no open dependencies remain.

## Rules

- Never ask more than one question per message.
- Do not repeat a resolved decision.
