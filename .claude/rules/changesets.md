---
paths:
  - .changeset/**
---

<!-- @reference @auaust/engrenage/metalbrain/rules/changesets.md -->

# Changesets

## Changeset format

The gate checks each changeset against this section:

```md
- <Verb> <change, imperative>
- <Verb>! <breaking change>
  Migrate: <action>
- <Verb>! <breaking change>
  Migrate:
  1. <step>
```

| Verb        | Change                                                                           |
| ----------- | -------------------------------------------------------------------------------- |
| `Add`       | A new capability                                                                 |
| `Change`    | A change to existing behavior, a rename, replacement or new requirement included |
| `Deprecate` | A capability kept for now and set to be removed                                  |
| `Remove`    | A capability removed                                                             |
| `Fix`       | A bug fixed                                                                      |
| `Secure`    | A vulnerability fixed                                                            |

| Bump    | Applies to                          |
| ------- | ----------------------------------- |
| `major` | From `1.0.0`, each breaking change  |
| `minor` | Below `1.0.0`, each breaking change |
| `patch` | Below `1.0.0`, every other change   |

A changeset bumping a package to the bump its breaking changes take holds a `<Verb>!` line, and one holding a `<Verb>!` line bumps a package to at least that bump.

A `Migrate:` note holds at most 50 words, code spans and paths included, and 5 numbered steps.

## Not checked by tools

- One line per user-facing change, stating what changes for users without implementation detail; `!` on each breaking change.
- Bump `major` only on the user's explicit decision.
- A `Migrate:` note only for an action a consumer must perform that neither sync nor an automation always run performs; split a migration past the note's caps into smaller changes, a line each.

<!-- @end -->
