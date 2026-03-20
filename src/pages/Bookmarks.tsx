import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useSiwattStore } from '../store/useSiwattStore'
import { useCards } from '../lib/useCards'

export default function Bookmarks() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const { bookmarks, setCurrentCard } = useSiwattStore()
  const cardsData = useCards()

  const bookmarkedCards = cardsData.filter((c) => bookmarks.includes(c.id))

  return (
    <div className="pt-6">
      <h1 className="font-[var(--font-display)] text-xl font-semibold text-gray-900 mb-6">
        {t('bookmarksPage.title')}
      </h1>

      {bookmarkedCards.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <p className="text-3xl mb-2">☆</p>
          <p className="text-sm">{t('bookmarksPage.empty')}</p>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {bookmarkedCards.map((card) => (
            <button
              key={card.id}
              onClick={() => {
                setCurrentCard(card.id)
                navigate('/')
              }}
              className="text-left bg-white rounded-xl px-4 py-3 shadow-sm border border-brand-light/50 hover:border-brand-light transition-colors"
            >
              <div className="flex items-center gap-2 mb-1">
                <span className="bg-brand-light text-brand-text text-xs px-2 py-0.5 rounded-full">
                  {card.chapter}
                </span>
                <span className="text-xs text-gray-400">#{card.id}</span>
              </div>
              <p className="text-sm font-medium text-gray-800">{card.title}</p>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
