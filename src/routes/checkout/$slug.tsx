import { BookingCheckout } from '#/components/BookingCheckout'
import { tours } from '#/data/packages/tours'
import { createFileRoute } from '@tanstack/react-router'

type TourLength = 2 | 3 | 4 | 5

function parseDuration(value: unknown): TourLength {
  const found = ([2, 3, 4, 5] as const).find(
    (days) => String(days) === String(value),
  )
  return found ?? 5
}

export const Route = createFileRoute('/checkout/$slug')({
  validateSearch: (search: Record<string, unknown>) => ({
    days: parseDuration(search.days),
  }),
  head: ({ params }) => ({
    meta: [
      {
        title: `Booking request · ${tours.find((tour) => tour.slug === params.slug)?.title ?? 'Tour'} | Zaanyan Travels`,
      },
    ],
  }),
  component: RouteComponent,
})

function RouteComponent() {
  const { slug } = Route.useParams()
  const { days } = Route.useSearch()
  return <BookingCheckout slug={slug} initialDays={days} />
}
