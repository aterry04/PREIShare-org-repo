# Pull request proposal: Saved Properties shortlist

## Proposal identity

This document is a proposal to merge the branch `feature/saved-properties` into `main`.
It is not a second copy of the PREIshare app, not a new repository, and not a new hosting project.
It does not replace `docs/onboarding/pr-description.md`. That Sprint 1 file stays as it is.

Status: not opened yet. Not merged. Not verified on the Production URL.
Opening the pull request is the next step. Merging waits until the existing checks are green and a human has reviewed.

## User-visible change

A signed-in investor can, on this branch:

- Keep a private shortlist of properties they chose to save. Other investors must not see or change that list. Source: `docs/saved-properties/demo-script.md`.
- Save a listing and later remove it. The button words are Save, then Saved — Remove. Source: `src/components/listings/SavePropertyButton.tsx`, used on `src/components/listings/ListingCard.tsx` and `src/components/search/SearchResults.tsx`.
- Open a page titled Saved properties at `/saved`. A visitor who is not signed in is sent to the existing login page. Source: `src/routes/saved.tsx`. The layout nav list includes a label Saved with path `/saved`. Source: `src/components/layout/navConfig.ts`.
- See More like this on a saved row. It reuses the search this app already had. Source: `src/components/saved/MoreLikeThis.tsx`.

This proposal does not add a new app, a new `properties` table, a second embedding column, a second CI workflow, or a new Vercel project. Source: `docs/saved-properties/delivery-plan.md`.

The local rehearsal did not show these clicks working. See How to demo.

## Privacy risk

One investor must not read or change another investor's saved rows. Hiding the Save button is not that protection. The database rule is Row Level Security on `saved_properties`, in `supabase/migrations/20260415000000_saved_properties.sql`. The server helper `savedRowBelongsToUser` in `src/server/saved-properties.ts` agrees with that rule. This note does not say the app is safe to merge.

Rehearsal evidence: `docs/saved-properties/demo-rehearsal.md` says a second investor was not used. "Privacy between two investors was not tested. I am not calling it proven."

## How to demo

Follow `docs/saved-properties/demo-script.md`. Do not invent steps that file does not contain.

1. Sign in as Investor A on the existing Sponsor sign in page. Click Sign in.
2. On a listing card, click Save and expect Saved — Remove.
3. On PREIshare property search, click Save on one result.
4. Click the nav label Saved. The address ends in `/saved`. The page title is Saved properties.
5. Point at More like this on a saved row.
6. Click Saved — Remove on one saved property.
7. Sign out, sign in as Investor B on the same Sponsor sign in page, and open Saved. Investor A's property should be absent.

Rehearsal result (from `docs/saved-properties/demo-rehearsal.md` only): blocked, with one failed step. On `http://localhost:3000/`, a signed-out visit to `/saved` opened Sponsor sign in. That gate worked. Search showed Search failed, with no Save button. The top navigation showed Home, About, Search, and Docs, and no Saved link. Sign-in, save, remove, More like this, and the second investor were not observed. This was not the Production URL.

## Checks that must be green before merge

Source: `.github/workflows/pr-ci.yml`. Do not edit that file. Do not add a workflow.

Job copied from that file: id `ci`, name `Quality checks`.

These existing checks must pass, using the step names in that file:

- install (step name: Install dependencies)
- lint (step name: Lint)
- typecheck (step name: Typecheck)
- test (step name: Test)
- build (step name: Build)

A green check means those automated steps passed. It is not human approval. It is not Production proof.

## Limits

- An AI review may advise only. It must not approve, merge, or declare PREIshare safe. See `docs/ci/ai-pr-review-prompts.md`.
- Do not paste the shape-sample findings from that file. They are not findings about this branch.
- No passwords, service-role keys, or connection strings belong in this note.

## Claim check

| Claim | Evidence file already on this branch | Matches? |
| --- | --- | --- |
| Investor can open a signed-in /saved page | src/routes/saved.tsx | yes |
| Saved is a nav label whose path is /saved | src/components/layout/navConfig.ts | yes |
| Save and remove appear on cards and search results | src/components/listings/SavePropertyButton.tsx, src/components/listings/ListingCard.tsx, src/components/search/SearchResults.tsx | yes |
| More like this reuses the existing search | src/components/saved/MoreLikeThis.tsx | yes |
| Shortlist is private to the signed-in investor | supabase/migrations/20260415000000_saved_properties.sql and src/server/saved-properties.ts | yes |
| Rehearsal did not prove that privacy and did not complete save or More like this | docs/saved-properties/demo-rehearsal.md | yes |
| Required checks are install, typecheck, build, lint, and test under job ci / Quality checks | .github/workflows/pr-ci.yml | yes |
| This proposal is not opened, not merged, and not verified on Production | docs/saved-properties/delivery-plan.md | yes |

## Out of scope

This file does not open the pull request, merge it, or prove the Production URL.
