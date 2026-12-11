import { TourDetailPage } from '#/components/TourDetailPage'
import { getTourBySlug, tours } from '#/data/packages/tours'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/tours/$slug')({
  loader: ({ params }) => getTourBySlug(params.slug),
  head: ({ params }) => ({
    meta: [
      {
        title: `${tours.find((tour) => tour.slug === params.slug)?.title ?? 'Tour itinerary'} | Zaanyan Travels`,
      },
    ],
  }),
  component: RouteComponent,
})

function RouteComponent() {
  const tour = Route.useLoaderData()
  return <TourDetailPage tour={tour} />
}
