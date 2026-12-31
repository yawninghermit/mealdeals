# Agent backlog

Ideas for ih8fullprice, ranked by value for effort. Kept only on the `agent-backlog` branch, so updates never redeploy the live site.
Al: reorder, add or strike items freely; the daily agent follows your order.

Status: idea, in progress, PR open, done, rejected. Size: small, medium, large.

Waiting on Al: **Show which days a deal runs on its feed card** (yes or no on the open pull request).

## Open

1. **Show which days a deal runs on its feed card** (small). Status: PR open (`agent/days-on-card`)
   - Helps: anyone scanning the feed for somewhere to eat today.
   - Why: the card shows the hours but not the days, and since August the feed starts on "All days". A Tuesday-only deal looks the same as a daily one until you open it. Add a short "Tue" or "Mon–Fri" next to the time, and make it stand out when the deal runs today.

2. **Fit the deal page buttons on a phone** (small, bug). Status: idea
   - Helps: people managing a deal they posted, and moderators.
   - Why: Back, Share, Mark expired, Edit and Delete sit in one row that can't wrap. On an expired deal the page becomes 498 px wide on a 390 px phone, so it scrolls sideways (measured 2026-12-31). Let the row wrap, or move the owner's buttons below the deal. Good candidate for a direct fix.

3. **Don't leave a blank page after logging out from the profile** (small, bug). Status: idea
   - Helps: anyone who logs out, or whose login ends, while on the profile or reports page.
   - Why: those pages only draw for a logged-in user and nothing replaces them, so only the top bar and footer remain (seen in the code 2026-12-31, not yet reproduced). Go to the feed instead. It is close to login, so it goes to Al as a pull request.

4. **Clear a half-typed comment when opening another deal** (small, bug). Status: idea
   - Helps: people who comment.
   - Why: all deals share one comment box, so text typed on one deal is still there on the next and can be posted on the wrong one (seen in the code 2026-12-31, not yet reproduced). Good candidate for a direct fix.

5. **Line up text on cards and the post form** (small, design). Status: idea
   - Helps: anyone scanning the feed or posting a deal on a phone.
   - Why: the page centres text by default (`index.css`), so on cards the restaurant name and description float in the middle while the title starts at the left. The post form's headings and labels are centred above left-aligned boxes too (seen 2026-12-30). Left-align both and check the deal page. Good candidate for a direct fix.

6. **Offer to share the deal right after posting it** (small). Status: idea
   - Helps: the person who just posted, and the friends they would send it to.
   - Why: after posting, the app returns to the feed. The Share button only exists on the deal page, so the poster has to find their deal and open it first. Take them to their new deal, with a "Share it" prompt at the top.

7. **Don't lose a half-written deal on reload** (small). Status: idea
   - Helps: anyone posting from a phone.
   - Why: the form lives only in memory, so a refresh, or the phone closing the tab while the camera is open, wipes it. Keep the text (not the photos) in the browser until the deal is posted or cancelled. Check the privacy policy wording first, since it describes what is stored on the device.

8. **Shrink deal photos before upload** (small, speed). Status: idea
   - Helps: people browsing on mobile data, and people posting on a weak signal.
   - Why: deal photos upload at full size (up to 8 MB each, 5 per deal) and the feed loads that same file into a phone-width card. Profile pictures are already resized in the browser (`downscaleAvatar`), so the same helper can be reused.

9. **"On now" filter** (small). Status: idea
   - Helps: someone hungry right now.
   - Why: deals already store days and start and end times, but the feed can only filter by day and meal. One tap would show deals running at this moment. Needs care with deals that run past midnight, have no end time, or have no times at all.

10. **Honest feed messages when nothing shows** (small). Status: idea
   - Helps: someone who searched or filtered and got no results, or whose connection dropped.
   - Why: in both cases the feed says "No deals yet" and invites them to post the first one. After a search or filter, say nothing matches and offer a "Clear filters" button. After a failed load (`fetchDeals` ignores the error), say so and offer "Try again". Search could also look at the description and not only the title and restaurant.

