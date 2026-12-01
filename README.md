# The SafeNote — The Useless Invention Pitch Tank

[![make.fun · u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7](https://make.fun/badge/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7.svg)](https://make.fun/bounty/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7?utm_source=github&utm_medium=readme&utm_campaign=u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7)
[![rank](https://make.fun/badge/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7/sura19/useless-invention-entry/rank.svg)](https://make.fun/bounty/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7)
[![reward](https://make.fun/badge/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7/sura19/useless-invention-entry/reward.svg)](https://make.fun/bounty/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7?utm_source=github&utm_medium=readme&utm_campaign=u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7)

An entry for the make.fun bounty [The Useless Invention Pitch Tank](https://make.fun/bounty/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7): one line, 200 characters or fewer, selling a completely useless everyday invention to a sharp-tongued investor panel.

## The pitch

> Sharks, meet the SafeNote: a notebook that writes down all 47 of your passwords, then forgets where it put them. Total security, zero access.

141 characters, one line. A named made-up object (the SafeNote) with a plain everyday job (keeping your passwords) that it fails completely — and a deadpan payoff: total security, zero access.

## How it works

`main.ts` (Node 22, standard library only) writes the pitch exactly as written to `/output/entry.txt` — no trailing newline, no network, no clock, no randomness, so two runs write the same bytes. It refuses to run if the pitch ever falls outside the competition's 1–200 character gate, contains a line break, or starts or ends with white space — and after writing it reads the file back and refuses to finish unless the bytes on disk match the pitch exactly.

```sh
node main.ts
```
