/**
 * Server actions for one investor's private shortlist.
 *
 * The browser may send a property id. It must never choose the user id.
 * The signed-in id comes from the existing session helper, and the
 * existing server client keeps Row Level Security in force.
 *
 * Column names match supabase/migrations/20260415000000_saved_properties.sql.
 * Field names match SavedProperty in src/types/saved-property.ts.
 */
import { createServerFn } from '@tanstack/react-start'
import { getUser, readSponsorAccessToken } from '../lib/auth/session'
import { createUserServerSupabaseClient } from '../lib/supabase/server'
import type { SavedProperty } from '../types'

export function savedRowBelongsToUser(
  rowUserId: string | null | undefined,
  sessionUserId: string | null | undefined,
): boolean {
  if (typeof rowUserId !== 'string' || rowUserId.length === 0) return false
  if (typeof sessionUserId !== 'string' || sessionUserId.length === 0) return false
  return rowUserId === sessionUserId
}

type SavedDbRow = {
  id: string
  user_id: string
  property_id: string
  created_at: string
  property_listings?: unknown
}

type DbError = { code?: string; message: string } | null

type FilterBuilder = {
  eq: (column: string, value: string) => FilterBuilder
  order: (
    column: string,
    options: { ascending: boolean },
  ) => Promise<{ data: SavedDbRow[] | null; error: DbError }>
  maybeSingle: () => Promise<{ data: SavedDbRow | null; error: DbError }>
  single: () => Promise<{ data: SavedDbRow | null; error: DbError }>
}

type ShortlistTable = {
  select: (columns: string) => FilterBuilder
  insert: (row: { user_id: string; property_id: string }) => {
    select: (columns: string) => {
      single: () => Promise<{ data: SavedDbRow | null; error: DbError }>
    }
  }
  delete: () => {
    eq: (column: string, value: string) => {
      eq: (column: string, value: string) => Promise<{ error: DbError }>
    }
  }
}

const savedColumns =
  'id, user_id, property_id, created_at, property_listings(title, summary, city, region)'

const signInError = 'Sign in required.'

export type ListSavedResult =
  | { ok: true; items: SavedProperty[] }
  | { ok: false; error: string }

export type SavePropertyResult =
  | { ok: true; saved: SavedProperty }
  | { ok: false; error: string }

export type RemoveSavedResult =
  | { ok: true; removed: boolean }
  | { ok: false; error: string }

function shortlistTable(
  supabase: ReturnType<typeof createUserServerSupabaseClient>,
): ShortlistTable {
  return (
    supabase as unknown as {
      from: (table: 'saved_properties') => ShortlistTable
    }
  ).from('saved_properties')
}

async function sessionClient(): Promise<
  | {
      ok: true
      userId: string
      table: ShortlistTable
    }
  | { ok: false; error: string }
> {
  const user = await getUser()
  const accessToken = readSponsorAccessToken()
  if (!user?.id || !accessToken) return { ok: false, error: signInError }
  return {
    ok: true,
    userId: user.id,
    table: shortlistTable(createUserServerSupabaseClient(accessToken)),
  }
}

function propertyIdFromBrowser(
  input: unknown,
): { ok: true; propertyId: string } | { ok: false; error: string } {
  if (typeof input !== 'object' || input === null) {
    return { ok: false, error: 'A property id is required.' }
  }
  const body = input as {
    propertyId?: unknown
    userId?: unknown
    user_id?: unknown
  }
  if (body.userId !== undefined || body.user_id !== undefined) {
    return { ok: false, error: 'Do not send a user id from the browser.' }
  }
  const propertyId = typeof body.propertyId === 'string' ? body.propertyId.trim() : ''
  if (!propertyId) return { ok: false, error: 'A property id is required.' }
  return { ok: true, propertyId }
}

