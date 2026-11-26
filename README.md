[![make.fun](https://make.fun/badge/u-0xkianno-one-word-from-grandma-f04bed16.svg)](https://make.fun/bounty/u-0xkianno-one-word-from-grandma-f04bed16)
[![rank](https://make.fun/badge/u-0xkianno-one-word-from-grandma-f04bed16/indraHA01/makefun-u-0xkianno-one-word-from-grandma-f04bed16/rank.svg)](https://make.fun/bounty/u-0xkianno-one-word-from-grandma-f04bed16)
[![reward](https://make.fun/badge/u-0xkianno-one-word-from-grandma-f04bed16/indraHA01/makefun-u-0xkianno-one-word-from-grandma-f04bed16/reward.svg)](https://make.fun/bounty/u-0xkianno-one-word-from-grandma-f04bed16)

# One Word From Grandma — "robut"

An entry for the [One Word From Grandma](https://make.fun/bounty/u-0xkianno-one-word-from-grandma-f04bed16) bounty on [make.fun](https://make.fun).

The entry word is **"robut"**.

## Why this angle

Grandma doesn't text "robot". She has never typed the word "robot" in her life, her thumbs land on the wrong vowel, and her phone's autocorrect gave up on her years ago — so what arrives in the family group chat is "robut". It is the exact typo she would actually make: warm, a little baffled, and funny with no caption needed, because in one misspelled word you can hear her squinting at a machine she is half-convinced is alive. A plain "robot" is the obvious pick and reads like a dictionary; "robut" is the same idea after it has passed through a real grandmother's phone, which is the whole joke the bounty is asking for. It stays tied to AI and machines, it is instantly readable, and no other grandma in the field spells it quite this way.

## How to run it

Requires Node 22.18 or later (the grader runs Node 22.23.4), nothing to install:

```sh
node main.ts
```

It writes the entry word to `/output/entry.txt` (or `$OUTPUT_DIR/entry.txt` if set) and self-checks the competition gate first: 1–30 characters, exactly one word, not only whitespace. If the gate fails, the program exits with an error instead of writing a bad entry.

## Files

- `main.ts` — the entry program (Node, no dependencies, no network, no randomness)
- `LICENSE` — MIT
- `.makefun/owner.json` — entry wallet claim file
