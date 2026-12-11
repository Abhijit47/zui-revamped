import { TourDetailPage } from '#/components/TourDetailPage'
import { getTourBySlug } from '#/data/packages/tours'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/tours/tashkent-amirsoy-chimgan-charvak')(
  {
    head: () => ({
      meta: [{ title: 'Amirsoy, Chimgan & Charvak Tour | Zaanyan Travels' }],
    }),
    component: RouteComponent,
  },
)

function RouteComponent() {
  return (
    <TourDetailPage tour={getTourBySlug('tashkent-amirsoy-chimgan-charvak')} />
  )
}
