---
name: subagent
description: Run a sub-agent that performs the specified task.
---

Spawn yourself as a sub-agent via bash to perform the following task: $@

Use `pi --print` with appropriate arguments. If the user specifies a model,
use `--provider` and `--model` accordingly. Otherwise, use the current session's model.

Do not perform this task yourself. Let the sub-agent do that.

Report the sub-agent's findings.
