import { useState } from 'react'
import { useTranslation } from 'react-i18next'

export interface Sign {
  id: number
  sign: string
  transliteration: string
  category: string
  meaning_ko: string
  meaning_en: string
  note_ko: string
  note_en: string
}

interface SignCardProps {
  sign: Sign
  isLearned: boolean
  isPassed: boolean
  onLearn: (id: number) => void
}

export default function SignCard({ sign, isLearned: _, isPassed, onLearn }: SignCardProps) {
  const { i18n } = useTranslation()
  const [flipped, setFlipped] = useState(false)

  const meaning = i18n.language === 'ko' ? sign.meaning_ko : sign.meaning_en
  const note = i18n.language === 'ko' ? sign.note_ko : sign.note_en

  function handleFlip() {
    setFlipped(!flipped)
    onLearn(sign.id)
  }

  return (
    <button
      onClick={handleFlip}
      className="relative w-full aspect-square rounded-xl border border-brand-light bg-white shadow-sm hover:shadow-md transition-all overflow-hidden"
    >
      {isPassed && (
        <span className="absolute top-1.5 right-1.5 text-emerald-500 text-xs">✓</span>
      )}
      {!flipped ? (
        <div className="flex flex-col items-center justify-center h-full p-2">
          <span className="text-4xl leading-none mb-2 font-ancient">{sign.sign}</span>
          <span className="text-[10px] text-gray-400">{sign.transliteration}</span>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center h-full p-2 bg-brand-light/40">
          <span className="text-2xl leading-none mb-1 font-ancient">{sign.sign}</span>
          <span className="text-xs font-semibold text-brand-dark mb-0.5">
            {sign.transliteration}
          </span>
          <span className="text-[10px] text-gray-600 text-center leading-tight">
            {meaning}
          </span>
          <p className="text-[9px] text-gray-400 text-center mt-1 leading-tight line-clamp-2">
            {note}
          </p>
        </div>
      )}
    </button>
  )
}
