# Production deploy check — merge reached the existing Hobby project

Date: 2026-12-07
Checked after the merge to main: no

The merge record says Saved Properties was not merged. This note cannot say that merge is the Production deployment. The lines below are the stable site as it is today, and the missing merge commit.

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

- Preview or git-hash URL I saw (or "none shown"): none shown
- Accepted a Preview URL as proof: no
- Accepted a git-hash deployment URL as proof: no
- Why: only the stable Production URL is the sponsor's site.

## Deployment from the merge

- Merge commit from docs/saved-properties/merge-record.md: not merged
- Production deployment id or name: not observed. I did not open the Deployments list, and there is no merge commit to select.
- Deployment git commit: not observed
- Merge commit and deployment commit match: no
- Deployment target: not observed. The setup note says this project publishes Production from main. I did not see a deployment of a merge commit.
- Source branch: not observed on a deployment. The setup note says Production deploys from main.
- This deployment is a Preview deployment: no. I did not check a Preview deployment, and I did not treat one as proof.

## Live check

- Final HTTP status on the stable Production URL, after following redirects only on this same host: 200
- Wrote "below 500" or "not a 5xx" as success: no
- What rendered in the browser: the PREIshare app. The page title was PREIshare Investor Dashboard. The page showed PREIshare, Home, About, Search, Docs, and the text "Investor dashboard shell — starter home route." It was not a host 404 or NOT_FOUND page.
- Saw the PREIshare app (not a host 404 / NOT_FOUND page): yes
- 404 or NOT_FOUND on the first check: no
- If a 404 happened: not applicable
- If no 404 happened: not applicable. First check was HTTP 200 and the app rendered. I did not create a new project and did not set outputDirectory to dist.
- A build log that says Ready does not override a live 404: acknowledged

The HTTP 200 is the existing site on that stable URL. It is not proof that the Saved Properties merge commit was published, because that commit does not exist.

## Secrets

- This file has no API keys, service-role keys, tokens, cookies, or .env values.

## Not claimed here

- Environment-variable names are not checked in this note.
- Saved Properties behavior on /saved is not checked in this note.
- This note does not show that a Saved Properties merge commit is the Production deployment. docs/saved-properties/merge-record.md records both gates passed: no, I clicked Merge: no, and merge commit id: not merged.
