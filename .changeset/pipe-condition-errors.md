---
"@auaust/toolkit": minor
---

- Change! `pipe` and `pipeAsync` to wrap an error thrown by a step's condition in a `PipelineError`, its `fn` being the condition
  Migrate: where a condition's own error is caught, read it from the `cause` of the `PipelineError`.
