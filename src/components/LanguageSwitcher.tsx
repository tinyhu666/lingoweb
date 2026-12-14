import { startTransition } from 'react'
import { useTranslation } from 'react-i18next'
import { cn } from '@/lib/cn'

const LANGUAGES = ['zh', 'en', 'ru'] as const

function LanguageSwitcher({ className }: { className?: string }) {
  const { i18n, t } = useTranslation()

  return (
    <div aria-label={t('languageSwitcher.aria')} className={cn('segmented', className)} role="group">
      {LANGUAGES.map((language) => {
        const active = i18n.resolvedLanguage === language

        return (
          <button
            aria-pressed={active}
            className={cn('segmented__item', active && 'is-on')}
            key={language}
            onClick={() => {
              const url = new URL(window.location.href)
              if (url.searchParams.has('lng')) {
                url.searchParams.set('lng', language)
                window.history.replaceState(window.history.state, '', url)
              }
              startTransition(() => {
                void i18n.changeLanguage(language)
              })
            }}
            title={t(`languageSwitcher.languages.${language}.name`)}
            type="button">
            {t(`languageSwitcher.languages.${language}.short`)}
          </button>
        )
      })}
    </div>
  )
}

export default LanguageSwitcher
