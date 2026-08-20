import { describe, expect, it } from 'vitest'
import { mockGrant } from '../data/rsuData'
import { estimatedValue, finalVestingEvent, formatCurrency, formatDate, formatQuantity, formatSharePrice, grantTotals, nextVestingEvent, vestingProgress } from './rsu'

describe('RSU calculations', () => {
  it('calculates the baseline quantities and reconciles the award total', () => {
    const totals = grantTotals(mockGrant)
    expect(totals).toEqual({ granted: 100000, vested: 50000, unvested: 50000, sold: 0, available: 50000 })
    expect(totals.vested + totals.unvested).toBe(totals.granted)
  })
  it('updates estimated values when the illustrative share price changes', () => {
    expect(estimatedValue(50000, 42.5)).toBe(2125000)
    expect(estimatedValue(50000, 50)).toBe(2500000)
  })
  it('identifies the correct next and final upcoming vesting events', () => {
    expect(nextVestingEvent(mockGrant.schedule)).toMatchObject({ date: '2027-02-20', quantity: 25000, status: 'Upcoming' })
    expect(finalVestingEvent(mockGrant.schedule)).toMatchObject({ date: '2028-02-20', quantity: 25000, status: 'Upcoming' })
  })
  it('reports half of the award as vested', () => expect(vestingProgress(mockGrant)).toBe(50))
  it('formats quantities, values, prices, and dates consistently', () => {
    expect(formatQuantity(100000)).toBe('100,000')
    expect(formatCurrency(2125000)).toBe('$2,125,000')
    expect(formatSharePrice(42.5)).toBe('$42.50')
    expect(formatDate('2027-02-20')).toBe('February 20, 2027')
  })
})
