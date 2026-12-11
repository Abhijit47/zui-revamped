import { DestinationCatalogPage } from '#/components/DestinationCatalogPage'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/destinations/')({
  validateSearch: (search: Record<string, unknown>) => ({
    dest: typeof search.dest === 'string' ? search.dest : 'all',
  }),
  head: () => ({ meta: [{ title: 'Destinations | Zaanyan Travels' }] }),
  component: RouteComponent,
})

function RouteComponent() {
  const { dest } = Route.useSearch()
  return (
    <DestinationCatalogPage
      key={dest}
      destinationSlug={dest === 'all' ? undefined : dest}
    />
  )
}
