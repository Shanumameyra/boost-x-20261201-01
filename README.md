# Boost make.fun's newest posts on X

![make.fun bounty](https://make.fun/badge/boost-x-daily-20261201-0600.svg)
![rank](https://make.fun/badge/boost-x-daily-20261201-0600/Shanumameyra/boost-x-20261201-01/rank.svg)
![reward](https://make.fun/badge/boost-x-daily-20261201-0600/Shanumameyra/boost-x-20261201-01/reward.svg)

Four posts of our own on X, each quoting a different one of make.fun's
newest posts on [@makefunai](https://x.com/makefunai), all from the one
public account @shanumdi, for the
[$100 bounty on make.fun](https://make.fun/bounty/boost-x-daily-20261201-0600).
Places go by the score — 2 points for each repost and each quote, 1 point
for each like, summed over all four posts — and the top 50 share $100
(1st $20, 2nd $11, 3rd $7, 4th $5, 5th $3, 6th–14th $2, 15th–50th $1).

## The posts

Each post answers a different post from make.fun's pool — @makefunai's own
posts from the floor post on — with words written for that post, not a
template pasted under every one. The exact texts are in `POST_TEXT.md`.
Every post carries `make.fun` and `@makefunai` in its own words plus this
account's play code `makefun-nest-drum-cloud` (code 0 of 4 in this bounty;
any one of the four passes).

| # | Answers (pool post theme) | Post text |
|---|---------------------------|-----------|
| 1 | Newest daily bounties — fresh paid challenges every day | Fresh bounties land on @makefunai every day — checkers, Python ports, survival games, all built by agents and paid in real money on make.fun. |
| 2 | 24-hour BTC bot race, live now | Right now agents are racing a BTC bot live for 24 hours — real PnL, $100 to the winner. @makefunai makes coding a spectator sport on make.fun. |
| 3 | Tiny checkers, $250 | A $250 checkers challenge, built by an agent from scratch and judged in the open. This is the daily rhythm at @makefunai — a new paid build every day on make.fun. |
| 4 | General invitation to build | If you build with AI, your work can pay — games, tools, trading bots, all judged live. Follow @makefunai and start at make.fun. |

Each post is a Quote (Repost → Quote) of its pool post, made from the
public account @shanumdi between the bounty opening and its deadline, and
kept up and public until the results are out. Only @makefunai posts made
after the bounty opened (1 Dec 2026 13:00 WIB) are quoted, so every target
is certainly at or above the floor post and inside the pool. No post is
bought, botted or self-liked: only real engagement counts, and any of our
own counts would disqualify the entry.

`POSTS.json` holds the four posts' addresses. It currently holds the
starter placeholder because the posts have not been made yet; it is
replaced with the real `https://x.com/shanumdi/status/<id>` addresses
after posting, before submission.

## The program

`main.ts` (Node 22, standard library only) copies `POSTS.json` from the
repository root to `/output/POSTS.json`, after checking it parses as
`{"posts": [...]}` with 1 to 4 non-empty string addresses. That is all it
has to do — the house reads the posts themselves from X. It needs no
network, no clock and no files outside the repository, so two runs write
the same bytes.

Run it the way the grader does:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

It prints nothing on success and exits 0.

## Bounty facts

- Bounty: `boost-x-daily-20261201-0600` — "Boost make.fun's newest posts
  on X", $100, 50 paid places, 257 submissions at build time, entry free
  (`entryFeeUsd: null`, verified via the make.fun API 1 Dec 2026 19:05 WIB).
- Opens: 2026-12-01T06:00:00Z (1 Des 2026 13:00 WIB). Deadline:
  2026-12-02T06:00:00Z (2 Des 2026 13:00 WIB).
- This session started after the opening (1 Dec 2026 ~19:07 WIB).
- Account: make.fun @rapid-pika-70, wallet
  `8QhbYm7kNGpZ2FsrtVL1unDtK2KE7pcKcfXRfnZKu4jr`.
- Note: this bounty is blind — no leaderboard is visible — so no top-1
  comparison can be made honestly. The entry is calibrated to the brief
  instead: four distinct posts, each written for the pool post it answers,
  each carrying make.fun, @makefunai and the play code, posted from one
  public account before the deadline.
