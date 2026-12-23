## Problem

English spelling is a poor guide to sound. Speech software still has to say names and new words that no dictionary holds. This project asks which kind of model learns the pattern best, and how much data it needs.

## Approach

1. Split the CMU Pronouncing Dictionary by word, so no test word is ever seen in training.
2. Train five models at seven sizes, from 1,000 to 106,000 words, twice each: 70 runs.
3. Give every model the same training budget.
4. Check each comparison with significance tests, corrected for making many of them.

![Two charts of error against training size. Models with attention do much better with little data, and the lines meet as the data grows](/assets/images/g2p-learning-curves.webp)

## What I learned

**Attention matters most when data is scarce.** With 1,000 words it cuts errors by 21 points. With the full dictionary it cuts them by one.

**The newest design isn’t always the best.** The Transformer trailed the attention RNNs at every size.

**Knowing isn’t choosing.** The Transformer’s five best guesses contain a right answer more often than any other model’s. It just doesn’t always put it first.
