# Production deploy check — merge reached the existing Hobby project

Date: 2026-12-07
Checked after the merge to main: yes

## Files I read

- docs/vercel-hobby-setup.md
- docs/saved-properties/production-readiness.md
- docs/saved-properties/merge-record.md

## Same project

- Host: the existing Vercel Hobby project from docs/vercel-hobby-setup.md
- Plan: Hobby (free). No new Vercel project. No new GitHub repository.
- Production branch for this project: main
- Created a second hosting project for this check: no

## Stable Production URL

- Production URL: https://prei-share-org-repo-woad.vercel.app/
- Copied from docs/vercel-hobby-setup.md: yes
- This address has no branch name and no long git hash: yes
- Used localhost as proof: no
- Used a Vercel dashboard URL as the site address: no

## URLs I did not accept

- Preview or git-hash URL I saw (or "none shown"): https://prei-share-org-repo-rdfpl310a-alexis-terrys-projects.vercel.app
- Accepted a Preview URL as proof: no
- Accepted a git-hash deployment URL as proof: no
- Why: only the stable Production URL is the sponsor's site.

## Deployment from the merge

- Merge commit from docs/saved-properties/merge-record.md: 1383e0fa21dd343b9d86c2777b92899dc4526836
- Production deployment id or name: 67HvkqmHkpQHiio9KVVKfePH6G94
- Deployment git commit: 1383e0fa21dd343b9d86c2777b92899dc4526836
- Merge commit and deployment commit match: yes
- Deployment target: Production
- Source branch: main
- This deployment is a Preview deployment: no

## Live check

- Final HTTP status on the stable Production URL, after following redirects only on this same host: 200
- Wrote "below 500" or "not a 5xx" as success: no
- What rendered in the browser: the PREIshare app. The page title was PREIshare Investor Dashboard. The page showed PREIshare, Home, About, Search, Docs, and the text "Investor dashboard shell — starter home route." It was not a host 404 or NOT_FOUND page.
- Saw the PREIshare app (not a host 404 / NOT_FOUND page): yes
- 404 or NOT_FOUND on the first check: no
- If a 404 happened: not applicable
- If no 404 happened: not applicable. First check was HTTP 200 and the app rendered. I did not create a new project and did not set outputDirectory to dist.
- A build log that says Ready does not override a live 404: acknowledged

## Secrets

- This file has no API keys, service-role keys, tokens, cookies, or .env values.

## Not claimed here

- Environment-variable names are not checked in this note.
- Saved Properties behavior on /saved is not checked in this note.
- This note only shows that the merge commit is the Production deployment on the existing Hobby project and that the stable URL returns HTTP 200 and renders the app.
