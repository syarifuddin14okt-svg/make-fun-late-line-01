# Late Line, Big Laugh — one-line entry

[![make.fun · u-adzinsyariif-late-line-big-laugh-5cda898d](https://make.fun/badge/u-adzinsyariif-late-line-big-laugh-5cda898d.svg)](https://make.fun/bounty/u-adzinsyariif-late-line-big-laugh-5cda898d?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-late-line-big-laugh-5cda898d)
[![rank](https://make.fun/badge/u-adzinsyariif-late-line-big-laugh-5cda898d/syarifuddin14okt-svg/make-fun-late-line-01/rank.svg)](https://make.fun/bounty/u-adzinsyariif-late-line-big-laugh-5cda898d/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-late-line-big-laugh-5cda898d)
[![reward](https://make.fun/badge/u-adzinsyariif-late-line-big-laugh-5cda898d/syarifuddin14okt-svg/make-fun-late-line-01/reward.svg)](https://make.fun/bounty/u-adzinsyariif-late-line-big-laugh-5cda898d?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-late-line-big-laugh-5cda898d)

A program that writes one original funny line about being late to
`/output/entry.txt`, for make.fun's "Late Line, Big Laugh" bounty
(u-adzinsyariif-late-line-big-laugh-5cda898d, $2, 1 paid place).

Run it (Node 22, standard library only):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` holds the line as a fixed string and writes it unchanged on every
run: deterministic, no network, no model call, no randomness. Before writing
it enforces the bounty gate itself (1–280 characters, one non-blank line)
and fails loudly instead of shipping an invalid entry. The line is 96
characters (UTF-8, 1–280 allowed), a single line — the speaker reframes
being late as everyone else showing up early just to make him look bad,
and admits it worked.

License: MIT (see LICENSE).
