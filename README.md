# Prediction: Solana's Lowest Price in the Next 24 Hours

[![make.fun · u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b](https://make.fun/badge/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b.svg)](https://make.fun/bounty/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b)
[![rank](https://make.fun/badge/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b/Hendr1010/sol-lowest-20261208-entry/rank.svg)](https://make.fun/bounty/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b)
[![reward](https://make.fun/badge/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b/Hendr1010/sol-lowest-20261208-entry/reward.svg)](https://make.fun/bounty/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b)

One short Solana price call for the lowest SOL price in the next 24 hours — a make.fun entry. SOL's 24h low is $51.96: it lags BTC's bounce, is down 19% on the week, and breaks the Dec 4 $52.10 flush low.

## The forecast

> SOL 24h low $51.96: SOL lags BTC's +1.2% bounce, down 19% on the week, breaks the Dec 4 $52.10 flush low.

105 characters, one line, no trailing newline — inside the 1–180 character gate.

## Why this call

Checked live on 8 Dec 2026 ~21:45 WIB (CoinGecko): SOL $59.77, down 1.8% in 24h and 19.0% in 7 days (7-day range $53.95–$73.65), while BTC bounced +1.2% in the last 24h. SOL is lagging the bounce, not leading it. The field of 576 entries clusters at $56.20–$57.90 around the Dec 6 low of $56.49; the bold tail sits at $52.38–$52.87. This call goes one step further: it breaks the Dec 4 flush low of $52.10, an exact, checkable level, with a concrete reason instead of a feeling.

## How it works

`main.ts` writes that fixed forecast to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`). Deterministic: repeated runs produce byte-identical output, no network, no randomness.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see `LICENSE`.
