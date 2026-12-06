---
"@auaust/toolkit": minor
---

- Remove! The `forwarder` module, its `@auaust/toolkit/forwarder` entry and the root `forwarder` namespace
  Migrate: Replace `forward(target, ...)` with `composer.compose(target, ...)`, and `forwardMethods(target, source, ...)` with `composer.compose(target, composer.forwardMethods(source, ...))`, likewise for properties; `forward.as` becomes `composer.forwardAs`.
- Remove! The singular `methodForwarder` and `propertyForwarder`, array inputs and the `enumerable` and `configurable` forwarding options
  Migrate: Pass each member as its own argument to `composer.forwardMethods` or `composer.forwardProperties`.
- Change! Forwarded methods are non-enumerable, writable data properties always calling the source as `this`; key-sourced ones need the target as `this`, as class methods do
  Migrate: Call a key-sourced forwarded method on its target instead of a detached reference.
- Change! Forwarded members are configurable, and forwarded properties throw a `TypeError` when the source rejects a write
- Fix forwarded properties to throw a `TypeError` when their key source is `null` or `undefined`