11. **Suggest restaurants already on the site** (small). Status: idea
   - Helps: anyone posting a second deal for a place, and people searching for it.
   - Why: name and address are typed from scratch every time, so one place can end up spelled several ways or without a pin. Suggest known names while typing and fill in the address when one is picked.

12. **Load the map only when it is opened** (small, speed). Status: idea
   - Helps: people opening the feed on a slow phone connection.
   - Why: `App.jsx` imports `MapView` up front, so everyone downloads the Leaflet map code even if they never open the map. Load it on demand, with a short loading message and a retry if that download fails.

13. **Make the map follow the feed's filters** (small). Status: idea
   - Helps: someone looking for a nearby lunch deal today.
   - Why: the map is given every deal, so the meal, day and search choices made in the feed are ignored there. Show the active filters on the map too, so nobody wonders where the other pins went.

14. **"Nearest first" option in the feed** (medium). Status: idea
   - Helps: someone on foot deciding between deals, without switching to the map and tapping pins.
   - Why: deals with an address already store a position, but only the map uses it. Ask for location only when the option is tapped, show the distance on each card, and list deals with no position last. The location stays on the phone. Check the privacy policy wording first.

15. **Tell the poster when an address can't be placed on the map** (small). Status: idea
   - Helps: people posting a deal, and people using the map.
   - Why: when the lookup finds nothing, the deal posts without a pin and nobody is told. An address typed without a town can also match a street somewhere else, because the first result is always used. Say when no pin was found, and show the matched place so the poster can correct it.

16. **Fix the outdated "Tracked locally on this device" note** (small, copy). Status: idea
   - Helps: anyone checking their liked deals on the profile page.
   - Why: votes have been stored with the account since July, so the note is wrong. Good candidate for a direct fix.

17. **Make the form and feed work with a screen reader and keyboard** (small to medium). Status: idea
   - Helps: people who use a screen reader or a keyboard, and anyone who taps a field's label.
   - Why: no label in the app is linked to its box, and day circles, the save star, the photo picker and the feed cards are plain elements that a keyboard can't reach. Start with the post form. Good candidate for direct fixes, one screen at a time.

18. **Run lint, tests and the build on every pull request** (small). Status: idea
   - Helps: Al when approving, and the safety of every later change.
   - Why: the agent can't install packages, so lint has not run on any of its changes, and nothing runs the tests automatically. A small GitHub Actions workflow would do all three and show a tick on each pull request. If lint already has errors on master, report them first rather than failing every pull request.

19. **Move the date, time and filter helpers out of `App.jsx` and test them** (medium). Status: idea
   - Helps: whoever changes the code, and the safety of every later change.
   - Why: `src/App.jsx` is about 2,500 lines. The first tests (`src/price.test.js`, run with `node --test`, no packages needed) arrived on 2026-12-28. Do the same for `fmtTime`, `timeRange`, `timeAgo`, `isStale`, `buildTree` and feed filtering. This is also the first step in splitting up `App.jsx`.

20. **Let anyone say a deal has ended** (medium, needs SQL). Status: idea
   - Helps: the next person who would have made a wasted trip.
   - Why: the About page says other people can flag that a deal is over, but only the poster or a moderator can mark one expired. Everyone else only has "Still here?". Add a matching "It's over" button that shows a warning on the deal without expiring it outright.

## Done

- 2026-12-31: Screens open at the top, and Back returns to your place in the feed (#15)
- 2026-12-30: Deals with blank fields no longer crash the page or the search (#14)
- 2026-12-28: "50% off" no longer turns into "$50% off" (#12)
- 2026-12-27: Activity badges (#10)
- 2026-12-27: One tap, one post, and say what's missing (#11)
- 2026-12-26: Expired deals listed after live ones and marked on the map (#9)
- 2026-12-26: "+ Post" no longer reopens an old edit (#8)
- 2026-12-26: Posting no longer gets stuck when the address lookup fails (#7)

## Rejected
