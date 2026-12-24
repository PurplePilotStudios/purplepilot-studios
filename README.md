# PurplePilot Studios website

https://purplepilotstudios.pages.dev/

Plain HTML, CSS and JavaScript. No build step, no paid services, no cookies, no tracking.
**Every push to `main` goes live within a minute** (Cloudflare Pages). So work on a branch and open a pull request.

## Change something

Almost everything is in **`config.js`**. It must stay plain data (Purple Bot reads it too): text in "double quotes", numbers, `true`/`false`, comments.

| I want to | Do this in `config.js` |
|---|---|
| Add a game | Copy a block in `games`, give it a new `id`. An empty `url` shows "Coming soon" instead of Play. |
| Show what's new in a game | Set `news: { date: "2026-12-24", text: "…" }`. It hides itself after 45 days. |
| Put a holiday game on top | Set `season: { from, until, title }`. Between those dates it gets the snowy block, afterwards it moves to the end of the list. |
| Add a video | Put a small mp4 in `assets/videos` with a cover picture and add it to `clips`, or use a YouTube link: `{ gameId, title, url }`. YouTube only loads after somebody presses play. Only add videos that are already public. |
| Add the Discord server | Put the invite link in the Discord line in `socials`. Lines without a link stay hidden. |
| Change the word box on top | `toy`: each picture has the words that show it and one short answer. |

Only show games that are public. Private test games never go on this site or in this repository.

## Pictures

- Game pictures: `assets/games/<name>-1280.webp` and `-780.webp` (16:9). `assets/share.jpg` (1200x630) is the picture people see when the link is shared.
- They are our own 3D renders, not gameplay screenshots. The characters use avatar models from the Roblox Creator Docs, CC BY 4.0: keep that credit in the footer.
- Font: Rubik (SIL Open Font License), served from `assets/rubik.woff2`; the licence is in `assets/rubik-OFL.txt`.

## Look

One purple page. Yellow is only for things you press to play. The box on top looks like the one in Type Your Power. Made for phones first (390 px wide), then for computers.

## Test on your computer

`python -m http.server` in this folder, then open http://localhost:8000. Check it at phone width too. The one missing file you will see is `/api/feedback`: that only exists on Cloudflare, and without it the feedback part stays hidden.

## Feedback inbox (switched off)

The "Tell us" part only shows up when `/api/feedback` says it is switched on.

Feedback is disabled unless all four production settings exist. The private D1 inbox is intentionally not exposed by a public read API. Before enabling, review applicable child-privacy requirements for a Roblox audience; do not collect personal details from children, publish submissions, or treat the user warning as age verification. Establish a retention/deletion and moderation policy. Keep the feature disabled if those requirements are not met.

1. In Cloudflare, create a D1 database (e.g. purplepilot-feedback), use its Console to run the SQL in `feedback-schema.sql`.
2. Create a Turnstile widget for purplepilotstudios.pages.dev (Managed mode).
3. In Workers & Pages > purplepilotstudios > Settings > Bindings, bind the database as FEEDBACK_DB. In Variables and Secrets add TURNSTILE_SITE_KEY (text), TURNSTILE_SECRET_KEY (secret), and FEEDBACK_ENABLED (text, initially false). Never commit the secret.
4. After privacy review, change FEEDBACK_ENABLED to true and redeploy. Confirm the form appears, submit a test report, and check the private D1 Console with SELECT * FROM feedback ORDER BY created_at DESC LIMIT 50;. Delete the test entry. If verification or insert fails, no success is displayed.
5. For periodic deletion, run DELETE FROM feedback WHERE created_at < datetime('now','-90 days'); or a shorter retention interval according to your policy. This is manual, not automatic.
6. To allow a newly registered game in feedback, update the server-side gameIds allowlist in functions/api/feedback.js as well as config.js.

The app stores only game ID, category, message, generated identifier, timestamp and review status. It does not intentionally persist IPs, emails or Roblox usernames. Cloudflare/Turnstile process technical request data; YouTube embeds are third-party content. No user feedback is sent to GitHub. Treat incoming messages as untrusted data if imported into Purple Bot.

Current site uses Git integration. Pages Functions are built by Cloudflare; no new paid service is required for normal free-tier usage, subject to quotas. Use the dashboard to check deployment and test the complete feedback flow before enabling it publicly.

Official docs: https://developers.cloudflare.com/pages/functions/bindings/ and https://developers.cloudflare.com/turnstile/get-started/server-side-validation/.

## Restricted production setup test (keep FEEDBACK_ENABLED=false)

Add a separate cryptographically random secret of at least 32 characters as `FEEDBACK_TEST_KEY` under production Variables and Secrets, then redeploy. Do not use or share the Turnstile secret. Visit https://purplepilotstudios.pages.dev/feedback-test.html and enter the setup key. The test verifies the existing D1 table, requires a real Turnstile challenge, and writes and reads back a single fixed synthetic row. Public feedback remains off. The setup key is sent only in an HTTPS request header, not in a URL or stored by the page. Do not enable this setup mode with a weak key.

In D1 Console run:
`SELECT * FROM feedback WHERE id='purplepilot-setup-test';`
After verifying, run:
`DELETE FROM feedback WHERE id='purplepilot-setup-test';`
Remove the FEEDBACK_TEST_KEY secret and redeploy. The test mode also refuses access whenever FEEDBACK_ENABLED is not exactly false.

The public launch remains separate: assess the child audience, applicable privacy obligations, appropriate safeguards, retention, moderation and notice before enabling. A warning is not age verification or a substitute for legal review. This setup test does not verify regulatory compliance.
