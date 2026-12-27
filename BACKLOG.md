# Agent backlog

Ideas for ih8fullprice, ranked by value for effort. Kept only on the `agent-backlog` branch, so updates never redeploy the live site.
Al: reorder, add or strike items freely; the daily agent follows your order.

Status: idea, in progress, PR open, done, rejected. Size: small, medium, large.

Waiting on Al: PR #10 (activity badges).

## Open

1. **Activity badges** (medium). Status: PR open (#10)
   - Helps: people who post, confirm and comment, by giving them a reason to come back.
   - Why: nothing currently rewards taking part.

2. **Stop turning "50% off" into "$50% off"** (small, bug). Status: idea
   - Helps: people posting percent-off or 2-for-1 deals, and everyone reading them.
   - Why: the price box suggests "50% off" as an example but puts "$" in front of anything typed (reproduced 2026-12-26). Add the "$" only when leaving the box, and only if the text is a plain number. Good candidate for a direct fix.

3. **Offer to share the deal right after posting it** (small). Status: idea
   - Helps: the person who just posted, and the friends they would send it to.
   - Why: after posting, the app returns to the feed. The Share button only exists on the deal page, so the poster has to find their deal and open it first. Take them to their new deal, with a "Share it" prompt at the top.

4. **Keep your place in the feed** (small). Status: idea
   - Helps: anyone scrolling through deals on a phone and opening a few.
   - Why: opening a deal far down the feed and tapping "Back to deals" returns to the top, so you have to find your place again. The deal page can also open already scrolled partway down (both reproduced 2026-12-26). Open deals at the top and restore the feed position on return, including with the phone's back button.

5. **Don't lose a half-written deal on reload** (small). Status: idea
   - Helps: anyone posting from a phone.
   - Why: the form lives only in memory, so a refresh, or the phone closing the tab while the camera is open, wipes it. Keep the text (not the photos) in the browser until the deal is posted or cancelled. Check the privacy policy wording first, since it describes what is stored on the device.

6. **Shrink deal photos before upload** (small, speed). Status: idea
   - Helps: people browsing on mobile data, and people posting on a weak signal.
   - Why: deal photos upload at full size (up to 8 MB each, 5 per deal) and the feed loads that same file into a phone-width card. Profile pictures are already resized in the browser (`downscaleAvatar`), so the same helper can be reused.

7. **"On now" filter** (small). Status: idea
   - Helps: someone hungry right now.
   - Why: deals already store days and start and end times, but the feed can only filter by day and meal. One tap would show deals running at this moment. Needs care with deals that run past midnight, have no end time, or have no times at all.

8. **Honest feed messages when nothing shows** (small). Status: idea
   - Helps: someone who searched or filtered and got no results, or whose connection dropped.
   - Why: in both cases the feed says "No deals yet" and invites them to post the first one. After a search or filter, say nothing matches and offer a "Clear filters" button. After a failed load (`fetchDeals` ignores the error), say so and offer "Try again". Search could also look at the description and not only the title and restaurant.

9. **Suggest restaurants already on the site** (small). Status: idea
   - Helps: anyone posting a second deal for a place, and people searching for it.
   - Why: name and address are typed from scratch every time, so one place can end up spelled several ways or without a pin. Suggest known names while typing and fill in the address when one is picked.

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
   - Why: when the lookup finds nothing, the deal posts without a pin and nobody is told. An address typed without a town can also match a street somewhere else, because the first result is always used. Say when no pin was found, and show the matched place so the poster can correct it.

14. **Fix the outdated "Tracked locally on this device" note** (small, copy). Status: idea
   - Helps: anyone checking their liked deals on the profile page.
   - Why: votes have been stored with the account since July, so the note is wrong. Good candidate for a direct fix.

15. **Light test setup, starting with the date, time and filter helpers** (medium). Status: idea
   - Helps: whoever changes the code, and the safety of every later change.
   - Why: there are no tests and `src/App.jsx` is about 2,400 lines. Move the pure helpers (`fmtTime`, `timeRange`, `timeAgo`, `isStale`, `buildTree`, feed filtering) into their own file and test them. This is also the first step in splitting up `App.jsx`. Needs npm access.

16. **Let anyone say a deal has ended** (medium, needs SQL). Status: idea
   - Helps: the next person who would have made a wasted trip.
   - Why: the About page says other people can flag that a deal is over, but only the poster or a moderator can mark one expired. Everyone else only has "Still here?". Add a matching "It's over" button that shows a warning on the deal without expiring it outright.

## Done

- 2026-12-27: One tap, one post, and say what's missing (#11)
- 2026-12-26: Expired deals listed after live ones and marked on the map (#9)
- 2026-12-26: "+ Post" no longer reopens an old edit (#8)
- 2026-12-26: Posting no longer gets stuck when the address lookup fails (#7)

## Rejected
