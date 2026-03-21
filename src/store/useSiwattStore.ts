import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { initStartDate } from '../lib/dateUtils'

interface SiwattState {
  startDate: string
  unlockedUntil: number
  quizPassed: number[]
  currentCard: number
  cuneiformLearned: number[]
  cuneiformQuizPassed: number[]
  hieroglyphLearned: number[]
  hieroglyphQuizPassed: number[]
  init: () => void
  passQuiz: (cardId: number) => void
  setCurrentCard: (cardId: number) => void
  learnCuneiform: (signId: number) => void
  passCuneiformQuiz: (signId: number) => void
  learnHieroglyph: (signId: number) => void
  passHieroglyphQuiz: (signId: number) => void
}

export const useSiwattStore = create<SiwattState>()(
  persist(
    (set, get) => ({
      startDate: '',
      unlockedUntil: 0,
      quizPassed: [],
      currentCard: 1,
      cuneiformLearned: [],
      cuneiformQuizPassed: [],
      hieroglyphLearned: [],
      hieroglyphQuizPassed: [],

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

      setCurrentCard: (cardId: number) => {
        set({ currentCard: cardId })
      },

      learnCuneiform: (signId: number) => {
        const { cuneiformLearned } = get()
        if (cuneiformLearned.includes(signId)) return
        set({ cuneiformLearned: [...cuneiformLearned, signId] })
      },

      passCuneiformQuiz: (signId: number) => {
        const { cuneiformQuizPassed } = get()
        if (cuneiformQuizPassed.includes(signId)) return
        set({ cuneiformQuizPassed: [...cuneiformQuizPassed, signId] })
      },

      learnHieroglyph: (signId: number) => {
        const { hieroglyphLearned } = get()
        if (hieroglyphLearned.includes(signId)) return
        set({ hieroglyphLearned: [...hieroglyphLearned, signId] })
      },

      passHieroglyphQuiz: (signId: number) => {
        const { hieroglyphQuizPassed } = get()
        if (hieroglyphQuizPassed.includes(signId)) return
        set({ hieroglyphQuizPassed: [...hieroglyphQuizPassed, signId] })
      },
    }),
    {
      name: 'siwatt-storage',
    },
  ),
)
