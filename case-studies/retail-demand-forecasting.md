## Problem

A grocery chain decides every day how much of each product to send to each store. Too much is waste, too little is an empty shelf. The data covers 54 stores and 33 product families in Ecuador, 3.0 million rows of daily sales.

## Approach

1. Replay the past three times: forecast 16 days using only what was known on the day, then compare with what sold.
2. Set the bar with simple methods: same weekday last week, a weekday average, and Holt-Winters.
3. Train one LightGBM model for all 1,782 series and all 16 days ahead, on recent sales, weekly patterns, promotions, holidays and paydays.
4. Delete all sales after each cut-off and check that no feature changes, so nothing leaks from the future.
5. Turn forecast error into units of excess stock and lost sales.

![Bar charts of forecast error. LightGBM has the lowest RMSLE, 0.388, and the lowest WAPE, 11.9%, against three classical methods.](/assets/images/retail-backtest.webp)

## What I learned

**Error in units is easier to act on.** 11.9% means little to a store manager. About 688,000 fewer mismatched units every 16 days than repeating last week does: 20% less excess stock and 36% fewer lost sales.

**The best average can still be the wrong order.** For perishables the model cuts shortfalls by 38% but leaves 2% more excess stock. If waste costs more than a lost sale, a store should order below the average forecast.

**A strong correlation can still be useless.** Oil price tracks weekly sales at −0.77, but once the model knows recent sales it gives oil almost no weight.
