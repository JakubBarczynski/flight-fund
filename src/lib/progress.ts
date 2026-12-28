import type { Stage } from '../data/routes'

export interface Entry {
  id: string
  /** Pence. Positive is money in, negative is money out. */
  amount: number
  note: string
  /** ISO timestamp. */
  createdAt: string
}

export interface StageProgress extends Stage {
  /** How much of the savings covers this stage, in pence. */
  filled: number
  done: boolean
}

export interface Progress {
  saved: number
  target: number
  /** 0 to 1, by money. */
  fraction: number
  stages: StageProgress[]
  /** The first stage not fully covered, or null when everything is. */
  current: StageProgress | null
  /** 0 to 1 along the flight path, where every stage is an equal distance. */
  position: number
}

export function getSaved(entries: Entry[]): number {
  return entries.reduce((sum, entry) => sum + entry.amount, 0)
}

/** Pours the savings into the stages in order, like filling a row of glasses. */
export function getProgress(saved: number, stages: Stage[]): Progress {
  let remaining = Math.max(0, saved)

  const filledStages = stages.map((stage) => {
    const filled = Math.min(remaining, stage.cost)
    remaining -= filled
    return { ...stage, filled, done: filled === stage.cost }
  })

  const target = stages.reduce((sum, stage) => sum + stage.cost, 0)
  const index = filledStages.findIndex((stage) => !stage.done)
  const current = filledStages[index] ?? null

  return {
    saved,
    target,
    fraction: target === 0 ? 1 : Math.min(1, Math.max(0, saved) / target),
    stages: filledStages,
    current,
    position: current ? (index + current.filled / current.cost) / stages.length : 1,
  }
}
