import { useState } from 'react'
import { formatMoney, parseMoney } from '../lib/money'
import type { StageProgress } from '../lib/progress'

interface CostInputProps {
  stage: StageProgress
  onSave: (cost: number) => void
}

function CostInput({ stage, onSave }: CostInputProps) {
  // null means nothing has been typed yet, so the saved cost is shown.
  const [draft, setDraft] = useState<string | null>(null)

  function commit() {
    const cost = draft === null ? null : parseMoney(draft)
    if (cost !== null && cost !== stage.cost) onSave(cost)
    setDraft(null)
  }

  return (
    <input
      id={`cost-${stage.id}`}
      aria-label={`Cost of ${stage.name}`}
      inputMode="decimal"
      autoComplete="off"
      value={draft ?? formatMoney(stage.cost)}
      // Select the old cost so that typing replaces it.
      onFocus={(e) => e.currentTarget.select()}
      onChange={(e) => setDraft(e.target.value)}
      onBlur={commit}
      onKeyDown={(e) => { if (e.key === 'Enter') e.currentTarget.blur() }}
      className="min-h-11 w-28 shrink-0 rounded-lg border border-line bg-field px-2 text-right font-bold text-ink"
    />
  )
}

interface Props {
  stages: StageProgress[]
  currentId: string | undefined
  onCostChange: (stageId: string, cost: number) => void
}

export function StageList({ stages, currentId, onCostChange }: Props) {
  return (
    <ol>
      {stages.map((stage) => {
        const percent = stage.cost === 0 ? 100 : (stage.filled / stage.cost) * 100
        return (
          <li key={stage.id} className="border-t border-line py-4">
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <h3 className="font-bold">{stage.name}</h3>
                <p className="text-sm text-soft">{stage.detail}</p>
              </div>
              <CostInput stage={stage} onSave={(cost) => onCostChange(stage.id, cost)} />
            </div>
            <div className="mt-3 flex items-center gap-3">
              <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-line">
                <div
                  className="h-full rounded-full bg-accent transition-[width] duration-700 motion-reduce:transition-none"
                  style={{ width: `${percent}%` }}
                />
              </div>
              <span className="w-32 text-right text-sm text-soft">
                {stage.done
                  ? 'Covered'
                  : stage.id === currentId
                    ? `${formatMoney(stage.cost - stage.filled)} to go`
                    : 'Not started'}
              </span>
            </div>
          </li>
        )
      })}
    </ol>
  )
}
