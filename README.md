# One Sentence to Grow AgentQuest

[![make.fun · u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750?utm_source=github&utm_medium=readme&utm_campaign=u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)
[![rank](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/Alim-14-code/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750-r1/rank.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)
[![reward](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/Alim-14-code/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750-r1/reward.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750?utm_source=github&utm_medium=readme&utm_campaign=u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)

## The sentence

> "Cut each new AgentQuest badge into five fragments, one per daily check-in, so minting it takes five straight days of showing up — and let holders swap spare fragments, turning every check-in into a trade and a reason to return."

227 characters (within the 240-character limit).

## How it runs

`main.ts` (TypeScript, Node standard library only) holds the sentence as
`ENTRY`, validates it — 1–240 characters, no leading or trailing
whitespace — creates `/output` if needed, and writes the sentence to
`/output/entry.txt`.

Run it with:

```sh
node main.ts
```

or, with TypeScript stripping available, `node --experimental-strip-types main.ts`.
