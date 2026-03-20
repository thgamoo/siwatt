import { useState } from 'react'
import { useTranslation } from 'react-i18next'

interface QuizQuestion {
  question: string
  options: string[]
  answer: number
}

interface QuizProps {
  quiz: QuizQuestion[]
  onPass: () => void
}

export default function Quiz({ quiz, onPass }: QuizProps) {
  const { t } = useTranslation()
  const [currentQ, setCurrentQ] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [wrong, setWrong] = useState(false)

  const q = quiz[currentQ]

  function handleSelect(idx: number) {
    setSelected(idx)
    if (idx === q.answer) {
      setWrong(false)
      setTimeout(() => {
        if (currentQ < quiz.length - 1) {
          setCurrentQ(currentQ + 1)
          setSelected(null)
        } else {
          onPass()
        }
      }, 600)
    } else {
      setWrong(true)
    }
  }

  return (
    <div className="border border-brand-light rounded-xl p-4 mt-2 animate-[slideUp_0.3s_ease-out]">
      <p className="text-xs text-brand-text mb-1">
        {t('quiz.question', { current: currentQ + 1, total: quiz.length })}
      </p>
      <p className="text-sm font-medium text-gray-800 mb-3">{q.question}</p>
      <div className="flex flex-col gap-2">
        {q.options.map((opt, idx) => {
          let cls = 'text-left w-full px-3 py-2.5 rounded-lg text-sm border transition-colors '
          if (selected === idx && idx === q.answer) {
            cls += 'bg-emerald-50 border-emerald-400 text-emerald-700'
          } else if (selected === idx && wrong) {
            cls += 'bg-red-50 border-red-300 text-red-600'
          } else {
            cls += 'border-gray-200 hover:border-brand-light hover:bg-brand-light/30'
          }
          return (
            <button
              key={idx}
              onClick={() => handleSelect(idx)}
              disabled={selected === q.answer}
              className={cls}
            >
              {opt}
            </button>
          )
        })}
      </div>
      {wrong && (
        <p className="text-xs text-red-500 mt-2">{t('quiz.retry')}</p>
      )}
    </div>
  )
}
