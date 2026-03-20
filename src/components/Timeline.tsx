import { useNavigate } from 'react-router-dom'
import { useSiwattStore } from '../store/useSiwattStore'
import { isCardUnlocked } from '../lib/dateUtils'
import { useCards } from '../lib/useCards'

export default function Timeline() {
  const navigate = useNavigate()
  const { unlockedUntil, setCurrentCard } = useSiwattStore()
  const cards = useCards()

  return (
    <div className="relative pl-6">
      <div className="absolute left-2.5 top-0 bottom-0 w-0.5 bg-brand-light" />

      {cards.map((c) => {
        const unlocked = isCardUnlocked(c.id, unlockedUntil)
        return (
          <div
            key={c.id}
            className={`relative mb-6 ${!unlocked ? 'opacity-40' : ''}`}
          >
            <div
              className={`absolute -left-[14px] top-1 w-3 h-3 rounded-full border-2 ${
                unlocked ? 'bg-brand border-brand' : 'bg-gray-200 border-gray-300'
              }`}
            />
            <button
              onClick={() => {
                if (unlocked) {
                  setCurrentCard(c.id)
                  navigate('/')
                }
              }}
              disabled={!unlocked}
              className="text-left w-full"
            >
              <p className="text-xs text-brand">{c.period}</p>
              <p className={`text-sm font-medium ${unlocked ? 'text-gray-800' : 'text-gray-400'}`}>
                {c.title}
              </p>
              <span className="text-xs text-brand-text">{c.chapter}</span>
            </button>
          </div>
        )
      })}
    </div>
  )
}
