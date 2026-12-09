---
title: "Zoom and Apple Fell Short. So I Vibe Coded One Button."
description: "A studio's booking system makes a new Zoom meeting for every class. On the studio iPad that became a list nobody could read. The fix was one button."
pubDate: 2026-12-09
---

[Purely Mat Pilates](https://purelymatpilates.com) is a mat Pilates and yoga studio in Tuckahoe, New York. In November 2026 it began [streaming Jennifer Pagoto's mat Pilates classes live on Zoom](https://purelymatpilates.com/watch/), from a fixed camera above her mat, as she teaches the room. The first public stream ran for a full hour, into the wrong meeting.

The only bookings that night were test accounts, so no customer was affected. But the failure was real, it would have repeated every day, and the cause was not what anyone assumed. What follows is what broke, and the page that replaced it.

## Why did a full class stream into the wrong meeting?

Because the instructor was asked to read. The studio's booking system, Momence, creates a separate Zoom meeting for every class. That is the right design. Each booking gets a link that opens one class only, and nobody can skip booking by saving last week's link.

On the studio iPad, the same design is a trap. The Zoom app opens to a list of meetings in which yesterday's sit beside today's, under nearly identical names. The type is small, and on this iPad the Zoom app did not follow the system text size setting. The person tapping it has a room full of students waiting.

The first assumption was that the stream had never been started. Zoom's own log said otherwise. It showed a 59-minute class, recorded in full, in the previous day's test meeting. In the first two minutes it showed the host switching between the two meetings three times before settling on the old one. Jennifer had done everything asked of her. The interface had asked for the wrong thing.

## Why not use what Zoom already offers?

Each standard answer failed on a specific point.

A single permanent meeting link would leave the iPad nothing to choose between. It would also hand every past customer a link that works forever, which ends paid booking. Zoom Rooms, the kiosk product, is a separately licensed system built for conference rooms, and this is one iPad on a post. Zoom's meeting list in a browser can at least be enlarged, but it is still a list, and a finished morning class sits above the evening one until midnight.

Every option that kept one meeting per class still ended with a person picking from several. So the requirement became: no list.

## What does the page actually do?

It shows one line of text and one button. The line is the class time. The button opens the Zoom app straight into that class's meeting, as host.

The page lives on the studio's own site at a long random address, linked from nowhere and kept out of search. A small function at the edge runs on each request: it asks Zoom's API for the account's scheduled meetings, picks one, and renders the button. On the iPad it is a home-screen icon named START CLASS, and it is the only icon left on the screen.

Getting the button to behave took five candidate links, each tested on the device. Zoom's app links either landed on the same list or raised a small Open or Cancel prompt, a mis-tap risk on a mounted screen. The official host start link opened a web page offering to launch the meeting. The one that worked was the meeting's ordinary join link. iOS hands it to the Zoom app with no prompt, and the account that owns the meeting enters as host.

## How does it choose the right meeting?

By the clock, not by what Zoom reports as live. It takes the first scheduled meeting whose end time, plus fifteen minutes of grace, is still in the future.

The obvious rule, "if a meeting is live, use that one," rebuilds the original bug. A meeting nobody ended stays live for hours, and the next tap would rejoin it while that evening's customers wait somewhere else. Choosing by schedule is right in both directions. An instructor who drops out mid-class taps the button and re-enters the same class. Fifteen minutes after it ends, the button has moved on.

## What broke after it shipped?

The page went stale. A home-screen web app is never closed, and iOS freezes it while Zoom is in front. The page was set to reload itself every hour. The server log for one full day showed a single request.

So the page now asks for the next class whenever it returns to the screen, and every five minutes while it is showing. A tap on information more than ten minutes old is held back once: the button reads UPDATING, then TAP AGAIN. If that check fails, the second tap goes through on the last good link, because a dead button in front of a room is worse than one that might be a class behind.

One step was left manual on purpose. After class the instructor ends the meeting and swipes back to the home screen herself. An automation could do it. But the original setup failed because it made someone read and choose under pressure, and a swipe asks for neither.

The first two classes started from the button ran in the right meeting, on time, for the full hour, and [the livestream](https://purelymatpilates.com/watch/) opened to the public later that month. The same lookup now feeds a second page, for [people watching on a TV](https://purelymatpilates.com/tv), which shows the next class's Meeting ID in large type. The passcode still arrives only in the booking email.

Nothing in the default setup was broken. It was built for someone at a desk with time to read, and the person using it had neither.
