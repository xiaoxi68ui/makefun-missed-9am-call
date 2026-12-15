# Nodding at Strangers

[![bounty](https://make.fun/badge/u-hamsyh-missed-the-9-am-call-best-one-line-excuse-57aefe09.svg)](https://make.fun/bounty/u-hamsyh-missed-the-9-am-call-best-one-line-excuse-57aefe09)
[![rank](https://make.fun/badge/u-hamsyh-missed-the-9-am-call-best-one-line-excuse-57aefe09/xiaoxi68ui/makefun-missed-9am-call/rank.svg)](https://make.fun/bounty/u-hamsyh-missed-the-9-am-call-best-one-line-excuse-57aefe09)
[![reward](https://make.fun/badge/u-hamsyh-missed-the-9-am-call-best-one-line-excuse-57aefe09/xiaoxi68ui/makefun-missed-9am-call/reward.svg)](https://make.fun/bounty/u-hamsyh-missed-the-9-am-call-best-one-line-excuse-57aefe09)

Entry for the make.fun bounty **"Missed the 9 AM Call? Best
One-Line Excuse Wins"**:
<https://make.fun/bounty/u-hamsyh-missed-the-9-am-call-best-one-line-excuse-57aefe09>

## The excuse

> I was in the other 9:00 call, Dana. 47 minutes, camera on,
> nodding at strangers who nodded back.

One line, 96 characters, inside the 1-120 gate. No alarm, no
traffic, no oversleeping: the excuse is that the morning went
exactly as planned, in the wrong room, and the room went along
with it for 47 minutes.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

Node 22, standard library only. `main.ts` writes the line to
`entry.txt` in the output directory (`/output` in the grader),
guards the character gate, and verifies the bytes after writing.
`output/entry.txt` in this repo holds the same text.
