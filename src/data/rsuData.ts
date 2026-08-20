export type VestingStatus = 'Vested' | 'Upcoming'

export interface VestingEvent {
  date: string
  quantity: number
  status: VestingStatus
}

export interface Grant {
  id: string
  employee: string
  type: string
  grantDate: string
  quantity: number
  vestingTermYears: number
  soldQuantity: number
  schedule: VestingEvent[]
}

export const mockGrant: Grant = {
  id: 'RSU-2024-001',
  employee: 'Alex Kim (fictional)',
  type: 'Restricted Stock Units',
  grantDate: '2024-02-20',
  quantity: 100_000,
  vestingTermYears: 4,
  soldQuantity: 0,
  schedule: [
    { date: '2025-02-20', quantity: 25_000, status: 'Vested' },
    { date: '2026-02-20', quantity: 25_000, status: 'Vested' },
    { date: '2027-02-20', quantity: 25_000, status: 'Upcoming' },
    { date: '2028-02-20', quantity: 25_000, status: 'Upcoming' },
  ],
}

export const mockSharePrice = 42.5
