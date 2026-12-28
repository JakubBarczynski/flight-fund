import type { RouteId } from '../data/routes'
import type { Entry } from './progress'

export interface TrackerState {
  route: RouteId
  entries: Entry[]
  /** Costs the user has changed, by stage id, in pence. */
  costs: Record<string, number>
}

const KEY = 'flight-fund'
const EMPTY: TrackerState = { route: 'modular', entries: [], costs: {} }

const isAmount = (value: unknown) => Number.isSafeInteger(value)

// localStorage can hold anything, so check the data before trusting it.
function isEntry(value: unknown): value is Entry {
  const e = value as Entry | null
  return (
    typeof e === 'object' && e !== null &&
    typeof e.id === 'string' && isAmount(e.amount) &&
    typeof e.note === 'string' && !Number.isNaN(Date.parse(e.createdAt))
  )
}

export function loadState(): TrackerState {
  try {
    const data = JSON.parse(localStorage.getItem(KEY) ?? 'null')
    if (!data) return EMPTY
    return {
      route: data.route === 'integrated' ? 'integrated' : 'modular',
      entries: Array.isArray(data.entries) ? data.entries.filter(isEntry) : [],
      costs: Object.fromEntries(
        Object.entries(data.costs ?? {}).filter(([, cost]) => isAmount(cost) && (cost as number) >= 0),
      ) as Record<string, number>,
    }
  } catch {
    return EMPTY
  }
}

/** Returns false if the browser refused to save (private mode, storage full). */
export function saveState(state: TrackerState): boolean {
  try {
    localStorage.setItem(KEY, JSON.stringify(state))
    return true
  } catch {
    return false
  }
}
