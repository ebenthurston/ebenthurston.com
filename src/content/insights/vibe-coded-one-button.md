---
title: "Zoom and Apple Fell Short. So I Vibe Coded One Button."
description: "A studio iPad mounted near the ceiling, a Zoom list nobody could read from the floor, and no setting from Apple or Zoom to fix it. So we built one button."
pubDate: 2026-12-09
image: /insights/vibe-coded-one-button.jpg
imageAlt: "Left, the studio iPad's live camera view of a mat Pilates class; right, the START CLASS button the instructor taps."
---

[Purely Mat Pilates](https://purelymatpilates.com) is a mat Pilates and yoga studio in Tuckahoe, New York. In November 2026 it began [streaming Jennifer Pagoto's mat Pilates classes live on Zoom](https://purelymatpilates.com/watch/), as she teaches the room. The stream runs from an iPad mounted high above the mat, near the ceiling, where its camera takes in the whole class.

That mount is right for the camera and wrong for the screen. Starting a class meant reading Zoom's interface from the floor, and neither Zoom nor the iPad could be adjusted to make that possible. What follows is why, and the page that replaced them both.

<figure>
  <img src="/insights/vibe-coded-one-button.jpg" alt="Two iPad screens side by side. Left, the studio iPad's live camera view from above, showing an instructor on a pink mat with Pilates props. Right, a dark screen reading TODAY 7:00 PM above one large teal button labeled START CLASS." width="1200" height="630" decoding="async" />
  <figcaption>Left, what the iPad's camera sees from its mount above the mat. Right, a recreation of the START CLASS page the instructor taps.</figcaption>
</figure>

## Why was starting a class so hard?

Because it required reading. The studio's booking system, Momence, creates a separate Zoom meeting for every class. That is the right design. Each booking gets a link that opens one class only, and nobody can skip booking by saving last week's link.

On the iPad, the same design becomes a list. The Zoom app opens to a column of meetings in which yesterday's sit beside today's, under nearly identical names, in small type. From the floor, looking up, it cannot be read. The person tapping it has a room full of students waiting.

On a good day it worked. It was never something to count on, class after class, and a livestream people pay for has to start the same way every time.

## Why couldn't Apple or Zoom fix it?

Both should have been able to. A tablet mounted out of reading distance is not an exotic setup. It is every kiosk, kitchen screen and gym wall.

The iPad has a system text size setting, and the Zoom app did not follow it. Some iPads offer a display zoom that enlarges everything, and this one does not. That was the end of the adjustments. Two mature products, and no way to make one list readable from the floor.

Zoom's other answers failed on specifics. A single permanent meeting link would leave nothing to choose between, and would also hand every past customer a link that works forever, which ends paid booking. Zoom Rooms, the kiosk product, is a separately licensed system built for conference rooms, and this is one iPad on a post. Zoom's meeting list in a browser can at least be enlarged, but it is still a list, and a finished morning class sits above the evening one until midnight.

Every option still ended with a person picking from several entries. So the requirement became: no list. And the only route to something usable was to build it.

## What does the page actually do?

It shows one line of text and one button, in type as large as the screen allows. The line is the class time. The button opens the Zoom app straight into that class's meeting, as host.

It was vibe coded in Claude Code: described in plain language, built in one night, and tested on the iPad before morning. The page lives on the studio's own site at a long random address, linked from nowhere and kept out of search. A small function at the edge runs on each request: it asks Zoom's API for the account's scheduled meetings, picks one, and renders the button. On the iPad it is a home-screen icon named START CLASS, and it is the only icon left on the screen.

Getting the button to behave took five candidate links, each tested on the device. Zoom's app links either landed on the same list or raised a small Open or Cancel prompt, a mis-tap risk on a mounted screen. The official host start link opened a web page offering to launch the meeting. The one that worked was the meeting's ordinary join link. iOS hands it to the Zoom app with no prompt, and the account that owns the meeting enters as host.

## How does it choose the right meeting?

By the clock, not by what Zoom reports as live. It takes the first scheduled meeting whose end time, plus fifteen minutes of grace, is still in the future.

The obvious rule, "if a meeting is live, use that one," has a hole in it. A meeting nobody ended stays live for hours, and the next tap would rejoin it while that evening's customers wait somewhere else. Choosing by schedule is right in both directions. An instructor who drops out mid-class taps the button and re-enters the same class. Fifteen minutes after it ends, the button has moved on.

## What broke after it shipped?

The page went stale. A home-screen web app is never closed, and iOS freezes it while Zoom is in front. The page was set to reload itself every hour. The server log for one full day showed a single request.

So the page now asks for the next class whenever it returns to the screen, and every five minutes while it is showing. A tap on information more than ten minutes old is held back once: the button reads UPDATING, then TAP AGAIN. If that check fails, the second tap goes through on the last good link, because a dead button in front of a room is worse than one that might be a class behind.

One step was left manual on purpose. After class the instructor ends the meeting and swipes back to the home screen herself. An automation could do it. But the old routine failed because it made someone read and choose under pressure, and a swipe asks for neither.

The first two classes started from the button ran on time, for the full hour, and [the livestream](https://purelymatpilates.com/watch/) opened to the public later that month. The same lookup now feeds a second page, for [people watching on a TV](https://purelymatpilates.com/tv), which shows the next class's Meeting ID in large type. The passcode still arrives only in the booking email.

Neither product was broken. Both were built for someone holding the screen, and neither could be told otherwise. When the defaults will not bend, a small tool that fits is now one night's work.
