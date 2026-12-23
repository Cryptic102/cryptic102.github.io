## Problem

Most people stop tracking expenses because typing them in is a chore. XpenceX lets you say it, type it the way you talk, in English or Bangla, or take a photo of the receipt.

## Approach

1. Send text, voice or a photo to Google Gemini and ask for a fixed structure back: title, amount, category and date.
2. Save it in Firestore under the user’s own account, with rules that let only the owner read or change it.
3. Build the screens in React and TypeScript: dashboard, reports, budget, and Excel import with a review step before anything is saved.

## Result

A working app on Vercel with accounts, charts, budget warnings, a daily reminder, several currencies and a dark theme. The public version runs without a Gemini key, so the AI features are off there. They work when you run it with your own key.

## What I learned

**Ask an AI model for structure, not sentences.** A fixed format can be checked and saved. A friendly paragraph can’t.

**A key in the browser isn’t a secret.** That’s why the public demo has none. The next step is to move the AI calls behind a small server.

**The database guards the data.** The web settings are public by design, so the security rules decide who can see what.
