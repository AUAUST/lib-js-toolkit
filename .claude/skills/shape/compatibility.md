<!-- @reference @auaust/metalbrain/shared/compatibility.md -->

# Compatibility

To tell whether a consumer is known, search each repository you can reach, those the planning sheet registers included; an absence you could not check is no finding.

- **An upgrade: code bringing input written for a contract's former version to its current form.** Sound to add, and kept, while a known consumer needs it; removed once none does.
- **Any other part of a package's public contract your change makes meaningless or replaces, below `1.0.0`.** Without a known consumer, remove it as a breaking change your outcome states, never kept beside its replacement or as a no-op; with one, weigh removing it against keeping it by its cost (§Design criteria › Cost).
- **Any other code only moving consumers off a former release.** Keep or add it only when cheap, contained and worth more maintained than a changelog migration note, which may ask a consumer's agent for a one-off script; write the note when the code would rest on guessing consumers' projects.

<!-- @end -->
