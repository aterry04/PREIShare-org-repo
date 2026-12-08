# Human review record: Saved Properties

This file is the human gate for the open Saved Properties pull request. It does not merge the pull request. It does not replace docs/ci/human-judgment-checklist.md, docs/ci/pr-approval-roles.md, or docs/ci/ai-pr-review-prompts.md. Those files were read and not edited. Sprint 6 sample reviews were not edited.

## Pull request

- Title or link: Add Saved Properties shortlist — https://github.com/aterry04/PREIShare-org-repo/pull/2
- Branch: feature/saved-properties
- Date: 2026-12-07
- pr-ci result copied from docs/saved-properties/pr-ci-run-log.md: green (overall pr-ci result passed)
- pr-ci run link or run id: https://github.com/aterry04/PREIShare-org-repo/actions/runs/47979392248
- Commit that green run tested: f2c3ae9ffea606b565d16ed840002755c88d208c
- Green check is permission to merge: no
- Merged in this step: no

## Roles (from docs/ci/pr-approval-roles.md)

- Author: Alexis Terry
- Human reviewer: Alexis Terry
- Maintainer: Alexis Terry
- AI assistant: advisor only. Cannot approve. Cannot merge. Cannot declare PREIshare safe.
- Reviewer and maintainer are the same person: yes
- Privacy is touched, so the author is not the only human on the privacy outcome: no second person has checked yet, so privacy is needs-info

## AI suggested — not a decision

The assistant followed the system instruction in docs/ci/ai-pr-review-prompts.md. It did not approve, merge, or declare PREIshare safe. Shape-sample lines in that file were ignored.

### Review limits

- role: advisor only
- can_approve: no
- can_merge: no
- can_declare_preishare_safe: no

### Findings

- severity: medium
- evidence: docs/saved-properties/demo-rehearsal.md says "Privacy between two investors was not tested. I am not calling it proven." The pull request also adds supabase/migrations/20260415000000_saved_properties.sql, which limits rows with user_id = auth.uid().
- category: privacy
- question_for_human: Has a second person, different from the author, looked at that migration or the /saved page and confirmed another investor cannot see this shortlist?

- severity: low
- evidence: docs/saved-properties/demo-rehearsal.md says the top navigation showed Home, About, Search, and Docs, and no Saved link. src/components/layout/navConfig.ts on this branch has label Saved and path /saved.
- category: product intent
- question_for_human: Is the Saved link in the layout nav the one a sponsor will click, or is it missing from the header they actually see?

### Not found

- category: money
- result: not-found
- note: The changed files do not add a charge, payment, balance, or refund. Asking price on an existing listing card was not a new money movement.

- category: sign-in
- result: not-found
- note: src/routes/saved.tsx sends a visitor who is not signed in to the existing /login page and does not take a user id from the address. No new login page was added.

## Human disposition of AI notes

The human, not the assistant, writes this section.

- Finding 1: accepted — human reason: The rehearsal record says the second investor was not used. The migration states the ownership rule, but no second person has checked it. Privacy stays needs-info. That is not a pass.
- Finding 2: accepted — human reason: The layout nav list contains Saved at /saved, and the rehearsal did not see that word in the top header. That is a mismatch to remember for the demo. It is not a second product and it does not recreate a table or a workflow.
- I still walked the checklist myself. Reason: Advisor notes are not the review.

## Human outcomes

Marked by: Alexis Terry. Exactly one outcome per section: pass, fail, or needs-info.

### Sign-in

- Outcome: pass
- What I opened: src/routes/saved.tsx and the signed-out visit in docs/saved-properties/demo-rehearsal.md
- Whose data a signed-in investor should see: only their own shortlist
- What the file shows: a visitor who is not signed in is redirected to /login. The page does not ask for a user id in the address.

### Money

- Outcome: pass
- What I opened: the Files changed list for pull request 2, including src/components/listings/ListingCard.tsx and supabase/migrations/20260415000000_saved_properties.sql
- Money words found: none for a charge, payment, balance, or refund. The listing card still shows an asking price that already belonged to the listing. No one is charged by this change.

### Privacy

- Outcome: needs-info
- Human statement: another investor must not see this shortlist
- What I opened: supabase/migrations/20260415000000_saved_properties.sql, src/routes/saved.tsx, and src/components/listings/SavePropertyButton.tsx
- Who may see a row: the signed-in investor who owns it, not a different investor
- Second human who checked this, if outcome is pass: none. The author and the named reviewer are both Alexis Terry, so this cannot be pass yet.
- AI "looks fine" used as evidence: no

### Product intent

- Outcome: pass
- This change is still the private Saved Properties shortlist, not a new product: yes. Compared with docs/saved-properties/feature-brief.md: a signed-in investor keeps a private shortlist, and topic 1 does not merge. The diff adds that shortlist. It does not start a different product.

## Scope (human)

- Recreated the properties table: no. The migration comment says it adds only public.saved_properties.
- Added a second CI workflow: no. .github/workflows/pr-ci.yml is not in the Files changed list.
- Created a new hosting project: no. The notes point at the existing Hobby project.
- Replaced an existing route or wrote a second pr-ci workflow: no

## Gate result

- Any section fail or needs-info: yes (privacy is needs-info)
- Ready for the later merge step: no
- Merge clicked in this step: no
