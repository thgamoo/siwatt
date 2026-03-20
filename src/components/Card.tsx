import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useSiwattStore } from '../store/useSiwattStore'
import Quiz from './Quiz'

interface CardData {
  id: number
  chapter: string
  title: string
  period: string
  body: string
  fact: string
  quiz: { question: string; options: string[]; answer: number }[]
}

interface CardProps {
  card: CardData
  isToday: boolean
}

export default function Card({ card, isToday }: CardProps) {
  const { t } = useTranslation()
  const [showQuiz, setShowQuiz] = useState(false)
  const { quizPassed, bookmarks, toggleBookmark, passQuiz } = useSiwattStore()
  const isPassed = quizPassed.includes(card.id)
  const isBookmarked = bookmarks.includes(card.id)

  return (
    <div className="bg-white rounded-2xl shadow-[0_2px_16px_rgba(0,0,0,0.07)] overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-5 pt-4 pb-2">
        <div className="flex items-center gap-2">
          <span className="bg-brand-light text-brand-text text-xs px-2.5 py-0.5 rounded-full font-medium">
            {card.chapter}
          </span>
          <span className="text-xs text-gray-400">
            #{card.id} / 30
          </span>
        </div>
        <button
          onClick={() => toggleBookmark(card.id)}
          className="text-xl leading-none"
          aria-label={isBookmarked ? t('card.unbookmark') : t('card.bookmark')}
        >
          {isBookmarked ? '★' : '☆'}
        </button>
      </div>

      {/* Body */}
      <div className="px-5 pb-5">
        {card.period && (
          <p className="text-xs text-brand mb-1">{card.period}</p>
        )}
        <h2 className="font-[var(--font-display)] text-xl font-semibold text-gray-900 mb-3">
          {card.title}
        </h2>
        <p className="text-sm leading-relaxed text-gray-700 mb-4">
          {card.body}
        </p>

        {/* Fact box */}
        <div className="bg-brand-light/60 border border-brand-light rounded-xl px-4 py-3 mb-4">
          <p className="text-xs text-brand-text font-medium mb-0.5">{t('card.keyFact')}</p>
          <p className="text-sm text-brand-dark">{card.fact}</p>
        </div>

        {/* Quiz area */}
        {isToday && !isPassed && !showQuiz && (
          <button
            onClick={() => setShowQuiz(true)}
            className="w-full py-3 bg-brand text-white rounded-xl font-medium hover:bg-brand-dark transition-colors"
          >
            {t('card.startQuiz')}
          </button>
        )}

        {isPassed && (
          <div className="text-center py-3 bg-emerald-50 text-emerald-600 rounded-xl font-medium">
            {t('card.passed')}
            {isToday && (
              <p className="text-xs mt-1 text-emerald-500">{t('card.nextTomorrow')}</p>
            )}
          </div>
        )}

        {showQuiz && !isPassed && (
          <Quiz
            quiz={card.quiz}
            onPass={() => {
              passQuiz(card.id)
              setShowQuiz(false)
            }}
          />
        )}
      </div>
    </div>
  )
}
