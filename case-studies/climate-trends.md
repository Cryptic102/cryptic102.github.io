## Problem

Bangladesh is getting hotter, but how fast, where, and in which months? The records from the Bangladesh Meteorological Department run from 1948 to 2013. Stations opened in different years, and some missing values were filled in by someone, without a note.

## Approach

1. Check every column first. This found wrong units, filled-in values and one station with only five years of data.
2. Measure each station’s trend with Theil–Sen slopes and Mann–Kendall tests, which one strange year can’t bend.
3. Estimate the national rate by comparing each station and month only with itself.
4. Run everything again without the filled-in values.

## Result

The hottest reading of each month rose 0.23 °C per decade, about 1.2 °C from 1961 to 2013. Of 23 stations with long records, 22 warmed. The rise is fastest from May to October. Yearly rainfall shows no clear trend.

## What I learned

**The documentation can be wrong.** The source says rainfall is in centimetres. July would then have five metres of rain. It’s millimetres.

**Filled-in data leaves fingerprints.** Real readings have one decimal place. Values such as 25.48333 were calculated by someone. Dropping them changed the rate from 0.226 to 0.228, so the result holds.

**“No clear trend” is a result.** I report the rainfall answer as plainly as the warming.
