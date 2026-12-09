# Usability Test Report: Usports

Fall 2026 · Test dates: December 4, December 7

## Summary

Two Calvin students tested Usports on a phone using our [test script](test-script.md), which has nine tasks: create an account, set up a profile, find a game, check the roster, clear the filters, join and leave a game, host a game, confirm the hosted game is listed, and reset a forgotten password. The participant completed every task. Two tasks took some guessing: finding the button to host a game, and finding the link to create an account. Their overall impression was that the app is "pretty solid," and they said they would use it. Their strongest request was a way to mark games by gender (men's, women's, or co-ed).

## Participants Background
### Participant 1
- Plays soccer about once a month.
- Has no current way to find pickup games, and has wanted to play before but could not make it fit their schedule.
- Does not use any app to find games or events.
- Cares most about **who** is going and **where** the game is.

### Participant 2 (based on updated usability test script)
- Plays intramural Volleyball and Basketball occasionally
- Usually finds out about games through group chats on WhatsApp and GroupMe
- Just ended up not playing
- Does not use any apps to find games or events.
- Cares most about who is going and skill level.

## Task Results

| # | Task | Participant 1 | Participant 2|
|---|------|--------|--------|
| 1 | Get started (create an account) | Completed with difficulty: the "Create an account" link was hard to see | Same issue as Participant 1 |
| 2 | Make yourself known (set up profile) | Completed | Completed (no profile picture set) |
| 3 | Find a game | Completed | Completed |
| 4 | Check the roster | Completed | Completed |
| 5 | See everything again (clear filters) | Completed | Completed |
| 6 | Try it out (join, then leave) | Completed | Completed (experienced some lag, and noticed 2 errors that were displayed) |
| 7 | Be the organizer (host a game) | Completed with difficulty: had to guess which button creates a game | Completed |
| 8 | Double-check (find the hosted game) | Completed | Completed |
| 9 | Locked out (reset password) | Completed | Completed |

## Problems Found and Fix Plan

| Problem | Severity | Fix plan | Issue |
|---------|----------|----------|-------|
| The button to host a game is not obvious. It is an unlabeled "+" set apart from the other tabs at the bottom of the screen. | High | Give the button a clear label, such as "Host". Consider the participant's idea of moving other navigation to the top so the host button stands alone at the bottom | TBD |
| The "Create an account" link on the sign-in screen is hard to see. | High | Make it a clear, high-contrast button instead of a small text link. | TBD |
| A host sees a "Leave Game" button on their own game, but the app does not let a host leave. | High | Show the host a "Cancel game" button instead of "Leave Game". | [#101](https://github.com/trekkateer/usports/issues/101) |
| Hosts cannot tell which games in the list are theirs. | Medium | Add a "You're hosting" badge to the host's own games. | TBD |
| Games are not sorted. The participant expected the closest games first. | Medium | Sort games by start time now. Sorting by distance needs map locations for venues, which the app does not store yet, so that comes later. | TBD |
| There is no way to host a game open to every skill level. | Low | Add an "All levels" choice when hosting a game. | TBD |
| There is no way to mark a game as men's, women's, or co-ed. Participant 1 felt strongly torn about this. | Feature request | Discuss with the team and stakeholders before building it. | TBD |
| The sign-up button is hard to find on the sign-in screen (top header always says "Sign In") and is hidden when the on-screen keyboard is active. | High | Move the sign-up button to a clearer, more prominent position where it stays visible even when the keyboard is pulled up. | TBD |
| Top alert banners (e.g., "participant not found," "internal server error," or "participant has already joined") push game cards downward, and adding more cards crowds the bottom navigation bar so they aren't easily distinguishable (especially for the glass screen display on iOS). | Medium | Display alert banners as overlays and disappears after timeout instead of shifting cards down, and add bottom padding above the navigation bar so buttons are easier to see. | TBD |
| Noticeable lag/delay when pressing buttons like Join Game (takes ~6–7 seconds) and Create Game. | Medium | Add immediate loading feedback on button press and optimize the join/create request latency. | TBD |
| On-screen keyboard blocks the "Max players" input field when hosting a game and lacks a dismiss ("down") button. | Medium | Adjust keyboard-avoiding padding so the active field stays visible above the keyboard, and add a keyboard dismiss button. | [#121](https://github.com/trekkateer/usports/issues/121) |
| Users cannot easily tell intramural (bracket) games apart from random pickup games. | Low | Add a visual badge or label distinguishing intramural bracket games from casual pickup games. | TBD |
| No polling system to coordinate game interest or times. | Feature request | Discuss with the team and stakeholders as a future enhancement. | TBD |


## Fixed Before Session on Dec 4

A pilot session found problems that we fixed before this test: past and cancelled games now stay out of the game list ([#118](https://github.com/trekkateer/usports/pull/118)), and the sign-up screen now lists every password rule ([#119](https://github.com/trekkateer/usports/pull/119)). The on-screen keyboard covering input boxes is still open ([#121](https://github.com/trekkateer/usports/issues/121)).

##  Fixed Before Session on Dec 7
Between the December 4 and December 7 sessions, we fixed a crash when a saved sport has no skill level ([#122](https://github.com/trekkateer/usports/pull/122)) and added tasks for new features to the test script ([#123](https://github.com/trekkateer/usports/pull/123)).

## Final Observations

| Question | Participant 1 (Dec 4) | Participant 2 (Dec 7) |
|---|---|---|
| **Overall impression** | "Pretty solid." | "Smooth and Seamless. feels like a regular app." |
| **Confusing or missing** | Nothing was confusing. Missing features are listed in the table above. | Finding how to sign up (top screen says "Sign In" and keyboard hid sign up button), keyboard blocking fields like "Max players," and alert banners shifting cards down. |
| **Would they use it?** | Yes, because they like the idea behind the app. | Yes, particularly to meet new people and schedule games when they're bored. |
| **One change** | A gender option for games. | Reducing the delay/lag for some of the buttons (create game and join/leave game). |


