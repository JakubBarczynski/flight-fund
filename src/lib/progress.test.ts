import { describe, expect, it } from 'vitest'
import type { Stage } from '../data/routes'
import { formatMoney, parseMoney } from './money'
import { getProgress, getSaved } from './progress'

const stage = (id: string, cost: number): Stage => ({ id, cost, name: id, short: id, detail: '' })
const stages = [stage('a', 100), stage('b', 300)]

describe('getSaved', () => {
  it('adds money in and subtracts money out', () => {
    const entry = (amount: number) => ({ id: String(amount), amount, note: '', createdAt: '' })
    expect(getSaved([entry(500), entry(-200)])).toBe(300)
  })
})

describe('getProgress', () => {
  it('starts on the runway', () => {
    const p = getProgress(0, stages)
    expect(p.position).toBe(0)
    expect(p.current?.id).toBe('a')
  })

  it('fills stages in order', () => {
    const p = getProgress(250, stages)
    expect(p.stages.map((s) => s.filled)).toEqual([100, 150])
    expect(p.current?.id).toBe('b')
    expect(p.fraction).toBe(0.625)
    expect(p.position).toBe(0.75)
  })

  it('stops at 100% when there is more than enough', () => {
    const p = getProgress(9999, stages)
    expect(p.fraction).toBe(1)
    expect(p.position).toBe(1)
    expect(p.current).toBeNull()
  })

  it('treats a free stage as done', () => {
    const p = getProgress(0, [stage('free', 0), stage('b', 100)])
    expect(p.current?.id).toBe('b')
  })
})

describe('money', () => {
  it('reads typed amounts as pence', () => {
    expect(parseMoney('£1,250.50')).toBe(125050)
    expect(parseMoney('0.29')).toBe(29)
  })

  it('rejects anything that is not an amount', () => {
    for (const text of ['', '.', 'abc', '-5', '1.234', '1e9']) expect(parseMoney(text)).toBeNull()
  })

  it('hides pence on whole pounds', () => {
    expect(formatMoney(100000)).toBe('£1,000')
    expect(formatMoney(1050)).toBe('£10.50')
  })
})
