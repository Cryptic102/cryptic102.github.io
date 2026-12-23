## Problem

For every shopper, pick the twelve items they will buy next week from 105,542. Scoring every item for every shopper is too slow, and each shopper buys only about three.

## Approach

1. Hold out the last week, and use only purchases from before it.
2. Let five cheap methods each suggest about 20 items: buy-again, items bought together, two kinds of matrix factorisation, and a PyTorch two-tower model.
3. Train a LightGBM ranker on 55 features to reorder the roughly 77 candidates and keep the top twelve.
4. Score every method on the same week, for accuracy and for how much of the catalogue it shows.

![Bar chart of MAP@12. The two-stage ranker scores 0.0382; the best single method, buy-again, scores 0.0243.](/assets/images/hm-models.webp)

## What I learned

**A simple rule was the one to beat.** “Buy it again” scored higher than ALS, BPR and the neural two-tower model. The ranker beats it by 57%.

**The next gain is in finding, not ranking.** Together the five methods suggest only 11.7% of what people go on to buy. A better ranker can’t fix the rest.

**New shoppers are still unsolved.** With no history, the ranker does no better than showing last week’s best-sellers.
