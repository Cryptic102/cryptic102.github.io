## Problem

A lender has to decide who gets a loan, tell the people it declines why, and show that the decision is fair. A good score on its own does none of that. The data is Home Credit’s: 307,511 applicants and 58.5 million rows of credit history.

## Approach

1. Set aside 15% of applicants (46,127 people) before any training, and take the results only from them.
2. Turn seven linked tables into 1,018 features, then climb a ladder of baselines: average of the outside credit scores, logistic regression, LightGBM on the form alone, LightGBM on everything.
3. Choose the approval cut-off from a profit curve instead of a default 50%.
4. Explain each decision with SHAP reason codes, and turn the model into a one-page points scorecard.
5. Keep gender out of the model and use it only to audit the decisions.

![Three charts: predicted and observed default rates match closely; the riskiest 10% of applicants hold about 40% of defaults; expected profit peaks when 85% are approved.](/assets/images/credit-calibration-profit.webp)

## What I learned

**The cut-off matters as much as the model.** Approving 85.2% of applicants cuts defaults among approved loans from 8.07% to 4.70%. With a 12% margin and 60% loss on a default, both my assumptions, expected profit is 15.2% higher than approving everyone.

**A readable model has a price you can state.** The 12-line scorecard scores 0.747 AUC against 0.796. A lender can now choose, knowing the cost.

**An audit finds things a score hides.** Among people who would repay, 21% of applicants under 30 are declined, against 4% of those over 60. A real lender would need a legal review of age before using this.
