import { useTranslation } from 'react-i18next'
import Timeline from '../components/Timeline'

export default function TimelinePage() {
  const { t } = useTranslation()

  return (
    <div className="pt-6">
      <h1 className="font-[var(--font-display)] text-xl font-semibold text-gray-900 mb-6">
        {t('timeline.title')}
      </h1>
      <p className="text-xs text-brand-text mb-4">{t('timeline.range')}</p>
      <Timeline />
    </div>
  )
}
