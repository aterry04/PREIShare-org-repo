# Saved Properties demo rehearsal

## Where I rehearsed

- Date: 2026-12-07
- Branch: feature/saved-properties
- Script followed: docs/saved-properties/demo-script.md
- Place: local development server only
- Local address I opened: http://localhost:3000/
- This was not the Production URL and not a Preview URL.
- Test investor label (no password): none. I did not sign in.

## Steps I followed

### Script step: 1. Sign in as Investor A

- What the script told me to do: Open the existing Sponsor sign in page, sign in as Investor A, and see a signed-in view with Sign out.
- What I did: I opened http://localhost:3000/saved while signed out. I did not type an email or a password.
- What I saw (heading, button, list, or error text): The address became http://localhost:3000/login. Heading: Sponsor sign in. Sentence: Sign in to manage PREIshare properties you are allowed to see. Fields: Email and Password. Button: Sign in. Link: Create an account. I did not see Sign out.
- Result: not observed

### Script step: 2. Save a property from a card

- What the script told me to do: On a listing card, click Save and see the button change to Saved — Remove.
- What I did: I opened http://localhost:3000/dashboard/listings while still signed out.
- What I saw (heading, button, list, or error text): The address became http://localhost:3000/login again, with the same Sponsor sign in heading. I did not see a listing card, a title, a price, or a Save button.
- Result: not observed

### Script step: 3. Show the same control on search results

- What the script told me to do: Open PREIshare property search and click Save on one result.
- What I did: I opened http://localhost:3000/search, typed quiet cabin near water, and clicked Search.
- What I saw (heading, button, list, or error text): Heading: PREIshare property search. The button changed to Searching… and then back to Search. An alert said Search failed. No result rows and no Save button appeared.
- Result: failed

### Script step: 4. Open Saved

- What the script told me to do: Click the nav label Saved and see the title Saved properties.
- What I did: I looked at the top navigation on the pages above. I had already opened /saved while signed out.
- What I saw (heading, button, list, or error text): The top navigation showed PREIshare, Home, About, Search, and Docs. There was no Saved link. Opening /saved while signed out showed Sponsor sign in, not the heading Saved properties.
- Result: failed

### Script step: 5. Open More like this

- What the script told me to do: Point at the More like this block on a saved row.
- What I did: I did not reach a saved row.
- What I saw (heading, button, list, or error text): I did not see More like this, Looking for similar listings…, or No similar listings yet.
- Result: not observed

### Script step: 6. Remove one

- What the script told me to do: Click Saved — Remove and see that property leave the shortlist.
- What I did: I did not reach a shortlist.
- What I saw (heading, button, list, or error text): I did not see Saved — Remove or Removing….
- Result: not observed

### Script step: 7. Second investor cannot see the first shortlist

- What the script told me to do: Sign out, sign in as Investor B on the same Sponsor sign in page, and open Saved.
- What I did: I did not sign in as Investor A or Investor B.
- What I saw (heading, button, list, or error text): I never reached a Saved properties page, so I did not see whether B's list omitted A's property.
- Result: not observed

### Signed-out visit to /saved

- What I did: In the same browser window, with no sign-in during this rehearsal, I opened http://localhost:3000/saved. This was not a private window. I had not signed in, so the session was signed out.
- Where I landed: http://localhost:3000/login
- What I saw: Heading Sponsor sign in, the Email and Password fields, and the Sign in button.
- Result: worked

## Mismatches with the script

- Script step 3: search did not show results or a Save button. The screen said Search failed.
- Script step 4: the top navigation I saw has no Saved link. Signed-out /saved shows Sponsor sign in, not Saved properties.
- Script steps 1, 2, 5, 6, and 7 were not completed. I did not sign in, so I did not see Save, Saved — Remove, More like this, or a second investor's shortlist.
- The signed-out visit did match the script's sign-in gate: /saved sent me to the existing Sponsor sign in page.

## Privacy note

- Second test account available: no account was used
- What I tried: Not run. I did not sign in as a second test investor.
- What I saw: I did not see a second investor's shortlist, and I did not see Investor A's saves in another account.
- Privacy between two investors was not tested. I am not calling it proven.

## What I will tell the sponsor

On this computer, at http://localhost:3000/, a signed-out visit to /saved opened the existing Sponsor sign in page. I did not sign in, so I did not save a property, open a shortlist, or show that a second investor cannot see the first list. Search showed Search failed, and the top navigation I saw did not include Saved. This rehearsal does not show the feature on the public site.

## Honesty check

I wrote the facts from the screen first. These sentences match what I saw. I removed any sentence an agent added that I did not observe. No password, API key, or .env value is in this file.
