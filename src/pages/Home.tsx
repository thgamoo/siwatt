import { useEffect } from 'react'
import { useSiwattStore } from '../store/useSiwattStore'
import { getTodayCardIndex, isCardUnlocked, daysUntilUnlock } from '../lib/dateUtils'
import Card from '../components/Card'
import CardLocked from '../components/CardLocked'
import { useCards } from '../lib/useCards'

export default function Home() {
  const { currentCard, setCurrentCard, unlockedUntil, init } = useSiwattStore()
  const cardsData = useCards()

  useEffect(() => {
    init()
  }, [init])

  const todayIndex = getTodayCardIndex()
  const card = cardsData.find((c) => c.id === currentCard)
  const unlocked = isCardUnlocked(currentCard, unlockedUntil)

  function goPrev() {
    if (currentCard > 1) setCurrentCard(currentCard - 1)
  }
  function goNext() {
    if (currentCard < 30) setCurrentCard(currentCard + 1)
  }

  return (
    <div className="pt-4">
      {/* Card display */}
      {card && unlocked ? (
        <Card card={card} isToday={currentCard === todayIndex} />
      ) : (
        <CardLocked daysLeft={daysUntilUnlock(currentCard, unlockedUntil)} />
      )}

      {/* Navigation arrows */}
      <div className="flex items-center justify-between mt-4 px-2">
        <button
          onClick={goPrev}
          disabled={currentCard <= 1}
          className="w-10 h-10 rounded-full bg-brand-light text-brand-text disabled:opacity-30 flex items-center justify-center"
        >
          ←
        </button>
        <div className="flex gap-1 flex-wrap justify-center max-w-[250px]">
          {cardsData.map((c) => (
            <button
              key={c.id}
              onClick={() => setCurrentCard(c.id)}
              className={`w-2 h-2 rounded-full transition-colors ${
                c.id === currentCard
                  ? 'bg-brand scale-125'
                  : isCardUnlocked(c.id, unlockedUntil)
                    ? 'bg-brand/40'
                    : 'bg-gray-200'
              }`}
              aria-label={`카드 ${c.id}`}
            />
          ))}
        </div>
        <button
          onClick={goNext}
          disabled={currentCard >= 30}
          className="w-10 h-10 rounded-full bg-brand-light text-brand-text disabled:opacity-30 flex items-center justify-center"
        >
          →
        </button>
      </div>
    </div>
  )
}
