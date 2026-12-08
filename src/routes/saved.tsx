import { Link, createFileRoute, redirect } from '@tanstack/react-router'
import { createServerFn } from '@tanstack/react-start'
import { MoreLikeThis } from '../components/saved/MoreLikeThis'
import { listSavedProperties } from '../server/saved-properties'
import type { SavedProperty } from '../types/saved-property'

type SavedPageData = {
  saved: SavedProperty[]
}

const requireSignedIn = createServerFn({ method: 'GET' }).handler(async () => {
  const { getSession } = await import('../lib/auth/session')
  const session = await getSession()
  if (!session?.user) return null
  return { id: session.user.id }
})

export const Route = createFileRoute('/saved')({
  beforeLoad: async () => {
    const session = await requireSignedIn()
    if (!session) {
      throw redirect({ to: '/login' })
    }
  },
  loader: async (): Promise<SavedPageData> => {
    const result = await listSavedProperties()
    if (!result.ok) {
      throw new Error('We could not load your shortlist. Please try again.')
    }
    return { saved: result.items }
  },
  errorComponent: SavedError,
  component: SavedPage,
})

function SavedPage() {
  const { saved } = Route.useLoaderData()

  return (
    <main className="page-wrap px-4 py-12">
      <section className="island-shell mx-auto max-w-2xl rounded-2xl p-6 sm:p-8">
        <h1 className="mb-6 text-2xl font-semibold text-[var(--sea-ink)]">Saved properties</h1>
        {saved.length === 0 ? (
          <section>
            <p className="text-sm text-[var(--sea-ink)]">You have not saved any properties yet.</p>
            <Link to="/search" className="mt-3 inline-block text-sm font-semibold text-[var(--lagoon)]">
              Search properties
            </Link>
          </section>
        ) : (
          <ul className="flex list-none flex-col gap-6 p-0">
            {saved.map((item) => (
              <li key={item.id} className="border-t border-[var(--line)] pt-4">
                <h2 className="m-0 text-lg font-semibold text-[var(--sea-ink)]">{item.listing.title}</h2>
                {item.listing.location ? (
                  <p className="m-0 mt-1 text-sm text-[var(--sea-ink-soft)]">{item.listing.location}</p>
                ) : null}
                <MoreLikeThis saved={item} />
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  )
}

function SavedError() {
  return (
    <main className="page-wrap px-4 py-12">
      <section className="island-shell mx-auto max-w-2xl rounded-2xl p-6 sm:p-8">
        <h1 className="mb-2 text-2xl font-semibold text-[var(--sea-ink)]">Saved properties</h1>
        <p className="text-sm text-[var(--sea-ink)]">We could not load your shortlist. Please try again.</p>
      </section>
    </main>
  )
}
