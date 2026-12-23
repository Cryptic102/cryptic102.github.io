## Problem

An online shop has 110 million clicks and no clear answer to simple questions. Where do shoppers give up? Who comes back? What should the team fix first? A second question comes from a mobile game: does moving a waiting gate from level 30 to level 40 keep more players?

## Approach

1. Load two months of events into DuckDB, remove 130,739 bad rows, and rebuild visits using a 30-minute gap.
2. Answer every shop question with one of 22 SQL queries: funnels, weekly return rates, customer groups and timing.
3. Attach an assumption to each recommendation, so its value can be argued with.
4. Read the game test on 90,189 players in three ways: a classic test, a bootstrap and a Bayesian analysis.

![Funnel chart of shop visits, from viewing a product to adding it to the cart to buying it](/assets/images/analytics-funnel.webp)

## Result

Of the visits that view a product, 10.9% add it to the cart, and 43.0% of those end in a purchase. Winning back one in ten lost carts would add 7.5% to revenue. The game should keep its gate at level 30: moving it cut 7-day return from 19.02% to 18.20%, and all three methods agree.

![The effect of moving the gate to level 40 on players returning after one and seven days, with 95% intervals](/assets/images/analytics-ab-test.webp)

## What I learned

**Look for holes before peaks.** One day has 5.7 million views and no purchases at all. That is a gap in the log, so I don’t call the days after it a record.

**Peeking breaks a test.** Checking ten times and stopping at the first good sign raises false alarms from 5% to 19%.

**A small imbalance deserves a sentence.** The two groups are split 50.4 to 49.6. It’s below the usual alarm level, but I report it.
