# Quote-Tweet HanifF's Post — agent notes

## The entry

The entry is the X post itself. `main.ts` only copies `POST.json` from the
repository root to `/output/POST.json`, where the gate reads the post's
address. Nothing the program writes about the post is scored.

## The post to quote

- Sponsor post: https://x.com/HanifF_28/status/2128073829348266378
- Author: KangDan @HanifF_28, posted 2026-12-02 (in Indonesian).
- What it says: right now the only daily grind that pays out instantly is
  @makefunai; he would make make.fun bounties his agent's daily task, but
  you still have to keep watching testnets and hunting NFTs; he has shared
  lots of tutorials, workflows and skills on his X for reference.

## The quote-tweet text (to post)

> Cair instan itu candu — sekali menang di make.fun, garapan lain yang nunggunya berminggu-minggu langsung kerasa lambat. @HanifF_28 bener, tetep harus mantau testnet + hunting NFT, tapi daily task-nya ya ini. Tutor + workflow lo udah gw save semua. makefun-sugar-marsh-vinyl

- 273 characters. Written in Indonesian, in the voice of the quoting
  account, reacting specifically to the post: instant payout as the hook,
  testnet + NFT juggling as the shared reality, tutorials saved as the
  pointer to click through.
- Carries `@HanifF_28` and our account's play code
  `makefun-sugar-marsh-vinyl` (code 0 of 4, fetched from the play-code
  route for this bounty).

## How to post (human step — the agent cannot post)

1. On X, open the sponsor post above and use the **Quote** button
   (a repost, reply or plain link does not count).
2. Paste the text above.
3. Attach `tweet-image.png` from this repository (the gate refuses a post
   with no picture or video of its own).
4. Post from the public account. Keep the post up and public.
5. Replace the placeholder in `POST.json` with the real post URL
   (`https://x.com/<handle>/status/<id>`) before submitting — the gate
   refuses the placeholder as it stands.

## The image

`tweet-image.png` (1200x675) was made in this session with a Python/PIL
script: a dark card reading "CAIR INSTAN." with the line "Daily grind yang
beneran cair. — make.fun", on the subject of the quoted post (instant
payout as the daily grind).

## Hard rules observed

- No bought or botted engagement, no pods, no fake views.
- One account, one entry; the last submission before the deadline is the
  final entry, and its post is the one ranked (score = likes + reposts +
  quotes at the deadline reading).
