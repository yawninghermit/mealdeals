# Agent backlog

Ideas for ih8fullprice, ranked by value for effort. Kept only on the `agent-backlog` branch, so updates never redeploy the live site.
Al: reorder, add or strike items freely; the daily agent follows your order.

Status: idea, in progress, PR open, done, rejected. Size: small, medium, large.

## Open

1. **Posting gets stuck when the address lookup fails** (small, bug). Status: PR open (#7)
   - Helps: anyone posting a deal with an address on a weak connection, or while the lookup service is down.
   - Why: the lookup error was never caught, so the button stayed on "Finding location..." and the deal wasn't saved.

2. **"+ Post" can reopen an old edit** (small, bug). Status: PR open (#8)
   - Helps: anyone who edits a deal, leaves without saving, then posts a new one.
   - Why: the new deal overwrote the old one, or started with the old deal's text and photos.

3. **Stop mixing expired deals with live ones** (small). Status: idea
   - Helps: a hungry person on a phone deciding where to go now.
   - Why: the feed sorts by votes only, so an old popular deal can sit on top after it expires, and the map shows expired deals with no marking. Move expired deals to the bottom of the feed and mark or hide them on the map. Keep them findable, since the About page says dead deals are useful information.

4. **Shrink deal photos before upload** (small, speed). Status: idea
   - Helps: people browsing on mobile data, and people posting on a weak signal.
   - Why: deal photos upload at full size (up to 8 MB each, 5 per deal) and the feed loads that same file into a phone-width card. Profile pictures are already resized in the browser (`downscaleAvatar`), so the same helper can be reused.

5. **"On now" filter** (small). Status: idea
   - Helps: someone hungry right now.
   - Why: deals already store days and start and end times, but the feed can only filter by day and meal. One tap would show deals running at this moment. Needs care with deals that run past midnight, have no end time, or have no times at all.

6. **Light test setup, starting with the date, time and filter helpers** (medium). Status: idea
   - Helps: whoever changes the code, and the safety of every later change.
   - Why: there are no tests and `src/App.jsx` is about 2,400 lines. Move the pure helpers (`fmtTime`, `timeRange`, `timeAgo`, `isStale`, `buildTree`, feed filtering) into their own file and test them. This is also the first step in splitting up `App.jsx`. Needs npm access.

7. **Let anyone say a deal has ended** (medium, needs SQL). Status: idea
   - Helps: the next person who would have made a wasted trip.
   - Why: the About page says other people can flag that a deal is over, but only the poster or a moderator can mark one expired. Everyone else only has "Still here?". Add a matching "It's over" button that shows a warning on the deal without expiring it outright.

## Done

## Rejected
