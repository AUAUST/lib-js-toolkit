---
"@auaust/toolkit": minor
---

- Add `error.toMessage`, giving the message of any thrown value
- Change! `error.toError` to write the message of a thrown object or array as `inspect` does, no longer calling its conversion hooks
