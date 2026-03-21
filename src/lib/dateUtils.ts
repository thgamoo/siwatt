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
  // 퀴즈 통과 → 즉시 다음 카드 공개 OR 하루 경과 → 자동 공개
  return cardIndex <= unlockedUntil + 1 || cardIndex <= todayCard
}

export function initStartDate(): string {
  const existing = localStorage.getItem('siwatt_start_date')
  if (existing) return existing
  const today = format(new Date(), 'yyyy-MM-dd')
  localStorage.setItem('siwatt_start_date', today)
  return today
}

export function daysUntilUnlock(cardIndex: number, unlockedUntil: number): number {
  // 퀴즈로 이미 공개된 경우
  if (cardIndex <= unlockedUntil + 1) return 0
  // 날짜로 이미 공개된 경우
  const todayCard = getTodayCardIndex()
  if (cardIndex <= todayCard) return 0
  // 시간 기반 자동 공개까지 남은 일수
  return cardIndex - todayCard
}
