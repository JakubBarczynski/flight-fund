import { useEffect, useState } from 'react'
import { ROUTES, type RouteId } from '../data/routes'
import { getProgress, getSaved, type Entry } from '../lib/progress'
import { loadState, saveState } from '../lib/storage'

/** All of the app's state, and the only functions allowed to change it. */
export function useTracker() {
  const [state, setState] = useState(loadState)
  const [saveFailed, setSaveFailed] = useState(false)

  useEffect(() => {
    setSaveFailed(!saveState(state))
  }, [state])

  const route = ROUTES[state.route]
  const stages = route.stages.map((stage) => ({
    ...stage,
    cost: state.costs[stage.id] ?? stage.cost,
  }))

  return {
    route,
    entries: state.entries,
    // Worked out on every render rather than stored, so it can never be out of date.
    progress: getProgress(getSaved(state.entries), stages),
    hasCustomCosts: route.stages.some((stage) => stage.id in state.costs),
    saveFailed,

    setRoute: (id: RouteId) => setState((s) => ({ ...s, route: id })),

    addEntry: (amount: number, note: string) => {
      const entry: Entry = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
        amount,
        note,
        createdAt: new Date().toISOString(),
      }
      setState((s) => ({ ...s, entries: [entry, ...s.entries] }))
    },

    deleteEntry: (id: string) =>
      setState((s) => ({ ...s, entries: s.entries.filter((e) => e.id !== id) })),

    restoreEntry: (entry: Entry) =>
      setState((s) => ({
        ...s,
        entries: [...s.entries, entry].sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
      })),

    setCost: (stageId: string, cost: number) =>
      setState((s) => ({ ...s, costs: { ...s.costs, [stageId]: cost } })),

    resetCosts: () =>
      setState((s) => ({
        ...s,
        costs: Object.fromEntries(
          Object.entries(s.costs).filter(([id]) => !route.stages.some((stage) => stage.id === id)),
        ),
      })),
  }
}
