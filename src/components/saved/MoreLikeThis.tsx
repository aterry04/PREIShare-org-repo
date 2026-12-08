import { useEffect, useState } from 'react'
import { createServerFn } from '@tanstack/react-start'
import type { SavedProperty } from '../../types/saved-property'

type SimilarListing = {
  id: string
  title: string
}

type MoreLikeThisProps = {
  saved: SavedProperty
}

const MAX_SIMILAR = 3

/**
 * Runs on the server. Forwards the saved listing's own text to the existing
 * search helper, which already calls match_properties. Does not read shortlists.
 */
const findSimilarListings = createServerFn({ method: 'POST' })
  .validator((input: unknown) => {
    if (typeof input !== 'object' || input === null) {
      throw new Error('A property description is required.')
    }
    const body = input as {
      propertyId?: unknown
      text?: unknown
      userId?: unknown
      user_id?: unknown
    }
    if (body.userId !== undefined || body.user_id !== undefined) {
      throw new Error('Do not send a user id from the browser.')
    }
    const propertyId = typeof body.propertyId === 'string' ? body.propertyId.trim() : ''
    const text = typeof body.text === 'string' ? body.text.trim() : ''
    if (!propertyId || !text) {
      throw new Error('A property description is required.')
    }
    return { propertyId, text }
  })
  .handler(async ({ data }): Promise<SimilarListing[]> => {
    const { searchPropertiesByText } = await import('../../lib/property-search')
    const matches = await searchPropertiesByText(data.text, MAX_SIMILAR + 1)
    return matches
      .filter((row) => row.id !== data.propertyId)
      .slice(0, MAX_SIMILAR)
      .map((row) => ({ id: row.id, title: row.title }))
  })

function listingText(saved: SavedProperty): string {
  return [saved.listing.title, saved.listing.description ?? '']
    .map((part) => part.trim())
    .filter((part) => part.length > 0)
    .join('\n\n')
}

export function MoreLikeThis({ saved }: MoreLikeThisProps) {
  const propertyId = saved.property_id
  const text = listingText(saved)
  const [items, setItems] = useState<SimilarListing[]>([])
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')

  useEffect(() => {
    let ignore = false

    async function loadSimilar() {
      if (!propertyId || !text) {
        if (!ignore) {
          setItems([])
          setStatus('ready')
        }
        return
      }
      try {
        const matches = await findSimilarListings({ data: { propertyId, text } })
        if (!ignore) {
          setItems(matches)
          setStatus('ready')
        }
      } catch {
        if (!ignore) setStatus('error')
      }
    }

    loadSimilar()
    return () => {
      ignore = true
    }
  }, [propertyId, text])

  if (status === 'loading') {
    return <p>Looking for similar listings…</p>
  }

  if (status === 'error') {
    return <p>Similar listings could not be loaded. Try again later.</p>
  }

  if (items.length === 0) {
    return <p>No similar listings yet.</p>
  }

  return (
    <section>
      <h2>More like this</h2>
      <ul>
        {items.map((item) => (
          <li key={item.id}>{item.title}</li>
        ))}
      </ul>
    </section>
  )
}
