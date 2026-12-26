# Agent backlog

Ideas for ih8fullprice, ranked by value for effort. Kept only on the `agent-backlog` branch, so updates never redeploy the live site.
Al: reorder, add or strike items freely; the daily agent follows your order.

Status: idea, in progress, PR open, done, rejected. Size: small, medium, large.

Waiting on Al: PRs #7, #8 and #9. The agent opens no new PRs while three are waiting.
On 2026-12-26 all three were merged together in a scratch copy and run in headless Chromium with a fake database and a stubbed map: posting survives a failed or hanging address lookup, "+ Post" after an abandoned edit creates a new deal and leaves the old one alone, and expired deals come last under their own heading. Not covered: lint, the project's own build of the combined code, the real map, the live database.

## Open

1. **Posting gets stuck when the address lookup fails** (small, bug). Status: PR open (#7)
   - Helps: anyone posting a deal with an address on a weak connection, or while the lookup service is down.
   - Why: the lookup error was never caught, so the button stayed on "Finding location..." and the deal wasn't saved.

2. **"+ Post" can reopen an old edit** (small, bug). Status: PR open (#8)
   - Helps: anyone who edits a deal, leaves without saving, then posts a new one.
   - Why: the new deal overwrote the old one, or started with the old deal's text and photos.

3. **Stop mixing expired deals with live ones** (small). Status: PR open (#9)
   - Helps: a hungry person on a phone deciding where to go now.
   - Why: the feed sorts by votes only, so an old popular deal can sit on top after it expires, and the map shows expired deals with no marking. Move expired deals to the bottom of the feed and mark or hide them on the map. Keep them findable, since the About page says dead deals are useful information.

4. **One tap, one post, and say what's missing** (small, bug). Status: idea
   - Helps: anyone posting a deal on a phone, and everyone who would see the duplicate.
   - Why: "Post deal" stays active while the deal is being saved, so two quick taps post it twice (reproduced 2026-12-26 with a fake database). Tapping it with the restaurant, title or price empty does nothing and shows no message, and those fields are far up the page. Lock the button from the first tap until the save ends, and name the missing fields next to the button. Build on #7 and #8.

5. **Stop turning "50% off" into "$50% off"** (small, bug). Status: idea
   - Helps: people posting percent-off or 2-for-1 deals, and everyone reading them.
   - Why: the price box suggests "50% off" as an example but puts "$" in front of anything typed (reproduced 2026-12-26). Add the "$" only when leaving the box, and only if the text is a plain number. Good candidate for a direct fix once the build can run here.

6. **Keep your place in the feed** (small). Status: idea
   - Helps: anyone scrolling through deals on a phone and opening a few.
   - Why: opening a deal far down the feed and tapping "Back to deals" returns to the top, so you have to find your place again. The deal page can also open already scrolled partway down (both reproduced 2026-12-26). Open deals at the top and restore the feed position on return, including with the phone's back button.

7. **Shrink deal photos before upload** (small, speed). Status: idea
   - Helps: people browsing on mobile data, and people posting on a weak signal.
   - Why: deal photos upload at full size (up to 8 MB each, 5 per deal) and the feed loads that same file into a phone-width card. Profile pictures are already resized in the browser (`downscaleAvatar`), so the same helper can be reused.

8. **"On now" filter** (small). Status: idea
   - Helps: someone hungry right now.
   - Why: deals already store days and start and end times, but the feed can only filter by day and meal. One tap would show deals running at this moment. Needs care with deals that run past midnight, have no end time, or have no times at all.

9. **Honest feed messages when nothing shows** (small). Status: idea
   - Helps: someone who searched or filtered and got no results, or whose connection dropped.
   - Why: in both cases the feed says "No deals yet" and invites them to post the first one. After a search or filter, say nothing matches and offer a "Clear filters" button. After a failed load (`fetchDeals` ignores the error), say so and offer "Try again". Search could also look at the description and not only the title and restaurant.

10. **Load the map only when it is opened** (small, speed). Status: idea
   - Helps: people opening the feed on a slow phone connection.
   - Why: `App.jsx` imports `MapView` up front, so everyone downloads the Leaflet map code even if they never open the map. Load it on demand, with a short loading message and a retry if that download fails.

11. **Make the map follow the feed's filters** (small). Status: idea
   - Helps: someone looking for a nearby lunch deal today.
   - Why: the map is given every deal, so the meal, day and search choices made in the feed are ignored there. Show the active filters on the map too, so nobody wonders where the other pins went.

12. **"Nearest first" option in the feed** (medium). Status: idea
   - Helps: someone on foot deciding between deals, without switching to the map and tapping pins.
   - Why: deals with an address already store a position, but only the map uses it. Ask for location only when the option is tapped, show the distance on each card, and list deals with no position last. The location stays on the phone. Check the privacy policy wording first.

13. **Tell the poster when an address can't be placed on the map** (small). Status: idea
   - Helps: people posting a deal, and people using the map.
   - Why: when the lookup finds nothing, the deal posts without a pin and nobody is told. An address typed without a town can also match a street somewhere else, because the first result is always used. Say when no pin was found, and show the matched place so the poster can correct it. Build on #7.

14. **Fix the outdated "Tracked locally on this device" note** (small, copy). Status: idea
   - Helps: anyone checking their liked deals on the profile page.
   - Why: votes have been stored with the account since July, so the note is wrong. Good candidate for a direct fix once the build can run here.

15. **Light test setup, starting with the date, time and filter helpers** (medium). Status: idea
   - Helps: whoever changes the code, and the safety of every later change.
   - Why: there are no tests and `src/App.jsx` is about 2,400 lines. Move the pure helpers (`fmtTime`, `timeRange`, `timeAgo`, `isStale`, `buildTree`, feed filtering) into their own file and test them. This is also the first step in splitting up `App.jsx`. Needs npm access.

16. **Let anyone say a deal has ended** (medium, needs SQL). Status: idea
   - Helps: the next person who would have made a wasted trip.
   - Why: the About page says other people can flag that a deal is over, but only the poster or a moderator can mark one expired. Everyone else only has "Still here?". Add a matching "It's over" button that shows a warning on the deal without expiring it outright.

## Done

## Rejected
