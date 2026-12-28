import { FlightPath } from './components/FlightPath'
import { History } from './components/History'
import { LogForm } from './components/LogForm'
import { RouteToggle } from './components/RouteToggle'
import { StageList } from './components/StageList'
import { useTracker } from './hooks/useTracker'
import { formatMoney } from './lib/money'

const WIDTH = 'mx-auto max-w-6xl px-4 sm:px-8'

/** Rounds down, so it never says 100% early. */
function formatPercent(fraction: number) {
  const percent = fraction * 100
  return percent > 0 && percent < 10
    ? `${(Math.floor(percent * 10) / 10).toFixed(1)}%`
    : `${Math.floor(percent)}%`
}

export default function App() {
  const tracker = useTracker()
  const { route, progress } = tracker
  const { saved, target, current, fraction } = progress

  return (
    <>
      <header className="overflow-hidden bg-linear-to-b from-sky-top to-sky-low">
        <div className={`${WIDTH} pt-6`}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h1 className="text-xl font-bold">Flight fund</h1>
            <RouteToggle value={route.id} onChange={tracker.setRoute} />
          </div>
          <div aria-live="polite" className="mt-6">
            <p className="text-6xl leading-none font-bold sm:text-7xl">{formatPercent(fraction)}</p>
            <p className="mt-3 text-lg">
              <strong>{formatMoney(saved)}</strong> of {formatMoney(target)}
            </p>
            <p>
              {current
                ? `${formatMoney(current.cost - current.filled)} more covers: ${current.name}`
                : 'Every stage is covered. Go and fly.'}
            </p>
          </div>
        </div>
        <FlightPath progress={progress} />
      </header>

      {tracker.saveFailed && (
        <p role="alert" className="bg-accent px-4 py-3 text-center text-on-accent">
          Your browser is blocking storage, so changes will be lost when you close this page.
        </p>
      )}

      <main className={`${WIDTH} grid gap-12 py-10 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]`}>
        <div className="grid content-start gap-10">
          <section>
            <h2 className="mb-4 text-2xl font-bold">Log money</h2>
            <LogForm saved={saved} onAdd={tracker.addEntry} />
          </section>
          <section>
            <h2 className="mb-3 text-2xl font-bold">History</h2>
            <History
              entries={tracker.entries}
              onDelete={tracker.deleteEntry}
              onRestore={tracker.restoreEntry}
            />
          </section>
        </div>

        <section>
          <h2 className="text-2xl font-bold">{route.name} route</h2>
          <p className="mt-1 mb-4 text-soft">
            {route.summary} Costs are rough UK estimates. Tap one to change it.
          </p>
          <StageList
            key={route.id}
            stages={progress.stages}
            currentId={current?.id}
            onCostChange={tracker.setCost}
          />
          {tracker.hasCustomCosts && (
            <button
              type="button"
              onClick={tracker.resetCosts}
              className="min-h-11 rounded-lg border border-line px-4 hover:bg-field"
            >
              Reset to estimated costs
            </button>
          )}
        </section>
      </main>
    </>
  )
}
