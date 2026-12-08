# Saved Properties sponsor demo script

Audience: a sponsor who does not write code.
Branch: feature/saved-properties
This file is the talk track only. It is not the rehearsal notes and not a pull request.

## Who this is for

We will click through the private Saved list in the PREIshare app you already have. We will not tour code, and we will not open a new website.

## What not to claim

Say these limits out loud if the sponsor asks "is this a new site?"

- This is not a new website and not a new hosting project. It is the same PREIshare app.
- We did not add a second embedding column, and we did not add a new similarity function. More like this reuses the search this app already had.
- This script is not proof the change is merged, and it is not proof it is already on the public Production URL.
- We will not show passwords, keys, or .env values.
- Hiding the Save button is not what keeps the list private.

## People in the demo

- Investor A: the test account that saves a property. Do not write the password here.
- Investor B: a different test account you already have. Used only to show B cannot see A's shortlist. Do not create a new database.

## Click map

| Beat | What you click | Words on screen | File this click maps to | Why this shows the list is private |
| --- | --- | --- | --- | --- |
| Sign in as Investor A | The existing Sign in button on Sponsor sign in | Sponsor sign in, Email, Password, Sign in. While it waits, the button says Signing in… | src/routes/saved.tsx sends a visitor who is not signed in to the existing login page | The shortlist is not a public page. A person who is not signed in does not get this list. |
| Save from a property card | Save on one listing card | The card shows the listing title, city, region, status, and price, then Save. After it saves, the button says Saved — Remove. While it waits, it says Saving… | src/components/listings/ListingCard.tsx and src/components/listings/SavePropertyButton.tsx | The save belongs to this signed-in account, not a shared company list. |
| Same control on search | Save on one search result | The page title is PREIshare property search. The button uses the same words: Save, then Saved — Remove | src/components/search/SearchResults.tsx and src/components/listings/SavePropertyButton.tsx | Search listings are shared. Only the shortlist row is private. |
| Open Saved | Nav label Saved | Path is /saved, not /saved-properties. The page title is Saved properties | src/components/layout/navConfig.ts and src/routes/saved.tsx | The page loads this account's rows. Do not type a user id in the address. |
| More like this | The More like this block on a saved row | Heading: More like this. While it waits: Looking for similar listings… If there are none: No similar listings yet. | src/components/saved/MoreLikeThis.tsx | Suggestions are similar listings, not another investor's private saves. No new embedding column. |
| Remove one | Saved — Remove | While it waits, the button says Removing… The property leaves this account's list | src/components/listings/SavePropertyButton.tsx | This account removes its own row. The listing stays for everyone else. |
| Investor B | Sign out, then sign in as B, then open Saved | The existing control says Sign out. B's Saved properties page does not show A's property | src/routes/saved.tsx | Same app, different account. The database keeps each shortlist private. Hiding a button is not the protection. |

## Talk track

Save two properties before you remove one, so More like this is still on screen. If you only saved one property, open More like this before you remove it, and say that you changed the order so the block is still visible.

### 1. Sign in as Investor A

Say: We are signing in as one investor on the app we already have. This is not a new login system.
Click: open the existing Sponsor sign in page. Type Investor A's email. Do not read the password aloud. Click Sign in.
You should see: a signed-in investor view, with Sign out available on the dashboard.
Privacy, in sponsor words: a person who is not signed in does not get this shortlist.

### 2. Save a property from a card

Say: I will save one listing that is already in the app. I am naming the property by the title on the card, not by a secret.
Click: on a listing card, click Save.
You should see: the button change to Saved — Remove. If it is still working, it says Saving…
Privacy, in sponsor words: this save is for Investor A only.

### 3. Show the same control on search results

Say: Search is the shared list of listings. Saving one still makes a private row for this investor.
Click: open PREIshare property search and click Save on one result.
You should see: that result's button change to Saved — Remove.
Privacy, in sponsor words: we did not make the listing private. We added it to this investor's shortlist.

### 4. Open Saved

Say: This investor's shortlist has its own page. The link is the word Saved, and the address ends in /saved.
Click: the nav label Saved.
You should see: the title Saved properties, and the properties you just saved. You should not see a box that asks for a user id. If the list were empty, the page would say You have not saved any properties yet.
Privacy, in sponsor words: this page is this account's list.

### 5. Open More like this

Say: These are similar listings, using the search this app already had. They are not a second copy of someone else's shortlist.
Click or point: the More like this block on a saved row.
You should see: the heading More like this. If it is still loading, say Looking for similar listings… If nothing comes back, say No similar listings yet. Do not invent results.
Privacy, in sponsor words: these suggestions are not another investor's saved list, and we did not add a second embedding column.

### 6. Remove one

Say: We are taking one property off A's list. We are not deleting that listing for everyone else.
Click: Saved — Remove on one saved property. Leave the other one on the list.
You should see: that property leave A's shortlist. While it waits, the button says Removing…
Privacy, in sponsor words: only this account's row changes.

### 7. Second investor cannot see the first shortlist

Say: Same app, different signed-in person. Investor B should not see what Investor A saved.
Click: Sign out, using the control this app already has. Sign in as Investor B on the same Sponsor sign in page. Open Saved again.
You should see: Investor A's property is absent. B may have their own saves. Those are not A's.
Privacy, in sponsor words: this is the proof. Hiding a button would not be enough. Each shortlist belongs to the signed-in account.

## Read-aloud check

- I can say this without opening a code file.
- Every beat maps to a path in the click map.
- No password, key, or .env value is in this file.
- I did not claim a new website, a new hosting project, a second embedding column, or a finished Production deploy.
