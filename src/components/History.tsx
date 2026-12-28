import { useState } from 'react'
import { formatMoney } from '../lib/money'
import type { Entry } from '../lib/progress'

interface Props {
  entries: Entry[]
  onDelete: (id: string) => void
  onRestore: (entry: Entry) => void
}

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })

export function History({ entries, onDelete, onRestore }: Props) {
  const [deleted, setDeleted] = useState<Entry | null>(null)

  return (
    <div>
      {deleted && (
        <div role="status" className="mb-2 flex items-center justify-between rounded-lg bg-field pl-3">
          <span className="text-sm">Entry deleted.</span>
          <button
            type="button"
            onClick={() => { onRestore(deleted); setDeleted(null) }}
            className="min-h-11 px-3 font-bold text-accent"
          >
            Undo
          </button>
        </div>
      )}

      {entries.length === 0 ? (
        <p className="border-t border-line py-4 text-soft">
          Nothing logged yet. Add your first amount and the plane starts moving.
        </p>
      ) : (
        <ul className="max-h-96 overflow-y-auto">
          {entries.map((entry) => (
            <li key={entry.id} className="flex items-center gap-3 border-t border-line py-2">
              <div className="min-w-0 flex-1">
                <p className="truncate">{entry.note || (entry.amount > 0 ? 'Added' : 'Taken out')}</p>
                <p className="text-sm text-soft">{formatDate(entry.createdAt)}</p>
              </div>
              <span className="font-bold">
                {entry.amount > 0 ? '+' : '−'}{formatMoney(Math.abs(entry.amount))}
              </span>
              <button
                type="button"
                aria-label={`Delete ${entry.note || 'entry'}, ${formatMoney(Math.abs(entry.amount))}`}
                onClick={() => { onDelete(entry.id); setDeleted(entry) }}
                className="size-11 rounded-lg text-xl text-soft hover:bg-field"
              >
                ×
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
