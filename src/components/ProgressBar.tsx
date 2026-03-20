import { useTranslation } from 'react-i18next'
import { useSiwattStore } from '../store/useSiwattStore'
import { TOTAL_CARDS } from '../lib/dateUtils'

export default function ProgressBar() {
  const { t } = useTranslation()
  const quizPassed = useSiwattStore((s) => s.quizPassed)
  const count = quizPassed.length
  const pct = (count / TOTAL_CARDS) * 100

  return (
    <div className="max-w-lg mx-auto w-full px-4 pt-3 pb-1">
      <div className="flex items-center justify-between text-xs text-brand-text mb-1">
        <span>{t('progress.label')}</span>
        <span>{count} / {TOTAL_CARDS}</span>
      </div>
      <div className="h-2 bg-brand-light rounded-full overflow-hidden">
        <div
          className="h-full bg-brand rounded-full transition-all duration-500"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  )
}
