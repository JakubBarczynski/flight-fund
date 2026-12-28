import { ROUTES, type RouteId } from '../data/routes'

interface Props {
  value: RouteId
  onChange: (id: RouteId) => void
}

export function RouteToggle({ value, onChange }: Props) {
  return (
    <div role="group" aria-label="Training route" className="inline-flex rounded-full bg-page p-1">
      {Object.values(ROUTES).map((route) => (
        <button
          key={route.id}
          type="button"
          aria-pressed={route.id === value}
          onClick={() => onChange(route.id)}
          className="min-h-11 rounded-full px-5 font-bold text-ink aria-pressed:bg-ink aria-pressed:text-page"
        >
          {route.name}
        </button>
      ))}
    </div>
  )
}
