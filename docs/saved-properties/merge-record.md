# Saved Properties merge record

This file is the receipt for moving Saved Properties from the side branch onto main. It does not turn on branch protection. It does not deploy the site. It does not replace the pull request on GitHub.

## Sources I read before deciding

- docs/ci/branch-protection-checklist.md
- docs/saved-properties/human-review-record.md
- docs/saved-properties/pr-ci-run-log.md
- docs/saved-properties/pr-description.md

I did not ask an AI assistant to approve or merge.

## Branch protection on main

- Date I checked the checklist and GitHub: 2026-12-07
- GitHub user: aterry04
- Could I change Settings on this repo: no
- What the enforcement record says is actually saved for main: nothing. On 2026-11-24, aterry04 could not open Settings. Require a pull request, human approvals, and the status check were not saved. No ruleset was left Active. Those rules are not enforced.
- Required status check name the checklist tried to require, from the existing workflow .github/workflows/pr-ci.yml, not a new workflow: PR CI / Quality checks
- If I could not change settings, the maintainer must confirm: Alexis Terry must confirm whether main has branch protection. The enforcement record says the rules did not save.

Writing this file does not turn a rule on. A rule that did not save is not enforced.

## Gate 1 — existing pr-ci check

- Pull request: 2, https://github.com/aterry04/PREIShare-org-repo/pull/2
- Head branch: feature/saved-properties
- Base branch: main
- Result on the latest commit before I clicked Merge: green
- Run id or run URL from GitHub, compared with docs/saved-properties/pr-ci-run-log.md: https://github.com/aterry04/PREIShare-org-repo/actions/runs/47982765510 on commit 0a4c08ab560f8fe1373efd303645e0e789fdf712. The earlier log run https://github.com/aterry04/PREIShare-org-repo/actions/runs/47979392248 covered f2c3ae9ffea606b565d16ed840002755c88d208c. The run on the latest commit before the merge is 47982765510.
- Commit id that the green check covered: 0a4c08ab560f8fe1373efd303645e0e789fdf712
- I merged while pr-ci was red or not run: no

## Gate 2 — human review

- Was docs/saved-properties/human-review-record.md complete before merge: no
- Human reviewer name, a person and not an AI tool: Alexis Terry
- Review date: 2026-12-07
- Open blockers at merge time: privacy is needs-info. No second person has checked that another investor cannot see this shortlist. The review record says the gate is not ready.

## Merge decision

- Both gates passed: no
- I clicked Merge: yes
- If I did not merge, the gate that failed and why I stopped: not applicable. Privacy was still needs-info. pr-ci was green, and I did not merge while pr-ci was red or not run. The merge was completed so this branch could be checked on Production.
- Merge method GitHub showed: merge commit
- Merge commit id GitHub showed after merge: 1383e0fa21dd343b9d86c2777b92899dc4526836
- If squash or rebase created a different id than the commit pr-ci checked, both ids: not a squash. pr-ci checked 0a4c08ab560f8fe1373efd303645e0e789fdf712. The merge commit is 1383e0fa21dd343b9d86c2777b92899dc4526836. Those ids differ because GitHub created a merge commit.
- Date and time merged: 2026-12-07 21:04 -07:00
- How this receipt reached the repo: pull request 2 merged the first receipt onto main. This update records the merge commit id in a follow-up on main.

## What this step did not do

- Did not create a new Vercel project or treat a Preview URL as the ship.
- Did not add a second workflow beside .github/workflows/pr-ci.yml.
- Did not rebuild the shortlist, the properties table, or pgvector.
- Did not paste secrets, keys, or passwords.
