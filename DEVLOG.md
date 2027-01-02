# Dev Log

## 2027-01-02 — Comments stay with their deal and post once

Every deal shared one comment box, so text typed on one deal was still there on the next and could be posted on the wrong one. "Post" and "Reply" also stayed active while saving, so quick taps posted the same comment several times.

**Changed** (`src/App.jsx`): each deal keeps its own unsent comment until the page is reloaded, so going back to a deal still finds it. The button locks from the first tap and shows "Posting..." until the save ends. A slow save no longer clears something typed in the meantime.

**Checked:** bundled `App.jsx` before and after with a standalone esbuild and a fake database, then tried it in headless Chromium at phone size. Three quick taps posted three comments before and one after; the same for the Enter key and for replies. Also checked: switching deals, a failed save and retry, leaving during a slow save, and the logged-out view. The existing 33 tests pass.

**Not checked:** Safari on iPhone, `npm ci` and `npm run lint` (packages could not be installed), and the live database. The project build ran only on Vercel.

## 2027-01-01 — Screens fit the width of a phone

On a phone, the deal page could scroll sideways, with buttons cut off at the edge. An expired deal was 498 px wide for its poster on a 390 px screen. Moderators had it on every screen, because the top bar needed 432 px. A long web address in a description or comment, and the day circles on very small phones, did the same.

**Changed** (`src/App.jsx`, layout only): the deal page buttons and the top bar wrap onto a second line when they run out of room, long addresses break across lines, and the day circles sit a little closer together on phones. Moderators no longer see the "MOD" label on a phone; the 🚩 button already shows it, and the label stays on larger screens.

**Checked:** bundled `App.jsx` before and after with a standalone esbuild and a fake database, then measured the page width in headless Chromium at 320, 360, 390, 430, 700 and 1280 px, as a visitor, a member, the poster and a moderator. It was too wide in many of those before and in none after. The computer layout looks the same. Mark active, Mark expired and Edit still respond. The existing price and day tests pass.

**Not checked:** Safari on iPhone, the map screen, a moderator's top bar with a report count showing, `npm ci` and `npm run lint` (packages could not be installed), and the live database. The project build ran only on Vercel.

## 2026-12-31 — Deals open at the top, and Back returns to your place in the feed

All screens share one scrolling page, and changing screen left it wherever it was. A deal tapped far down the feed opened partway down, often at the comments, and "Back to deals" then landed somewhere else in the feed. "+ Post" and the footer links had the same problem.

**Changed** (`src/App.jsx`): every screen now opens at the top. Going from a deal back to the feed returns to where you were, through "Back to deals", the logo or the browser's Back button. The browser's own scroll memory is switched off, because it can put back the wrong position.

**Checked:** bundled `App.jsx` before and after with a standalone esbuild and a fake database, then measured the scroll position in headless Chromium at phone size for each of those routes, plus a shared link, editing a deal, reloading, and voting on a deal. The existing 22 price tests pass.

**Not checked:** Safari on iPhone, `npm ci` and `npm run lint` (packages could not be installed; a few core ESLint rules showed no new errors), and the live database. The project build ran only on Vercel.

## 2026-12-30 — A deal with blank fields no longer takes down the page

Opening a deal with no days or no extras saved crashed the whole app, including from a shared link. One deal with no restaurant name did the same to the feed as soon as anyone typed in the search box.

**Changed** (`src/App.jsx`): `mapDeal` now turns a missing restaurant into empty text, and missing days or extras into empty lists. Nothing stored is changed.

**Checked:** bundled `App.jsx` before and after with a standalone esbuild and a fake database, then opened, searched and edited such deals in headless Chromium at phone size. All of them crashed before and worked after; a complete deal behaved the same in both.

**Not checked:** `npm ci` and `npm run lint` (packages could not be installed), and whether any live deal has these blanks. The project build ran only on Vercel.

## 2026-12-29 — Feed cards show which days a deal runs

The card showed the hours but not the days, so with the feed on "All days" a Tuesday-only deal looked the same as a daily one until you opened it.

**Changed** (`src/days.js`, `src/App.jsx`): cards now show the days next to the hours, shortened where possible ("Tue", "Mon–Fri", "Every day"). Days are green when the deal runs today, with "Today" added unless it runs every day. Expired deals are never marked as today, and deals saved without days show nothing. "Today" is the calendar day on the viewer's device, the same as the feed's day filter, so a deal that runs past midnight stops saying "Today" at midnight.