function listingFromEmbed(value: unknown): SavedProperty['listing'] {
  const row = Array.isArray(value) ? value[0] : value
  if (typeof row !== 'object' || row === null) {
    return { title: 'Saved property', description: null, location: null }
  }
  const record = row as {
    title?: unknown
    summary?: unknown
    city?: unknown
    region?: unknown
  }
  const title =
    typeof record.title === 'string' && record.title.trim().length > 0
      ? record.title
      : 'Saved property'
  const description =
    typeof record.summary === 'string' && record.summary.trim().length > 0
      ? record.summary
      : null
  const city = typeof record.city === 'string' ? record.city.trim() : ''
  const region = typeof record.region === 'string' ? record.region.trim() : ''
  const location = [city, region].filter((part) => part.length > 0).join(', ')
  return {
    title,
    description,
    location: location.length > 0 ? location : null,
  }
}

function toSavedProperty(row: SavedDbRow): SavedProperty {
  return {
    id: row.id,
    user_id: row.user_id,
    property_id: row.property_id,
    created_at: row.created_at,
    listing: listingFromEmbed(row.property_listings),
  }
}

async function findOwnRow(table: ShortlistTable, userId: string, propertyId: string) {
  return table
    .select(savedColumns)
    .eq('user_id', userId)
    .eq('property_id', propertyId)
    .maybeSingle()
}

/** Saved rows for the signed-in investor. No user id is accepted from the browser. */
export const listSavedProperties = createServerFn({ method: 'GET' }).handler(
  async (): Promise<ListSavedResult> => {
    const session = await sessionClient()
    if (!session.ok) return session

    const { data, error } = await session.table
      .select(savedColumns)
      .eq('user_id', session.userId)
      .order('created_at', { ascending: false })

    if (error) return { ok: false, error: 'Could not load your saved properties.' }

    const items = (data ?? [])
      .filter((row) => savedRowBelongsToUser(row.user_id, session.userId))
      .map((row) => toSavedProperty(row))

    return { ok: true, items }
  },
)

/** Save a property for the session user. A second save of the same property returns the existing row. */
export const saveProperty = createServerFn({ method: 'POST' })
  .validator((input: unknown) => input)
  .handler(async ({ data }): Promise<SavePropertyResult> => {
    const property = propertyIdFromBrowser(data)
    if (!property.ok) return property

    const session = await sessionClient()
    if (!session.ok) return session

    const existing = await findOwnRow(session.table, session.userId, property.propertyId)
    if (existing.error) return { ok: false, error: 'Could not check your shortlist.' }
    if (existing.data && savedRowBelongsToUser(existing.data.user_id, session.userId)) {
      return { ok: true, saved: toSavedProperty(existing.data) }
    }

    const inserted = await session.table
      .insert({ user_id: session.userId, property_id: property.propertyId })
      .select(savedColumns)
      .single()

    if (inserted.error) {
      const again = await findOwnRow(session.table, session.userId, property.propertyId)
      if (again.data && savedRowBelongsToUser(again.data.user_id, session.userId)) {
        return { ok: true, saved: toSavedProperty(again.data) }
      }
      return { ok: false, error: 'Could not save this property.' }
    }

    if (!inserted.data || !savedRowBelongsToUser(inserted.data.user_id, session.userId)) {
      return { ok: false, error: 'Could not save this property.' }
    }
    return { ok: true, saved: toSavedProperty(inserted.data) }
  })

/** Remove one saved property only when it belongs to the session user. */
export const removeSavedProperty = createServerFn({ method: 'POST' })
  .validator((input: unknown) => input)
  .handler(async ({ data }): Promise<RemoveSavedResult> => {
    const property = propertyIdFromBrowser(data)
    if (!property.ok) return property

    const session = await sessionClient()
    if (!session.ok) return session

    const existing = await findOwnRow(session.table, session.userId, property.propertyId)
    if (existing.error) return { ok: false, error: 'Could not check your shortlist.' }
    if (!existing.data) return { ok: true, removed: false }
    if (!savedRowBelongsToUser(existing.data.user_id, session.userId)) {
      return { ok: false, error: 'You can only remove your own saved property.' }
    }

    const deleted = await session.table
      .delete()
      .eq('id', existing.data.id)
      .eq('user_id', session.userId)

    if (deleted.error) return { ok: false, error: 'Could not remove this property.' }
    return { ok: true, removed: true }
  })
