# Saved Properties production verification

Live proof on the existing Production site. Topic 1's local checklist is already completed. This file does not rebuild the feature.

## Result
- Result: PASS
- Checked at: 2026-12-07 22:14 -07:00
- Checker: Alexis Terry

Save, `/saved`, More like this, remove, and the second-account privacy check were observed on the stable Production URL. The Runtime Logs view for that Production deployment was empty. Empty Hobby logs are the recorded result. No log lines were invented.

## Production URL
- Copied from: docs/saved-properties/production-deploy-check.md
- URL used: https://prei-share-org-repo-woad.vercel.app/
- Same existing Hobby project as Sprint 1: yes
- This address is a Preview URL, localhost, or the host dashboard: no

## HTTP status and screen
- How you checked: `curl.exe -s -D - -o NUL` for the home URL and for `/saved`, then `curl.exe -s -o NUL -w "%{http_code} %{url_effective}" -L` for the `/saved` redirect. The signed-in clicks were done in the browser on that same host.
- Home status code: 200
- Home screen: the PREIshare app. Title PREIshare Investor Dashboard. The page showed PREIshare, Home, About, Search, Docs, and the text "Investor dashboard shell — starter home route."
- Host 404 or NOT_FOUND seen: no
- Signed-out /saved: the first response was HTTP 307 with Location `/login`. Following that redirect stayed on this host and ended at `https://prei-share-org-repo-woad.vercel.app/login` with HTTP 200. The page heading was Sponsor sign in, with Email, Password, Sign in, and a link to Create an account. That is the sign-in gate, not a host 404.
- Signed-in /saved: Saved properties. More like this showed Dock House with Guest Bookings, Lincoln Cul-de-sac House, and Irrigated Crop Parcel. An earlier visit, before `saved_properties` was applied on the existing database, showed "We could not load your shortlist. Please try again." The later visit did not show that error.

## Investor A walkthrough
- Account label: Investor A, preishare-step11a-20261207@mailinator.com
- Saved a property from: the Production site. Saving worked.
- /saved after save: Saved properties, with More like this under the saved row.
- More Like This: Dock House with Guest Bookings, Lincoln Cul-de-sac House, and Irrigated Crop Parcel.
- Removed one saved property: remove worked. The button changed back.

## Investor B privacy check
- Second account label: Investor B
- Could B see A's saved property: no
- B's /saved screen: the saved list stayed private between accounts. The shared search catalog can still show the same houses. The shortlist did not.

## Deployment logs
- Project: existing Hobby project, not a new project
- Deployment: the visit was on the current Production deployment `9856ULJ2jHdWe7JoeVn5vX7bbdqQ`. The older deploy-check deployment is `67HvkqmHkpQHiio9KVVKfePH6G94`.
- Log view label: Runtime Logs
- Time window: 2026-12-07 22:05 to 22:14 -07:00
- What the logs showed: the log view was empty. The Hobby plan did not show request lines for this visit.
- Secret values pasted: no

## Comparison
- Local checklist docs/saved-properties/verification-checklist.md: already completed; this file does not reopen it as unfinished work
- Mismatches with that checklist: the signed-out redirect to `/login` matched. Save, More like this, remove, and a private second-account shortlist were then observed on Production. The first signed-in `/saved` load failed until the existing `saved_properties` migration was applied.
- Mismatches with docs/saved-properties/demo-script.md: the script's save, Saved properties, More like this, remove, and second-investor privacy were observed. The demo script's exact loading sentences were not copied down. More like this showed three listing titles rather than "No similar listings yet."
- Env name check docs/saved-properties/env-var-verification.md: already done; no secret values copied here. `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, and `SUPABASE_SERVICE_ROLE_KEY` are present on Production. `SUPABASE_URL` is missing, and the server falls back to `VITE_SUPABASE_URL`.

## Fail rules applied
- Proof address was Preview, localhost, or a dashboard URL: no
- A 404 was treated as success: no
- Overall Result matches the evidence above: yes

## Out of scope
- No new hosting project
- No application code changes in this check
- No second properties table, embedding column, or CI workflow

## Raw notes
Home on https://prei-share-org-repo-woad.vercel.app/ returned HTTP 200 and rendered the PREIshare app. Signed-out /saved returned HTTP 307 to /login, then HTTP 200 on Sponsor sign in.

Investor A signed in on Production. Saving worked. /saved showed Saved properties and More like this, with Dock House with Guest Bookings, Lincoln Cul-de-sac House, and Irrigated Crop Parcel. Remove worked and the button changed back. Sign-out and sign-in worked. The user reported that listings are private between accounts.

Before the migration, /saved showed "We could not load your shortlist. Please try again." The existing script supabase/migrations/20260415000000_saved_properties.sql was then run on project twvlvorheamrmrfktcgi.

Runtime Logs for the current Production deployment were opened and the view was empty. No passwords or keys were written here.
