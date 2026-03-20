import { NavLink } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

export default function Nav() {
  const { t, i18n } = useTranslation()

  const links = [
    { to: '/', label: t('nav.today') },
    { to: '/timeline', label: t('nav.timeline') },
    { to: '/bookmarks', label: t('nav.bookmarks') },
  ]

  function toggleLang() {
    const next = i18n.language === 'ko' ? 'en' : 'ko'
    i18n.changeLanguage(next)
    localStorage.setItem('siwatt_lang', next)
  }

  return (
    <nav className="sticky top-0 z-50 bg-[#FDFBF7]/90 backdrop-blur border-b border-brand-light">
      <div className="max-w-lg mx-auto flex items-center justify-between px-4 h-12">
        <span className="font-[var(--font-display)] font-bold text-brand text-lg tracking-tight">
          Siwatt
        </span>
        <div className="flex items-center gap-1">
          {links.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `px-3 py-1.5 rounded-full text-sm transition-colors ${
                  isActive
                    ? 'bg-brand text-white'
                    : 'text-brand-text hover:bg-brand-light'
                }`
              }
            >
              {label}
            </NavLink>
          ))}
          <button
            onClick={toggleLang}
            className="ml-1 px-2 py-1 rounded-full text-xs border border-brand-light text-brand-text hover:bg-brand-light transition-colors"
          >
            {i18n.language === 'ko' ? 'EN' : '한'}
          </button>
        </div>
      </div>
    </nav>
  )
}
