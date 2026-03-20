import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { initStartDate } from '../lib/dateUtils'

interface SiwattState {
  startDate: string
  unlockedUntil: number
  quizPassed: number[]
  bookmarks: number[]
  currentCard: number
  init: () => void
  passQuiz: (cardId: number) => void
  toggleBookmark: (cardId: number) => void
  setCurrentCard: (cardId: number) => void
}

export const useSiwattStore = create<SiwattState>()(
  persist(
    (set, get) => ({
      startDate: '',
      unlockedUntil: 0,
      quizPassed: [],
      bookmarks: [],
      currentCard: 1,

      init: () => {
        const startDate = initStartDate()
        if (!get().startDate) {
          set({ startDate })
        }
      },

      passQuiz: (cardId: number) => {
        const { quizPassed, unlockedUntil } = get()
        if (quizPassed.includes(cardId)) return
        set({
          quizPassed: [...quizPassed, cardId],
          unlockedUntil: Math.max(unlockedUntil, cardId),
        })
      },

      toggleBookmark: (cardId: number) => {
        const { bookmarks } = get()
        set({
          bookmarks: bookmarks.includes(cardId)
            ? bookmarks.filter((id) => id !== cardId)
            : [...bookmarks, cardId],
        })
      },

      setCurrentCard: (cardId: number) => {
        set({ currentCard: cardId })
      },
    }),
    {
      name: 'siwatt-storage',
    },
  ),
)
