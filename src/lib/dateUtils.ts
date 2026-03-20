import { differenceInCalendarDays, parseISO, format } from 'date-fns'

export const TOTAL_CARDS = 30

export function getTodayCardIndex(): number {
  const startDate = localStorage.getItem('siwatt_start_date')
  if (!startDate) return 1
  const diffDays = differenceInCalendarDays(new Date(), parseISO(startDate))
  return Math.min(Math.max(diffDays + 1, 1), TOTAL_CARDS)
}

export function isCardUnlocked(cardIndex: number, unlockedUntil: number): boolean {
  const todayCard = getTodayCardIndex()
  return cardIndex <= unlockedUntil + 1 && cardIndex <= todayCard
}

export function initStartDate(): string {
  const existing = localStorage.getItem('siwatt_start_date')
  if (existing) return existing
  const today = format(new Date(), 'yyyy-MM-dd')
  localStorage.setItem('siwatt_start_date', today)
  return today
}

export function daysUntilUnlock(cardIndex: number, unlockedUntil: number): number {
  const startDate = localStorage.getItem('siwatt_start_date')
  if (!startDate) return cardIndex - 1
  const unlockDay = Math.max(cardIndex - 1, unlockedUntil)
  const today = differenceInCalendarDays(new Date(), parseISO(startDate))
  return Math.max(unlockDay - today, 0)
}
