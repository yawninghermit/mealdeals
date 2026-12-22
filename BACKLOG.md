# Agent backlog

Ideas for ih8fullprice, ranked by value for effort. Kept only on the `agent-backlog` branch, so updates never redeploy the live site.
Al: reorder, add or strike items freely; the daily agent follows your order.

Status: idea, in progress, PR open, done, rejected. Size: small, medium, large.

## Open

1. **Posting gets stuck when the address lookup fails** (small, bug). Status: PR open (#7)
   - Helps: anyone posting a deal with an address on a weak connection, or while the lookup service is down.
   - Why: the lookup error was never caught, so the button stayed on "Finding location..." and the deal wasn't saved.

2. **"+ Post" can reopen an old edit** (small, bug). Status: idea
   - Helps: anyone who edits a deal, leaves without saving, then posts a new one.
   - Why: the nav button opens the post screen without clearing edit mode or the form. Leaving an edit through the nav and tapping "+ Post" returns to "Edit deal", so typing a new deal there and saving overwrites the old one. After Cancel, the old deal's text and photos still prefill the new post.

3. **Stop mixing expired deals with live ones** (small). Status: idea
   - Helps: a hungry person on a phone deciding where to go now.
   - Why: the feed sorts by votes only, so an old popular deal can sit on top after it expires, and the map shows expired deals with no marking. Move expired deals to the bottom of the feed and mark or hide them on the map. Keep them findable, since the About page says dead deals are useful information.

4. **Light test setup, starting with the date, time and filter helpers** (medium). Status: idea
   - Helps: whoever changes the code, and the safety of every later change.
   - Why: there are no tests and `src/App.jsx` is about 2,400 lines. Move the pure helpers (`fmtTime`, `timeRange`, `timeAgo`, `isStale`, `buildTree`, feed filtering) into their own file and test them. This is also the first step in splitting up `App.jsx`. Needs npm access.

## Done

## Rejected