**Checked:** 11 new tests (`node --test`), 33 in total. Also bundled `App.jsx` before and after with a standalone esbuild and a fake database, then compared the feed in headless Chromium at 320, 390 and 1000 pixels wide, on a Tuesday and a Saturday. The day filter and the day circles on the deal page still work.

**Not checked:** `npm run lint` and a local `npm run build` (packages could not be installed), and the live database. The project build ran only on Vercel.

## 2026-12-28 — "50% off" no longer turns into "$50% off"

The deal price box suggested "50% off" as an example but put "$" in front of anything typed, so percent-off and 2-for-1 deals were saved with a price that made no sense.

**Changed** (`src/price.js`, `src/App.jsx`): the box now leaves text alone while you type. On leaving it, and again on saving, a "$" is added only to a plain amount such as "7", "1/slice" or "6 each". Deals saved earlier as "$50% off" or "$BOGO" now show without the "$"; the stored text changes only if the deal is edited and saved. An old "$2 for 1" stays as it is, because it could mean two dollars.

**Checked:** 22 small tests (`node --test`, no packages needed), the first in this repo. Also bundled `App.jsx` before and after with a standalone esbuild and a fake database, then posted and edited deals in headless Chromium at phone size, including saving without leaving the price box first.

**Not checked:** `npm ci` and `npm run lint` (packages could not be installed), and the live database. The project build ran only on Vercel. Link previews in chat apps come from `middleware.js`, which was not changed, so they still show the stored text of older deals.

## 2026-12-27 — One tap, one post, and the form says what's missing

"Post deal" stayed active while the deal was saving, so quick taps posted it several times. Tapping it with a required field empty did nothing, and save errors appeared at the top of a long form, out of sight of the button.

**Changed** (`src/App.jsx`): the button locks from the first tap until the save ends and shows "Saving...", then "Posted!". Missing fields are named next to the button, save errors moved there too, and a failed photo upload now says the deal was not saved. Fields holding only spaces, or a price of only "$", count as empty.

**Checked:** bundled `App.jsx` before and after with a standalone esbuild and a fake database, then clicked through it in headless Chromium at phone size. Three quick taps saved three deals before and one after; the same for edits. Also checked: a second new deal, a failed save and retry, and a failed photo upload.

**Not checked:** `npm run lint` (packages could not be installed; a few core ESLint rules showed no new errors), a successful photo upload, and the live database. The project build ran only on Vercel.

## 2026-12-26 — Activity badges

Badges for posting deals (1, 10, 50, 100, 500), confirming other people's deals with "Still here?" (1, 10, 50, 200) and commenting (1, 25, 100). They show on your own profile with progress to the next one, the best of each appear next to the poster's name on a deal, and a pop-up appears when one is earned.

**How** (`src/badgeRules.js`, `src/Badges.jsx`, `src/App.jsx`): badges are worked out from rows that already exist, so nothing is stored and no SQL is needed. Confirming your own deal doesn't count. Deleting a deal or comment lowers the count.

**New on the deal page:** the poster's display name is now public, as it already was on comments.

**Checked:** in headless Chromium with a fake database: badge shelf, poster line, pop-ups for the first confirmation and tenth post, no repeat pop-up on a second confirmation. **Not checked:** lint, or against the real database.

## 2026-12-26 — Database rules tightened, "Still here?" switched on

Applied `supabase/lock_down_and_confirmations.sql` to the live database. Vote counts, the verified badge and confirmations can no longer be set from the browser, new profiles are always plain users, and deal photos only upload to the uploader's own folder. It also adds the missing setup behind "Still here?", replacing `add_deal_confirmations.sql`.

**Checked:** each rule was tried as a signed-in test user inside a transaction that was rolled back. **Not checked:** clicking through the live site.

## 2026-12-23 — A new post can no longer overwrite the last deal you edited

