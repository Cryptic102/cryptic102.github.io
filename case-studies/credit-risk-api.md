## Problem

A model in a notebook helps nobody. To be used, it has to answer requests quickly, refuse bad data, be replaceable without breaking anything, and warn someone when the world changes. This project takes the credit risk model and builds that around it.

## Approach

1. Define a contract of 26 form fields with types and ranges. Training and serving share the same code, so they can’t drift apart.
2. Train with one command, and log the runs in MLflow.
3. Put a quality gate in front of production: AUC, calibration, fairness, speed, and no worse than the current model.
4. Serve it with FastAPI in Docker. Every push runs 59 tests, builds the image and tests the running container.
5. Compare live requests with the training data to catch drift.

## What I learned

**A gate is only useful if it says no.** I trained a second model without the credit bureau scores. It fell to 0.717 AUC and the gate blocked it.

**More questions don’t mean a better model.** Asking applicants for four more columns changed AUC by −0.002, so I left them out of the form.

**The contract caught a real error.** One of Kaggle’s 48,744 test applicants has a region rating of −1. The API rejects it instead of scoring it.

**One limit to know about.** The response time is measured inside the service, without network time.
