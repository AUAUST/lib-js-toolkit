---
"@auaust/toolkit": patch
---

- Change `randomUint32`, and through it `random`, `randomInteger`, `randomFloat`, `shuffle`, `toShuffled` and `sample`, to draw 256 words from the host at a time: a test mocking `crypto.getRandomValues` one word at a time must fill the whole array
- Fix `randomUint32` returning `0` once after the host's generator failed on its first draw
