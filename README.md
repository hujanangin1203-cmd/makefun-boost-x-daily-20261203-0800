# Boost X — make.fun's newest posts on X

Entry for the make.fun bounty **Boost X** (`boost-x-daily-20261203-0800`):
quote or reply to make.fun's newest posts on X with up to 4 posts of your
own, liking each make.fun post you answer. The top 50 entries share $100,
scored on the reposts, quotes and likes your posts draw (2 points per
repost or quote, 1 per like).

## The posts

All four posts were made from the public X account **@HujanAngind**, each
one a quote of a different post from @makefunai, in its own words, carrying
make.fun and the play code below. Each make.fun post answered was also liked
from the same account. The addresses are listed in `POSTS.json`:

| # | My post | Quotes |
|---|---------|--------|
| 1 | https://x.com/HujanAngind/status/2128654612555292888 | https://x.com/makefunai/status/2128453766114660654 (Blake Anderson / RizzGPT, $2.4M ARR) |
| 2 | https://x.com/HujanAngind/status/2128655713853706380 | https://x.com/makefunai/status/2128392855664337310 (Daniel Vassallo / FULL SEND racing game) |
| 3 | https://x.com/HujanAngind/status/2128656966583255051 | https://x.com/makefunai/status/2128330735107137993 (Pieter Levels / Fly Pieter, $1M ARR in 17 days) |
| 4 | https://x.com/HujanAngind/status/2128658584498245958 | https://x.com/makefunai/status/2128283798706217384 (Lara Acosta, Jake Ward, Cam Trew / Kleo, $0 to $62K MRR) |

Play code: `makefun-manatee-wardrobe-ranch`

## How the program works

`main.ts` (Node 22, standard library only, no network) reads `POSTS.json`,
checks that it holds a list of 1 to 4 addresses of my own X posts — each
one an `https://x.com/<handle>/status/<id>` address, with no duplicates —
and copies `POSTS.json` unchanged into the output directory. It exits 0 when
the list is valid and fails loudly otherwise. The house reads the posts and
their counts from X itself; nothing this program writes is scored.

Local test:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/boost-x-rewrite-out node main.ts
```

## Files

- `POSTS.json` — the 4 post addresses
- `main.ts` — the validator/copier program
- `README.md` — this file
- `LICENSE` — MIT
