---
"@auaust/toolkit": patch
---

- Add the `@auaust/toolkit/error` module
- Add `isError`, telling native errors from any realm apart from any other value, error-shaped objects included; it is `Error.isError` itself where the runtime has it
- Add `toError`, returning an error as is and wrapping any other thrown value in an `Error` whose message is its `string.toStringOrTag` conversion and whose `cause` is the value
- Add `assertError`, `ensureError` and `whenError`, with their `assert.isError`, `ensure.isError` and `when` entry forms
- Add `string.toStringOrTag`, converting any value with `String` after `valueOf`, giving its `Object.prototype.toString` tag instead of throwing when it has no conversion hook
