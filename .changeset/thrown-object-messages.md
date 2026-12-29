---
"@auaust/toolkit": minor
---

- Change! `toMessage` and `toError` to describe a thrown object by its own string `message`, otherwise by its `String` form, no longer by what `inspect` writes, making both several times smaller in a bundle
  Migrate: where a message must show the fields of a thrown object without a `message`, call `inspect` from `@auaust/toolkit/string` on it.
- Fix `toMessage` and `toError` throwing on an error whose `message` accessor throws, and `isError` throwing on an unreadable object where the runtime lacks `Error.isError`
