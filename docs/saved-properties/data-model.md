# Saved properties data model

## Migration file

- Path: supabase/migrations/20260415000000_saved_properties.sql
- Creates: public.saved_properties, unique (user_id, property_id), index on user_id, RLS, four policies
- Does not create: properties, property_listings, pgvector, an embedding column, or match_properties

## Columns (later steps must keep these names)

| Column | Type | Rule |
| --- | --- | --- |
| id | uuid | primary key, default gen_random_uuid() |
| user_id | uuid | not null, references auth.users(id) on delete cascade, compared to auth.uid() |
| property_id | uuid | not null, references public.property_listings(id) on delete cascade |
| created_at | timestamptz | not null, default now() |

## Foreign key target

- Listings table used: public.property_listings
- Why this name: docs/saved-properties/feature-brief.md records the existing catalog as property_listings, created in supabase/migrations/20250321000000_property_listings.sql. There is no public.properties table to point at.
- This migration does not CREATE that table: yes

## Policies (plain language)

| Policy | Action | Who | Rule |
| --- | --- | --- | --- |
| saved_properties_select_own | SELECT | authenticated | USING user_id = auth.uid(). A signed-in investor sees only their own saves. |
| saved_properties_insert_own | INSERT | authenticated | WITH CHECK user_id = auth.uid(). A new row that names someone else's user id is rejected. |
| saved_properties_update_own | UPDATE | authenticated | USING and WITH CHECK user_id = auth.uid(). They can edit only their own row, and they cannot change it so it belongs to someone else. |
| saved_properties_delete_own | DELETE | authenticated | USING user_id = auth.uid(). They can remove only their own saves. |
| (none) | any | anon | No policy. Privileges are revoked, so a visitor cannot read or change the shortlist. |

## Second-pass review

- Reviewed SQL before apply: yes
- Reviewer: Alexis Terry
- Date: 2026-12-06
- Problems sent back to the agent: none. The file creates only public.saved_properties, every policy compares user_id to auth.uid(), insert and update include WITH CHECK, and there is no USING (true).

## Apply status

- Existing Supabase project label only (no URL with a key, no password): twvlvorheamrmrfktcgi
- Applied / Not applied yet: Not applied yet
- New Supabase project created: no

## Risks

- A hidden Save button is not isolation. These policies are.
- The service role bypasses RLS. That key is not in this repo.
