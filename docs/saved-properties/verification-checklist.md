# Saved Properties verification checklist

Walk through these checks for behavior a unit test cannot safely pretend. The automated ownership cases live in `src/server/saved-properties.test.ts` and call `savedRowBelongsToUser`.

## How to run the checks that already exist

- From the project folder (the folder that contains `package.json`), run `npm run typecheck`.
- Then run `npm run test`.
- Those script names are the ones in `package.json`. `.github/workflows/pr-ci.yml` already runs `npm run typecheck` and `npm run test`.
- Do not add a second GitHub Actions workflow. Do not add a file under `.github/workflows`. Do not edit `pr-ci.yml` to invent a second pipeline.

## Two-investor thought experiment (Row Level Security)

- Investor A saves a property. The row's user id is A's id, the same id `auth.uid()` would return for A.
- Investor B signs in. B's shortlist query must not return A's row.
- If B tries to remove A's row, the database must refuse because the row does not belong to B.
- Hiding Save or Remove in the browser is not the protection. Row Level Security is the lock. `savedRowBelongsToUser` must agree with that rule. It does not replace it.
- The helper returns true only when both ids are present and equal. A different id, or a missing id, returns false. That is what `src/server/saved-properties.test.ts` asserts.

## /saved sign-in gate

- While signed out, open `/saved` (`src/routes/saved.tsx`).
- Expect the app's existing signed-out behavior: `beforeLoad` redirects to `/login`.
- A signed-out visitor must not see another investor's shortlist.
- Do not build a new auth system for this check.

## Save and remove

- On a listing card (`src/components/listings/ListingCard.tsx`), Save adds the property for the signed-in investor only. The control then offers Remove. Remove drops that investor's row only.
- The same shared control, `src/components/listings/SavePropertyButton.tsx`, appears on search results (`src/components/search/SearchResults.tsx`). Do not build a second button.

## More Like This

- More Like This (`src/components/saved/MoreLikeThis.tsx`) reuses the existing search helper `searchPropertiesByText` in `src/lib/property-search.ts`, which calls `match_properties`.
- It does not add a second embedding column, a new pgvector migration, or a recreated `properties` table.

## Secrets

- No service role key, anon key, password, or live project URL belongs in the test or in this checklist.
