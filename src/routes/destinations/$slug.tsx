import { DestinationCatalogPage } from '#/components/DestinationCatalogPage'
import { destinationFromSlug } from '#/data/packages/tours'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/destinations/$slug')({
  head: ({ params }) => ({
    meta: [
      {
        title: `${destinationFromSlug(params.slug)?.name ?? 'Destination'} | Zaanyan Travels`,
      },
    ],
  }),
  component: RouteComponent,
})

function RouteComponent() {
  const { slug } = Route.useParams()
  return <DestinationCatalogPage key={slug} destinationSlug={slug} />
}
