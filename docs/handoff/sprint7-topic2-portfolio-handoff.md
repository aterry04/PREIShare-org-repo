# Saved Properties portfolio handoff (Sprint 7, topic 2)

Who this is for: the PREIshare sponsor (plain language) and a future hiring manager (proof).

## What an investor can do on Monday

A signed-in investor can save a property from an existing property card and from search results. They can remove that property from their private shortlist. They can open a page titled Saved properties at /saved on the site they already use. On a saved property they can see More like this, which suggests similar listings with the similarity search this app already had. It does not add a second search.

The live address is https://prei-share-org-repo-woad.vercel.app/ . That is the same free Vercel Hobby project recorded in docs/vercel-hobby-setup.md. A Preview URL, localhost, and a 404 are not this proof.

## Privacy a sponsor can repeat

Each investor can see and change only their own saves, because the database returns only that person's rows. Hiding the Save button is not the protection.

The local rehearsal opened the existing Sponsor sign in page from a signed-out visit and did not sign in. Search showed Search failed. A second test account was not recorded in that rehearsal.

The later live check on the Production URL did record a second account. That check says the saved list stayed private between accounts. The shared search catalog can still show the same houses.

## What changed since the topic 1 handoff

The earlier note is [docs/handoff/sprint7-topic1-saved-properties-handoff.md](sprint7-topic1-saved-properties-handoff.md).

Topic 1's shortlist is done and live. The earlier note said the feature was not on Production yet. That warning is outdated because this topic merged `feature/saved-properties` and verified the same Production URL.

Feature branch that was merged: `feature/saved-properties`.

## Delivery proof

- Demo script: [../saved-properties/demo-script.md](../saved-properties/demo-script.md)
- What the rehearsal showed: [../saved-properties/demo-rehearsal.md](../saved-properties/demo-rehearsal.md)
- Green check, then the review record, then the merge. The existing workflow `.github/workflows/pr-ci.yml` was not replaced. pr-ci (the existing automatic check: install, typecheck, build, lint, and test) was green. A human review was written. Privacy in that review was still needs-info, and the merge was completed afterward so the live site could be checked. Merge commit `1383e0fa21dd343b9d86c2777b92899dc4526836`. Record: [../saved-properties/merge-record.md](../saved-properties/merge-record.md)
- Environment-variable name check (names only; values stay in the host dashboard, not in git): [../saved-properties/env-var-verification.md](../saved-properties/env-var-verification.md)
- Production verification: [../saved-properties/production-verification.md](../saved-properties/production-verification.md)

## What a hiring manager can check

The delivery notes were drafted with a coding agent, then judged against the shortlist that topic 1 had already built. A preview link was not treated as the live site. No passwords, keys, or connection strings were pasted into these notes. The live proof is the stable Production URL, HTTP 200, the save and remove clicks, More like this, and an empty Hobby log view rather than invented log lines.

## Honest next actions

- Ask the sponsor which extra shortlist detail they want next, on this same site.
- Practice the one-sentence privacy explanation in an interview: the database returns only that person's rows, and hiding the button is not the protection.

## What we did not do

No new app. No recreated properties table. No second embedding column. No second CI workflow. No new Vercel project. No secrets in this file.

## Notes this handoff is based on

- docs/handoff/sprint7-topic1-saved-properties-handoff.md
- docs/saved-properties/demo-script.md
- docs/saved-properties/demo-rehearsal.md
- docs/saved-properties/merge-record.md
- docs/saved-properties/env-var-verification.md
- docs/saved-properties/production-verification.md
