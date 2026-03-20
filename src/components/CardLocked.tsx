import { useTranslation } from 'react-i18next'

interface CardLockedProps {
  daysLeft: number
}

export default function CardLocked({ daysLeft }: CardLockedProps) {
  const { t } = useTranslation()

  return (
    <div className="bg-white/60 rounded-2xl shadow-[0_2px_16px_rgba(0,0,0,0.07)] overflow-hidden backdrop-blur">
      <div className="flex flex-col items-center justify-center py-16 px-5 text-gray-400">
        <span className="text-4xl mb-3">🔒</span>
        <p className="text-sm font-medium">
          {daysLeft > 0 ? t('locked.daysLeft', { days: daysLeft }) : t('locked.passQuiz')}
        </p>
      </div>
    </div>
  )
}
