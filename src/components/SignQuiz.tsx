import { useState, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import type { Sign } from './SignCard'

interface SignQuizProps {
  signs: Sign[]
  quizPassed: number[]
  onPass: (id: number) => void
  onClose: () => void
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export default function SignQuiz({ signs, quizPassed, onPass, onClose }: SignQuizProps) {
  const { t } = useTranslation()

  const questions = useMemo(() => {
    const sorted = [...signs].sort((a, b) => {
      const ap = quizPassed.includes(a.id) ? 1 : 0
      const bp = quizPassed.includes(b.id) ? 1 : 0
      return ap - bp
    })
    return shuffle(sorted.slice(0, 10))
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [signs])

  const [currentIdx, setCurrentIdx] = useState(0)
  const [selected, setSelected] = useState<string | null>(null)
  const [wrong, setWrong] = useState(false)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)

  const q = questions[currentIdx]

  const options = useMemo(() => {
    if (!q) return []
    const others = signs.filter((s) => s.id !== q.id)
    const picks = shuffle(others).slice(0, 3)
    return shuffle([q, ...picks]).map((s) => s.transliteration)
  }, [q, signs])

  function handleSelect(opt: string) {
    if (selected === q.transliteration) return
    setSelected(opt)
    if (opt === q.transliteration) {
      setWrong(false)
      onPass(q.id)
      setScore((s) => s + 1)
      setTimeout(() => {
        if (currentIdx < questions.length - 1) {
          setCurrentIdx(currentIdx + 1)
          setSelected(null)
        } else {
          setFinished(true)
        }
      }, 600)
    } else {
      setWrong(true)
    }
  }

  if (finished) {
    return (
      <div className="text-center py-8">
        <p className="text-4xl mb-3">🎉</p>
        <p className="text-lg font-semibold text-gray-800 mb-1">
          {score} / {questions.length}
        </p>
        <p className="text-sm text-gray-500 mb-4">{t('script.quizDone')}</p>
        <button
          onClick={onClose}
          className="px-6 py-2.5 bg-brand text-white rounded-xl font-medium hover:bg-brand-dark transition-colors"
        >
          {t('script.back')}
        </button>
      </div>
    )
  }

  return (
    <div className="py-4">
      <p className="text-xs text-brand-text mb-1 text-center">
        {t('quiz.question', { current: currentIdx + 1, total: questions.length })}
      </p>

      <div className="flex flex-col items-center mb-4">
        <span className="text-6xl leading-none mb-2 font-ancient">{q.sign}</span>
        <p className="text-sm text-gray-500">{t('script.whatIsThis')}</p>
      </div>

      <div className="flex flex-col gap-2">
        {options.map((opt) => {
          let cls =
            'text-left w-full px-4 py-3 rounded-xl text-sm font-medium border transition-colors '
          if (selected === opt && opt === q.transliteration) {
            cls += 'bg-emerald-50 border-emerald-400 text-emerald-700'
          } else if (selected === opt && wrong) {
            cls += 'bg-red-50 border-red-300 text-red-600'
          } else {
            cls += 'border-gray-200 hover:border-brand-light hover:bg-brand-light/30'
          }
          return (
            <button
              key={opt}
              onClick={() => handleSelect(opt)}
              disabled={selected === q.transliteration}
              className={cls}
            >
              {opt}
            </button>
          )
        })}
      </div>

      {wrong && (
        <p className="text-xs text-red-500 mt-2 text-center">{t('quiz.retry')}</p>
      )}
    </div>
  )
}
