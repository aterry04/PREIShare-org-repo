# Saved Properties production verification

Live proof on the existing Production site. Topic 1's local checklist is already completed. This file does not rebuild the feature.

## Result
- Result: FAIL
- Checked at: 2026-12-07 21:25 -07:00
- Checker: Alexis Terry

The signed-in shortlist clicks, the second investor, and the deployment log view were not observed. `VITE_SUPABASE_ANON_KEY` is present on the latest Production build. That does not replace the signed-in clicks.

## Production URL
- Copied from: docs/saved-properties/production-deploy-check.md
- URL used: https://prei-share-org-repo-woad.vercel.app/
- Same existing Hobby project as Sprint 1: yes
- This address is a Preview URL, localhost, or the host dashboard: no

## HTTP status and screen
- How you checked: `curl.exe -s -D - -o NUL` for the home URL and for `/saved`, then `curl.exe -s -o NUL -w "%{http_code} %{url_effective}" -L` for the `/saved` redirect. The page text was read from those same responses.
- Home status code: 200
- Home screen: the PREIshare app. Title PREIshare Investor Dashboard. The page showed PREIshare, Home, About, Search, Docs, and the text "Investor dashboard shell — starter home route."
- Host 404 or NOT_FOUND seen: no
- Signed-out /saved: the first response was HTTP 307 with Location `/login`. Following that redirect stayed on this host and ended at `https://prei-share-org-repo-woad.vercel.app/login` with HTTP 200. The page heading was Sponsor sign in, with Email, Password, Sign in, and a link to Create an account. That is the sign-in gate, not a host 404.
- Signed-in /saved: not observed

## Investor A walkthrough
- Account label: not observed
- Saved a property from: not observed
- /saved after save: not observed
- More Like This: not observed
- Removed one saved property: not observed

## Investor B privacy check
- Second account label: not observed
- Could B see A's saved property: not observed
- B's /saved screen: not observed

## Deployment logs
- Project: existing Hobby project, not a new project
- Deployment: Production deployment named in the deploy-check doc, `67HvkqmHkpQHiio9KVVKfePH6G94`
- Log view label: not observed
- Time window: not observed
- What the logs showed: not observed. The Runtime Logs view was not opened, so this file does not call the log empty and does not invent lines.
- Secret values pasted: no

## Comparison
- Local checklist docs/saved-properties/verification-checklist.md: already completed; this file does not reopen it as unfinished work
- Mismatches with that checklist: the local checklist already describes the signed-out redirect to `/login`. On Production that redirect was observed. Save, the signed-in shortlist, More Like This, remove, and a second investor were not observed on the live site.
- Mismatches with docs/saved-properties/demo-script.md: the script expects Sponsor sign in, Save, Saved properties, More like this, remove, and a second investor. Only the signed-out landing on Sponsor sign in was observed. The other beats were not observed.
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
Checked 2026-12-07 21:25 -07:00 against https://prei-share-org-repo-woad.vercel.app/ only.

Home request returned HTTP 200. The HTML title was PREIshare Investor Dashboard. Visible text included PREIshare, Home, About, Search, Docs, and "Investor dashboard shell — starter home route." No 404 or NOT_FOUND text.

A request to /saved with no session returned HTTP 307 and Location: /login. Following it stayed on https://prei-share-org-repo-woad.vercel.app/login and that page returned HTTP 200. Visible text: Sponsor sign in, Email, Password, Sign in, Create an account.

No sign-in was attempted. No property was saved or removed. More Like This was not opened. No second account was used. The Vercel Runtime Logs page was not opened.

The later Production build includes the public anon credential. No secret values were copied into these notes.
