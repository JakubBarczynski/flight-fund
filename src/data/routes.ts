export type RouteId = 'modular' | 'integrated'

export interface Stage {
  id: string
  name: string
  /** Short label for the flight path. */
  short: string
  detail: string
  /** Default cost in pence. The user can override it. */
  cost: number
}

export interface Route {
  id: RouteId
  name: string
  summary: string
  stages: Stage[]
}

const pounds = (n: number) => n * 100

// Both routes need this. Sharing the object means editing its cost updates both.
const medical: Stage = {
  id: 'medical',
  name: 'Class 1 medical',
  short: 'Medical',
  detail: 'Do this first. Without it you cannot fly commercially.',
  cost: pounds(1_000),
}

// Rough UK estimates, researched December 2026. Get real quotes from schools.
export const ROUTES: Record<RouteId, Route> = {
  modular: {
    id: 'modular',
    name: 'Modular',
    summary: 'Train one stage at a time and pay as you go.',
    stages: [
      medical,
      { id: 'ppl', name: 'Private Pilot Licence', short: 'PPL', detail: 'Your first licence.', cost: pounds(12_000) },
      { id: 'theory', name: 'ATPL theory', short: 'Theory', detail: 'Ground school and 13 written exams.', cost: pounds(3_000) },
      { id: 'hours', name: 'Hour building', short: 'Hours', detail: 'Flying hours needed before the commercial course.', cost: pounds(12_000) },
      { id: 'meir', name: 'Multi-engine and instrument rating', short: 'ME/IR', detail: 'Two engines, and flying on instruments.', cost: pounds(20_000) },
      { id: 'cpl', name: 'Commercial Pilot Licence', short: 'CPL', detail: 'Lets you be paid to fly.', cost: pounds(10_000) },
      { id: 'mcc', name: 'UPRT and APS MCC', short: 'MCC', detail: 'Upset recovery, then airline crew training in a jet simulator.', cost: pounds(7_500) },
    ],
  },
  integrated: {
    id: 'integrated',
    name: 'Integrated',
    summary: 'One full-time course at one school, from zero to airline-ready.',
    stages: [
      medical,
      // Course fee of about £115,000, split evenly. Schools set their own payment plans.
      { id: 'fee1', name: 'Course fee, payment 1', short: 'Fee 1', detail: 'A quarter of the course fee.', cost: pounds(28_750) },
      { id: 'fee2', name: 'Course fee, payment 2', short: 'Fee 2', detail: 'Halfway through the fee.', cost: pounds(28_750) },
      { id: 'fee3', name: 'Course fee, payment 3', short: 'Fee 3', detail: 'Three quarters covered.', cost: pounds(28_750) },
      { id: 'fee4', name: 'Course fee, payment 4', short: 'Fee 4', detail: 'Course fully paid.', cost: pounds(28_750) },
      { id: 'living', name: 'Living costs', short: 'Living', detail: 'About 18 months at £1,000 a month. Some schools include housing.', cost: pounds(18_000) },
    ],
  },
}
