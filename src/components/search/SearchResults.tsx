import { SavePropertyButton } from '../listings/SavePropertyButton'

export type SearchHit = {
  id: string
  title: string
  description: string
  similarity: number
}

export function SearchResults({ results }: { results: SearchHit[] }) {
  return (
    <ul className="mt-6 flex list-none flex-col gap-4 p-0">
      {results.map((hit) => (
        <li key={hit.id} className="border-t border-[var(--line)] pt-4">
          <strong className="text-[var(--sea-ink)]">{hit.title}</strong>
          <p className="my-1 text-sm text-[var(--sea-ink-soft)]">
            {hit.description.slice(0, 160)}
            {hit.description.length > 160 ? '…' : ''}
          </p>
          <p className="m-0 text-sm text-[var(--sea-ink)]">
            Similarity: {typeof hit.similarity === 'number' ? hit.similarity.toFixed(3) : '—'}
          </p>
          <SavePropertyButton propertyId={hit.id} initiallySaved={false} />
        </li>
      ))}
    </ul>
  )
}
