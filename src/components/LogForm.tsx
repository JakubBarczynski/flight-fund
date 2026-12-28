import { useState, type FormEvent } from 'react'
import { formatMoney, parseMoney } from '../lib/money'

interface Props {
  saved: number
  onAdd: (amount: number, note: string) => void
}

const QUICK_AMOUNTS = [5_000, 10_000, 25_000]
const FIELD = 'min-h-12 w-full rounded-lg border border-line bg-field px-3 text-ink'

export function LogForm({ saved, onAdd }: Props) {
  const [direction, setDirection] = useState<'in' | 'out'>('in')
  const [amount, setAmount] = useState('')
  const [note, setNote] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    const pence = parseMoney(amount)

    if (!pence) return setError('Enter an amount, such as 150 or 49.99.')
    if (direction === 'out' && pence > saved) {
      return setError(`You only have ${formatMoney(saved)} to take out.`)
    }

    onAdd(direction === 'in' ? pence : -pence, note.trim())
    setAmount('')
    setNote('')
    setError('')
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="grid gap-4">
      <div role="group" aria-label="Money in or out" className="grid grid-cols-2 gap-2">
        {(['in', 'out'] as const).map((d) => (
          <button
            key={d}
            type="button"
            aria-pressed={direction === d}
            onClick={() => { setDirection(d); setError('') }}
            className="min-h-11 rounded-lg border border-line text-soft aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:font-bold aria-pressed:text-page"
          >
            {d === 'in' ? 'Add money' : 'Take money out'}
          </button>
        ))}
      </div>

      <div>
        <label htmlFor="amount" className="mb-1 block text-sm text-soft">Amount (£)</label>
        <input
          id="amount"
          inputMode="decimal"
          autoComplete="off"
          placeholder="0.00"
          value={amount}
          onChange={(e) => { setAmount(e.target.value); setError('') }}
          aria-invalid={error !== ''}
          aria-describedby="amount-error"
          className={`${FIELD} text-2xl font-bold`}
        />
        <p id="amount-error" role="alert" className="text-sm text-accent">{error}</p>
        <div className="mt-2 flex gap-2">
          {QUICK_AMOUNTS.map((pence) => (
            <button
              key={pence}
              type="button"
              onClick={() => { setAmount(String(pence / 100)); setError('') }}
              className="min-h-11 flex-1 rounded-lg border border-line text-ink hover:bg-field"
            >
              {formatMoney(pence)}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label htmlFor="note" className="mb-1 block text-sm text-soft">Note (optional)</label>
        <input
          id="note"
          autoComplete="off"
          maxLength={60}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          className={FIELD}
        />
      </div>

      {direction === 'out' && (
        <p className="text-sm text-soft">
          Paid for training? Leave it in, because it still counts towards the goal. Only take out
          money you used for something else.
        </p>
      )}

      <button type="submit" className="min-h-12 rounded-lg bg-accent font-bold text-on-accent">
        {direction === 'in' ? 'Add to fund' : 'Take out of fund'}
      </button>
    </form>
  )
}
