import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useSiwattStore } from '../store/useSiwattStore'
import cuneiformData from '../data/cuneiform.json'
import hieroglyphData from '../data/hieroglyphs.json'
import SignCard from '../components/SignCard'
import SignQuiz from '../components/SignQuiz'
import type { Sign } from '../components/SignCard'

type ScriptType = 'cuneiform' | 'hieroglyph'

const CUNEIFORM_CATEGORIES = ['vowel', 'syllable_vc', 'syllable_cv', 'syllable_cvc', 'logogram'] as const
const HIEROGLYPH_CATEGORIES = ['logogram', 'syllable'] as const

export default function ScriptPage() {
  const { t } = useTranslation()
  const [scriptType, setScriptType] = useState<ScriptType>('cuneiform')
  const [activeCategory, setActiveCategory] = useState<string>('vowel')
  const [quizMode, setQuizMode] = useState(false)

  const {
    cuneiformLearned, cuneiformQuizPassed, learnCuneiform, passCuneiformQuiz,
    hieroglyphLearned, hieroglyphQuizPassed, learnHieroglyph, passHieroglyphQuiz,
  } = useSiwattStore()

  const isCuneiform = scriptType === 'cuneiform'
  const signs: Sign[] = isCuneiform ? cuneiformData : hieroglyphData
  const categories = isCuneiform ? CUNEIFORM_CATEGORIES : HIEROGLYPH_CATEGORIES
  const learned = isCuneiform ? cuneiformLearned : hieroglyphLearned
  const quizPassed = isCuneiform ? cuneiformQuizPassed : hieroglyphQuizPassed
  const onLearn = isCuneiform ? learnCuneiform : learnHieroglyph
  const onPassQuiz = isCuneiform ? passCuneiformQuiz : passHieroglyphQuiz

  const categoryLabels: Record<string, string> = {
    vowel: t('script.vowels'),
    syllable: t('script.syllables'),
    syllable_vc: t('script.syllablesVC'),
    syllable_cv: t('script.syllablesCV'),
    syllable_cvc: t('script.syllablesCVC'),
    logogram: t('script.logograms'),
  }

  function switchScript(type: ScriptType) {
    setScriptType(type)
    setActiveCategory(type === 'cuneiform' ? 'vowel' : 'logogram')
    setQuizMode(false)
  }

  const filteredSigns = signs.filter((s) => s.category === activeCategory)

  if (quizMode) {
    return (
      <div className="pt-4">
        <div className="bg-white rounded-2xl shadow-[0_2px_16px_rgba(0,0,0,0.07)] p-5">
          <SignQuiz
            signs={signs}
            quizPassed={quizPassed}
            onPass={onPassQuiz}
            onClose={() => setQuizMode(false)}
          />
        </div>
      </div>
    )
  }

  return (
    <div className="pt-4">
      {/* Script type tabs */}
      <div className="flex gap-2 mb-4">
        <button
          onClick={() => switchScript('cuneiform')}
          className={`flex-1 py-2 rounded-xl text-sm font-medium transition-colors ${
            isCuneiform
              ? 'bg-brand text-white shadow-sm'
              : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
          }`}
        >
          {t('script.cuneiform')}
        </button>
        <button
          onClick={() => switchScript('hieroglyph')}
          className={`flex-1 py-2 rounded-xl text-sm font-medium transition-colors ${
            !isCuneiform
              ? 'bg-brand text-white shadow-sm'
              : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
          }`}
        >
          {t('script.hieroglyph')}
        </button>
      </div>

      {/* Description */}
      <p className="text-xs text-gray-500 mb-3">
        {isCuneiform ? t('script.cuneiformDesc') : t('script.hieroglyphDesc')}
      </p>

      {/* Progress */}
      <div className="flex items-center justify-between mb-3">
        <h2 className="font-[var(--font-display)] text-lg font-semibold text-gray-900">
          {isCuneiform ? t('script.cuneiform') : t('script.hieroglyph')}
        </h2>
        <span className="text-xs text-brand-text">
          {quizPassed.length} / {signs.length} {t('script.mastered')}
        </span>
      </div>

      {/* Category tabs */}
      <div className="flex gap-1.5 mb-4">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
              activeCategory === cat
                ? 'bg-brand text-white'
                : 'bg-brand-light text-brand-text hover:bg-brand-light/80'
            }`}
          >
            {categoryLabels[cat]}
            <span className="ml-1 opacity-60">
              {signs.filter((s) => s.category === cat).length}
            </span>
          </button>
        ))}
      </div>

      {/* Sign grid */}
      <div className="grid grid-cols-4 gap-2 mb-4">
        {filteredSigns.map((sign) => (
          <SignCard
            key={sign.id}
            sign={sign}
            isLearned={learned.includes(sign.id)}
            isPassed={quizPassed.includes(sign.id)}
            onLearn={onLearn}
          />
        ))}
      </div>

      {/* Tap hint */}
      <p className="text-xs text-gray-400 text-center mb-4">
        {t('script.tapHint')}
      </p>

      {/* Quiz button */}
      {learned.length >= 4 && (
        <button
          onClick={() => setQuizMode(true)}
          className="w-full py-3 bg-brand text-white rounded-xl font-medium hover:bg-brand-dark transition-colors"
        >
          {t('script.startQuiz')}
        </button>
      )}
    </div>
  )
}