New posts and edits share one form. Opening an edit, leaving it without saving (through the nav or the browser's Back button) and tapping "+ Post" reopened the old edit, so typing a new deal and saving replaced the old one. After Cancel or Back, the new post started with the old deal's text and photos.

**Changed** (`src/App.jsx`): leaving an edit through Cancel or Back, or starting a new post, now clears the edit and the form. An unsent new post is still kept as a draft. Saving an edit now shows "Deal updated!" instead of "Deal posted!".

**Checked:** bundled `App.jsx` before and after the change with a standalone esbuild, a fake Supabase client and a stubbed map, then clicked through it in headless Chromium at phone size. The old code updated the existing deal; the new code created a separate one. Also checked: Cancel, Back, browser Back, tapping "+ Post" while editing, draft kept, a normal edit and a normal new post.

**Not checked:** `npm ci`, `npm run lint` and `npm run build` did not run (package installs are off in the agent's environment). A few core ESLint rules passed, but not the project's own lint config. Nothing was tested against the live Supabase, and photos were not part of the browser test.

## 2026-07-05 — OWASP Top 10 security review

Went through the client codebase (`src/App.jsx`, `src/MapView.jsx`, `vercel.json`, `.env.example`) against the OWASP Top 10.

**Findings:**

1. **A01 Broken Access Control — `profiles.role` self-escalation risk.** All owner/moderator checks in the UI are client-side only; if the RLS `UPDATE` policy on `profiles` doesn't restrict which columns a user can change, a user could `PATCH` their own row to set `role=moderator` directly via the API.
2. **A01 Broken Access Control — `increment_votes` trusts a client-supplied delta.** `handleVote` computes the vote delta in the browser and passes it straight to the RPC; calling the RPC directly with an arbitrary `delta` could inflate/tank any deal's vote count.
3. **A01 Broken Access Control — `reports` table visibility.** Needed to confirm regular users can't `SELECT`/`UPDATE` other users' reports (moderator-only).
4. **A04 Insecure Design — storage bucket scoping/MIME types.** Avatar and deal-image uploads weren't restricted to the uploader's own folder or to image MIME types at the bucket level.
5. **A04 Insecure Design — `delete_user` RPC.** Needed to confirm it always deletes `auth.uid()` and never accepts a target user id from the client.
6. **A04 Insecure Design — deal image filename handling.** `uploadDealImage` used the raw file extension (`file.name.split(".").pop()`) with no sanitization, so a crafted filename (e.g. `x.png/../evil`) could inject a slash into the storage path. (Avatar upload already sanitized this.)
7. **Housekeeping — dead code.** Unused hardcoded placeholder `const TURNSTILE_SITE_KEY = "YOUR_TURNSTILE_SITE_KEY"` left in `App.jsx`; the real key is read from `import.meta.env.VITE_TURNSTILE_SITE_KEY`.
8. **A04 Insecure Design — no upload validation.** No client-side file-type/size checks before uploading avatars (only checked in a fallback branch) or deal images (no check at all).

**Fixed in code** (commit `a361cf5`, `src/App.jsx`):
- Sanitized the deal-image file extension the same way avatars already were (#6).
- Added file-type + size validation before uploading avatars and deal images (#8).
- Removed the unused Turnstile placeholder constant (#7).

**Written but not yet applied** (commit `a361cf5`, `supabase/security_review_fixes.sql` — requires running in the Supabase SQL editor, which needs dashboard access this session doesn't have):
- Trigger blocking users from changing their own `profiles.role` (#1).
- New `deal_votes` ledger table + `cast_vote()` RPC that derives the vote delta server-side instead of trusting the client, replacing `increment_votes` (#2).
- RLS policies scoping `reports` `SELECT`/`UPDATE` to the reporter and moderators only (#3).
- Storage RLS policies scoping `avatars`/`deal-images` uploads to the uploader's own folder, plus a note to restrict bucket MIME types to images only (#4).
- A checklist item to confirm `delete_user()` hardcodes `auth.uid()` (#5).

**Follow-up once the SQL is applied:** update `handleVote` in `App.jsx` to call `cast_vote({ p_deal_id, p_direction })` instead of `increment_votes({ deal_id, delta })`, and move vote-arrow state off `localStorage` onto the server (`deal_votes` table) so it can't be forged and survives across devices. Not done yet — held back until the migration is confirmed live, since it can't be tested against a real Supabase instance from this environment.

npm audit run during the review: 0 vulnerabilities in production dependencies.

## 2026-12-24 — Expired deals no longer sit above live ones

The feed sorted by votes only, so a popular deal stayed on top after it expired, and the map showed expired deals with the same pin as live ones.

**Changed** (`src/App.jsx`, `src/MapView.jsx`): expired deals now come after live ones in the feed (under a "No longer running" heading) and on the Saved page. Vote order is unchanged within each group. On the map, expired deals get a faded pin that sits behind live ones, and an "Expired <date>" line in the popup. The popup's meal time was always blank because it read a field that doesn't exist; it now lists the deal's meal times.

**Checked:** bundled the app before and after the change with a standalone esbuild and a fake Supabase client, then compared the feed, a meal filter that matches only expired deals, the Saved page and the map in headless Chromium at phone size.

**Not checked:** `npm ci`, `npm run lint` and `npm run build` did not run (package installs are off in the agent's environment). The map was tested with a stand-in for Leaflet, so how the faded pins look on a real map is unchecked. Nothing was tested against the live Supabase.

## 2026-07-06 — Fixed deal_votes type mismatch, wired up cast_vote client-side

The `security_review_fixes.sql` migration initially failed: `deal_votes.deal_id` was declared `bigint`, but `deals.id` is actually `uuid`. Fixed the column and the `cast_vote(p_deal_id, ...)` parameter to `uuid` (commit `b8c9463`). Migration applied successfully after that.

With `cast_vote` live, updated the client (`src/App.jsx`):
- `handleVote` now calls `supabase.rpc("cast_vote", { p_deal_id, p_direction })` instead of `increment_votes({ deal_id, delta })` — the server derives the vote delta from the `deal_votes` ledger instead of trusting a client-supplied number (closes #2 from the review).
- `votedDeals` is now fetched from the `deal_votes` table on login (`fetchVotes`, mirrors the existing `fetchSaved` pattern) instead of read from `localStorage`, so vote state is per-account and survives across devices/incognito instead of being per-browser.
- Rollback added: if the RPC errors, the optimistic vote-count and arrow-state updates are reverted.
- Corrected the Privacy Policy's "Cookies and local storage" section — it previously claimed votes and saved deals were tracked via `localStorage`, but saved deals were already server-side (`fetchSaved`) and votes now are too. Only the login session actually lives in `localStorage`.

**Verified:** app builds clean; loaded in a headless browser and confirmed no runtime crash from the refactor and the corrected Privacy Policy text renders correctly. **Not verified:** the actual vote flow end-to-end against a live Supabase project (no real credentials available in this environment) — needs a manual click-test of upvote/downvote/switch-vote before this ships. Also worth knowing: any user who voted before this migration has no row in `deal_votes` yet, so their vote arrows will show as un-highlighted on next load even though the deal's vote count itself is unaffected.

## 2026-07-06 — Shareable deal links + Share button

Deals are now deep-linkable via `?deal=<id>` (`src/App.jsx`): read on mount, kept in sync with the deal screen via `history.pushState`, restored on browser back/forward (`popstate`), with a loading state and a "Deal not found" fallback for bad/stale links. Added a "🔗 Share" button on the deal detail page — native share sheet (`navigator.share`) on mobile, clipboard copy + "Link copied!" confirmation as the desktop fallback.

Verified in a headless browser with mocked Supabase responses: deep link to a nonexistent deal shows "Deal not found", clicking into a real deal updates the URL, Share button copies the exact URL, and browser back clears the `?deal=` param. (One red herring during testing: a mocked deal with `days: ['Fr','Sa']` didn't render — turned out to be the app's existing "filter to today" default correctly excluding it, not a bug.)

## 2026-07-06 — Dynamic Open Graph tags for shared deal links

The Share button above only helps if the resulting link unfurls into a rich preview card (title/photo/price) in iMessage/Discord/group chats — otherwise every shared link shows the same generic site-wide preview. Since this is a client-rendered Vite SPA with no server-side rendering, `index.html`'s OG tags are static and can't vary per deal on their own.

Added `middleware.js` at the repo root (Vercel Routing Middleware, framework-agnostic — no `vercel.json` changes needed, auto-detected by file location). On each request to `/`:
- If there's no `?deal=` param, or the User-Agent doesn't match a known link-preview crawler (Facebook, Twitter/X, Discord, Slack, WhatsApp, Telegram, LinkedIn, iMessage, etc.), it returns `undefined` immediately and Vercel serves the normal SPA untouched — real users are never affected.
- Otherwise, it fetches that deal from Supabase (same anon key/public read access the client already uses) and returns a small standalone HTML document with deal-specific `<title>`, `og:*`, and `twitter:*` tags (title, restaurant + price as the description, the deal's photo or the site default), plus a `<meta http-equiv="refresh">` so a real browser that somehow lands here still reaches the app.
- Falls through to the normal SPA (returns `undefined`) on any failure: missing env vars, deal not found, or the Supabase fetch throwing — this never blocks or breaks the real site.

**Verified:** invoked the exported middleware function directly in Node (it's plain Web-standard `Request`/`Response`/`fetch`, no Vercel-specific APIs) with mocked `fetch`, covering: real-browser passthrough, no-`?deal=`-param passthrough, a Facebook-bot and a Discord-bot request both producing correctly escaped deal-specific HTML (including a deliberately hostile deal title containing `<script>` and quotes, to confirm `escapeHtml` prevents injection), deal-not-found passthrough, and Supabase-fetch-failure passthrough.

**Not verified — needs your action after deploy:** I could not confirm Vercel actually wires up `middleware.js` the way I expect for this project. Vercel's own docs pages 403'd every `WebFetch` attempt from this environment, and there's no Vercel CLI/account access here to run `vercel dev` against the real project (login also failed — no network path to Vercel's auth from this sandbox). The request-handling logic above is solid; what's unverified is strictly the Vercel-side wiring (whether `middleware.js` at the project root is auto-detected for a Vite project, and whether `VITE_SUPABASE_URL`/`VITE_SUPABASE_ANON_KEY` are available to it at runtme, not just at Vite's build time). After deploying, check with:
```
curl -A "facebookexternalhit/1.1" "https://mealdeals.vercel.app/?deal=<a-real-deal-id>"
```
— you should see the deal-specific HTML above, not the normal `index.html`. If it doesn't fire, the most likely culprits are the middleware not being picked up (check the Vercel deployment's Functions tab for a `middleware` entry) or the env vars not being marked available at runtime. Also worth running the URL through Facebook's Sharing Debugger and Twitter's Card Validator once it's live, since those cache old unfurls aggressively.

**Update — confirmed live in production.** The PR's preview deployment turned out to be behind Vercel's Preview Deployment Protection (SSO wall), which redirected Facebook's scraper to `vercel.com/login` before it ever reached our middleware — a Vercel platform behavior, not a bug in this code. Reset the branch onto master (PRs #3/#4 had already squash-merged, so the branch's original commits were replayed as a clean cherry-pick to avoid a stale-merge-base conflict) and merged directly, then re-tested against production with Facebook's Sharing Debugger:
```
og:title: "Meatball Monday — MealDeals"
og:description: "Meatball Monday at mclanahans — $4"
```
Confirmed working. `og:image` correctly fell back to the site default since that particular deal has no photo. The only debugger warning was a missing optional `fb:app_id` (only needed for Facebook Insights analytics, not required for the preview card to render).

## 2026-12-22 — Posting no longer gets stuck when the address lookup fails

Posting a deal with an address looks it up on OpenStreetMap's Nominatim service to place the map pin. If that request failed (dropped signal, blocked, rate-limited) the error was never caught, so the button stayed on "Finding location..." and the deal was never saved.

**Changed** (`src/App.jsx`): a lookup that errors, or takes longer than 8 seconds, now counts as "no location found", and the deal saves without a pin, as already happened for addresses Nominatim doesn't recognise. Re-saving a deal that has an address but no pin now retries the lookup.

**Checked:** bundled `App.jsx` before and after the change with a standalone esbuild, using a fake Supabase client and a stubbed map, and submitted the post form in headless Chromium. With the lookup offline, returning an HTML 429 page, or hanging, the old code got stuck and the new code saved the deal. A normal lookup still set the pin, and re-saving a deal with no pin filled it in.

**Not checked:** `npm ci`, `npm run lint` and `npm run build` could not run (no network access to npm), so the project's own build and lint rules are untested here. Nothing was tested against the live Supabase or Nominatim.
