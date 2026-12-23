## Problem

People in Dhaka and seven other cities can see how bad the air is now. They also want to know about tonight and tomorrow morning, and how far to trust the answer.

## Approach

1. Fetch 92 days of hourly dust levels for the chosen city.
2. Train 24 small models in the browser, one for each hour ahead, on the last 60 days.
3. Give each one only what would be known at the time: the latest value, the same hour on earlier days, the daily average and the time of day.
4. Replay the last 14 days and show the average miss beside two simple guesses.

## What I learned

**Show the error next to the forecast.** The page tests itself on every visit, so the score always belongs to the city and the week on the screen.

**One model per hour beats a chain.** Feeding a model its own guesses lets mistakes grow. Twenty-four separate models avoid that.

**Know what the data is.** The values are estimates on a grid about 45 km wide, not street sensors. They show the trend, not the air at your door.
