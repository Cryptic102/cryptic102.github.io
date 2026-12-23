## Problem

Data structures make sense in a lecture and are easy to forget after it. This project puts three of them to work in one small system: booking a seat on a train.

## Approach

1. Keep the trains in a linked list, because they are added and removed while the program runs.
2. Keep each passenger’s trips in a stack, so the latest trip comes up first.
3. Keep waiting passengers in a queue, so the first to ask is the first served.
4. Compile the unchanged C++ file to WebAssembly, so it runs in a web page.

## Result

A console program with two roles. Admins add trains and work through the waiting list. Passengers book, cancel and look back at their trips. You can run it on the live page without installing anything.

## What I learned

**Pick the structure from the question you’ll ask.** “What was my last trip?” is a stack. “Who’s next?” is a queue.

**A console program waits, but a web page can’t.** The browser version has to pause the program at each question and wake it when you press Enter.

**Bad input is part of the job.** Typing a letter where the menu wants a number makes the original loop forever. The web page notices and offers a restart. Checking input in the program itself is the better fix.
