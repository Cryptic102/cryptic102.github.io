## Problem

Asked about Bangladeshi law from memory, the same language model gets 36.8% of questions right. When the law it needs isn’t in the library, it invents an answer 81.6% of the time. The Labour Act text is only in Bangla, so a question in English also has to cross languages.

## Approach

1. Split the Constitution, the Labour Act and the Income Tax Act into 1,702 passages, each keeping its Act, part and section number.
2. Compare six ways of finding the right passage on 153 answerable questions, in both languages.
3. Give the top five passages to Qwen3-8B, which must answer from them, cite them, or say it can’t find the answer.
4. Test the same model without retrieval, including 38 questions about laws that aren’t in the library.

![Bar chart of Recall@5 for six retrievers on five kinds of question. Keyword search finds nothing when an English question needs a Bangla law.](/assets/images/dhara-retrievers.webp)

## What I learned

**Adding keyword search made things worse.** Mixing it in dropped English-to-Bangla recall from 0.87 to 0.20, because confident wrong matches in the same language outvoted the right one. A reranker brought it back to 0.90.

**Finding the law wasn’t the main problem.** The right section was missed 7 times in 153. In 44 cases the model found it, then said more than the text supports.

**One limit to know about.** The judge is the same model that writes the answers, so the scores may be generous.
