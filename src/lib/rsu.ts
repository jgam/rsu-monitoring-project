import type { Grant, VestingEvent } from '../data/rsuData'

export const formatQuantity = (quantity: number) => new Intl.NumberFormat('en-US').format(quantity)
export const formatCurrency = (value: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value)
export const formatSharePrice = (value: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 2 }).format(value)
export const formatDate = (date: string) => new Intl.DateTimeFormat('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${date}T00:00:00Z`))

export function grantTotals(grant: Grant) {
  const vested = grant.schedule.filter((event) => event.status === 'Vested').reduce((sum, event) => sum + event.quantity, 0)
  const unvested = grant.quantity - vested
  return { granted: grant.quantity, vested, unvested, sold: grant.soldQuantity, available: vested - grant.soldQuantity }
}

export function estimatedValue(quantity: number, sharePrice: number) {
  return quantity * sharePrice
}

export function nextVestingEvent(schedule: VestingEvent[]) {
  return schedule.find((event) => event.status === 'Upcoming')
}

export function finalVestingEvent(schedule: VestingEvent[]) {
  return schedule.filter((event) => event.status === 'Upcoming').at(-1)
}

export function vestingProgress(grant: Grant) {
  return (grantTotals(grant).vested / grant.quantity) * 100
}
