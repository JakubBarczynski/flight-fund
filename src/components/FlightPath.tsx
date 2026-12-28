import type { Progress } from '../lib/progress'

// The climb is a cubic Bezier curve in a 100 x 100 box, stretched to fit the hero.
const CURVE = [[6, 92], [38, 92], [52, 26], [94, 22]] as const

/** The point on the curve at t, where 0 is the runway and 1 is cruise. */
function pointAt(t: number) {
  const u = 1 - t
  const weights = [u ** 3, 3 * u * u * t, 3 * u * t * t, t ** 3]
  return {
    x: CURVE.reduce((sum, [x], i) => sum + x * weights[i]!, 0),
    y: CURVE.reduce((sum, [, y], i) => sum + y * weights[i]!, 0),
  }
}

/** An SVG path along the curve from the runway up to t. */
function pathTo(t: number) {
  const steps = 40
  return Array.from({ length: steps + 1 }, (_, i) => {
    const { x, y } = pointAt((t * i) / steps)
    return `${i === 0 ? 'M' : 'L'}${x.toFixed(2)} ${y.toFixed(2)}`
  }).join(' ')
}

export function FlightPath({ progress }: { progress: Progress }) {
  const { stages, position, current } = progress
  const plane = pointAt(position)
  // Nose up in the middle of the climb, level at both ends.
  const pitch = -22 * Math.sin(Math.PI * position)

  return (
    <div className="relative h-72 sm:h-96" aria-hidden="true">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full">
        <path d="M0 80 Q14 66 30 77 T62 73 T100 70 V100 H0z" className="fill-hill-far" />
        <path d="M0 87 Q22 80 46 86 T100 80 V100 H0z" className="fill-hill" />
        <path d="M0 91 H100 V100 H0z" className="fill-tarmac" />
        <path d="M2 95.5 H100" className="stroke-cloud" strokeWidth="3" strokeDasharray="26 20" vectorEffect="non-scaling-stroke" />
        <path d={pathTo(1)} fill="none" className="stroke-ink" strokeWidth="2" strokeDasharray="3 8" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        <path d={pathTo(position)} fill="none" className="stroke-accent" strokeWidth="5" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      </svg>

      {stages.map((stage, i) => {
        const { x, y } = pointAt((i + 1) / stages.length)
        const isCurrent = stage.id === current?.id
        return (
          <div key={stage.id} className="absolute" style={{ left: `${x}%`, top: `${y}%` }}>
            <span
              className={`absolute size-4 -translate-1/2 rounded-full border-3 ${
                stage.done ? 'border-accent bg-accent' : 'border-ink bg-page'
              }`}
            />
            {/* Phones only have room for the next stop. */}
            <span
              className={`absolute top-3.5 left-0 -translate-x-1/2 rounded-md px-1.5 py-0.5 text-sm whitespace-nowrap ${
                isCurrent ? 'bg-ink font-bold text-page' : 'hidden bg-page text-ink sm:block'
              }`}
            >
              {stage.short}
            </span>
          </div>
        )
      })}

      <div
        className="absolute transition-[left,top] duration-700 ease-out motion-reduce:transition-none"
        style={{ left: `${plane.x}%`, top: `${plane.y}%` }}
      >
        <svg
          viewBox="0 0 120 48"
          className="absolute w-20 -translate-x-1/2 -translate-y-[85%] transition-[rotate] duration-700 motion-reduce:transition-none sm:w-28"
          style={{ rotate: `${pitch}deg` }}
        >
          <path d="M10 21 L3 2 H15 L34 19z" fill="#c93410" />
          <path d="M5 23 Q8 17 24 17 H90 Q110 18 117 27 Q112 33 96 33 H32 Q12 32 5 23z" fill="#ffffff" />
          <path d="M8 27 Q18 32 32 33 H96 Q112 33 117 27z" fill="#c5d8e3" />
          <path d="M98 20 Q106 21 110 24 H99z" fill="#0c2536" />
          <path d="M34 23 H90" stroke="#0c2536" strokeWidth="3" strokeDasharray="3 4" />
          <path d="M50 28 H76 L46 45 H36z" fill="#8ba7b8" />
          <path d="M12 23 H28 L14 30 H6z" fill="#8ba7b8" />
        </svg>
      </div>
    </div>
  )
}
