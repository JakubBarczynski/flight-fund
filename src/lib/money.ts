// Money is stored as whole pence. Decimals like 0.1 + 0.2 are not exact in
// JavaScript, but whole numbers are.

const LOCALE = 'en-GB'
const CURRENCY = 'GBP'

export function formatMoney(pence: number): string {
  return new Intl.NumberFormat(LOCALE, {
    style: 'currency',
    currency: CURRENCY,
    minimumFractionDigits: pence % 100 === 0 ? 0 : 2,
  }).format(pence / 100)
}

/** Turns typed text such as "1,250.50" into pence, or null if it isn't a valid amount. */
export function parseMoney(text: string): number | null {
  const clean = text.replace(/[£,\s]/g, '')
  if (!/^(\d{1,7}(\.\d{0,2})?|\.\d{1,2})$/.test(clean)) return null
  return Math.round(Number(clean) * 100)
}
