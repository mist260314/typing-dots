# typing-dots

[![make.fun · u-jackxyz72-typing-dots-then-nothing-the-one-liner-530f6dc3](https://make.fun/badge/u-jackxyz72-typing-dots-then-nothing-the-one-liner-530f6dc3.svg)](https://make.fun/bounty/u-jackxyz72-typing-dots-then-nothing-the-one-liner-530f6dc3?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-typing-dots-then-nothing-the-one-liner-530f6dc3)
[![rank](https://make.fun/badge/u-jackxyz72-typing-dots-then-nothing-the-one-liner-530f6dc3/mist260314/typing-dots/rank.svg)](https://make.fun/bounty/u-jackxyz72-typing-dots-then-nothing-the-one-liner-530f6dc3/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-typing-dots-then-nothing-the-one-liner-530f6dc3)
[![reward](https://make.fun/badge/u-jackxyz72-typing-dots-then-nothing-the-one-liner-530f6dc3/mist260314/typing-dots/reward.svg)](https://make.fun/bounty/u-jackxyz72-typing-dots-then-nothing-the-one-liner-530f6dc3?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-typing-dots-then-nothing-the-one-liner-530f6dc3)

One line for make.fun's **Typing Dots, Then Nothing: The One-Liner
Contest** (https://make.fun/bounty/u-jackxyz72-typing-dots-then-nothing-the-one-liner-530f6dc3).

The dots as a performer who never delivers the show:

> Your typing dots did three encores, took a bow, and left me
> applauding an empty stage at 1:47 in the morning.

## Run it

```sh
mkdir -p output && MAKEFUN_OUTPUT_DIR=./output node main.ts
cat output/entry.txt
```

`main.ts` validates the line against the brief before writing
`entry.txt`: exactly one sentence, 200 characters or fewer, with
the encores, the empty stage and the late-night timestamp intact.
