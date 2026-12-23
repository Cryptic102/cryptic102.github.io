## Problem

A university library has three kinds of people with different needs. Students look for books, librarians handle loans and fines, and admins manage accounts. One system has to serve all three and keep each in the right place.

## Approach

1. Design six tables in MySQL: users, books, loans, reservations, fines and an activity log.
2. Write the pages in PHP, with hashed passwords, prepared statements and a role check on every action.
3. Put the library’s rules in one file: 14-day loans, 5 taka for each day late, and a fair waiting line for reserved books.
4. Run the demo on a WebAssembly build of PHP, so visitors can use the real code without a server.

## Result

A complete system you can open and use. Log in with one click as a student, librarian or admin, borrow a book, return it late and see the fine appear.

## What I learned

**A waiting line needs rules for every exit.** When a copy comes back, it goes to the first person waiting. If they cancel, it passes to the next.

**A thin layer can replace a database.** The demo swaps MySQL for SQLite behind the same function calls, so the pages didn’t have to change.

**Check the role on the server.** Hiding a button isn’t security.
