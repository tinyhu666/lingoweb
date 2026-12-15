import { useEffect, useRef } from 'react'
import { ArrowDown, ChevronDown, Download } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import DemoStage from '@/components/DemoStage'
import Button from '@/components/ui/Button'
import Chip from '@/components/ui/Chip'
import Kbd from '@/components/ui/Kbd'
import heroImage from '@/assets/backdrops/hero-heroes.webp'
import heroImageSmall from '@/assets/backdrops/hero-heroes-sm.webp'
import MicrosoftStoreBadge from '@/components/MicrosoftStoreBadge'
import type { ReleaseInfo } from '@/lib/release'
import { getTranslationHotkey, type PlatformId } from '@/lib/platform'

type HeroProps = {
  release: ReleaseInfo
  preferredPlatform: PlatformId
}

function Hero({ release, preferredPlatform }: HeroProps) {
  const { t } = useTranslation()
  const hotkey = getTranslationHotkey(preferredPlatform)
  const primary: Exclude<PlatformId, 'unknown'> = preferredPlatform === 'macos' ? 'macos' : 'windows'
  const secondary: Exclude<PlatformId, 'unknown'> = primary === 'macos' ? 'windows' : 'macos'

  return (
    <section className="relative isolate overflow-hidden pb-14 pt-28 sm:pt-32 lg:pb-20 lg:pt-36" id="top">
      <div className="hero-backdrop">
        <picture>
          <source media="(max-width: 639px)" srcSet={heroImageSmall} />
          <img alt="" decoding="async" loading="lazy" fetchPriority="high" src={heroImage} />
        </picture>
      </div>

      <div className="page-shell flex flex-col items-center text-center">
        <div>
          <Chip dot hud tone="acc">
            {t('hero.eyebrow')}
          </Chip>
        </div>

        <h1 className="hero-title mt-6 max-w-[24ch]">
          {t('hero.title')}
        </h1>

        <p className="hero-copy mt-6">
          <span className="hero-instruction max-sm:hidden">
            {t('hero.subtitleBefore')}
            <span className="hero-shortcut">
              <Kbd keys={hotkey} size="sm" />
              {preferredPlatform === 'unknown' && <>{t('hero.or')}<Kbd keys={getTranslationHotkey('macos')} size="sm" /></>}
            </span>
            {t('hero.subtitleAfter')}
          </span>
          <span className="flex flex-col items-center sm:hidden">
            <span>{t('hero.mobile.intro')}</span>
            <span className="hero-action">
              <span>{t('hero.mobile.press')}</span>
              <Kbd keys={getTranslationHotkey('windows')} size="sm" />
              <span>{t('hero.or')}</span>
              <Kbd keys={getTranslationHotkey('macos')} size="sm" />
              {t('hero.mobile.action')}
            </span>
            <span>{t('hero.mobile.confirm')}</span>
          </span>
        </p>

        <div className="relative z-10 mt-8 flex w-full flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap">
          {[primary, secondary].map((platform) => {
            const variant = platform === primary ? 'primary' : 'secondary'
            const content = (
              <>
                <Download />
                {platform === 'windows' ? t('hero.downloadWindows') : (
                  <span className="flex flex-col leading-tight">
                    {t('hero.downloadMac')}
                    <span className="text-xs font-medium">{t('hero.macChip')}</span>
                  </span>
                )}
              </>
            )
            return platform === 'windows' ? (
              <WindowsDownload key={platform} href={release.downloads.windows} primary={variant === 'primary'}>
                {content}
              </WindowsDownload>
            ) : (
              <Button key={platform} download href={release.downloads.macos} size="lg" variant={variant}>
                {content}
              </Button>
            )
          })}
        </div>

        <p className="mt-4 text-balance text-sm text-ink-1">
          {t('hero.note')}
        </p>

        <div className="mt-12 w-full max-w-[56rem]">
          <DemoStage hotkeyKeys={hotkey} />
        </div>

        <div className="mt-4 grid w-full max-w-[56rem] grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="fact">
            <span className="fact__label">{t('hero.facts.hotkey')}</span>
            <span className="fact__value">
              <Kbd keys={hotkey} size="sm" />
            </span>
          </div>
          <div className="fact">
            <span className="fact__label">{t('hero.facts.languages')}</span>
            <span className="fact__value">{t('hero.facts.languagesValue')}</span>
          </div>
          <div className="fact">
            <span className="fact__label">{t('hero.facts.games')}</span>
            <span className="fact__value">{t('hero.facts.gamesValue')}</span>
          </div>
          <div className="fact">
            <span className="fact__label">{t('hero.facts.platforms')}</span>
            <span className="fact__value">{t('hero.facts.platformsValue')}</span>
          </div>
        </div>

        <a
          aria-hidden="true"
          className="mt-10 hidden h-10 w-10 items-center justify-center rounded-full border border-white/10 text-ink-3 transition hover:text-ink-0 lg:inline-flex"
          href="#features"
          tabIndex={-1}>
          <ArrowDown className="h-4 w-4" />
        </a>
      </div>
    </section>
  )
}

function WindowsDownload({ children, href, primary }: {
  children: React.ReactNode
  href: string
  primary: boolean
}) {
  const { t } = useTranslation()
  const ref = useRef<HTMLDetailsElement>(null)
  useEffect(() => {
    const dismiss = (event: PointerEvent) => {
      const details = ref.current
      if (details?.open && event.target instanceof Node && !details.contains(event.target)) {
        details.open = false
      }
    }
    document.addEventListener('pointerdown', dismiss)
    return () => document.removeEventListener('pointerdown', dismiss)
  }, [])

  const option = 'flex items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm text-ink-0 hover:bg-white/10 focus-visible:bg-white/10'
  return (
    <details ref={ref} className="group relative" onBlur={(event) => {
      if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false
    }} onKeyDown={(event) => {
      if (event.key === 'Escape' && event.currentTarget.open) {
        event.currentTarget.open = false
        event.currentTarget.querySelector('summary')?.focus()
      }
    }}>
      <summary className={`btn btn--lg w-full cursor-pointer [&::-webkit-details-marker]:hidden ${primary ? 'btn--primary' : ''}`}>
        {children}
        <ChevronDown aria-hidden="true" className="transition-transform group-open:rotate-180" />
      </summary>
      <div className="absolute left-1/2 top-full mt-2 grid w-full min-w-[min(16rem,90vw)] -translate-x-1/2 rounded-xl border border-white/15 bg-[#151924] p-1.5 shadow-xl" onClick={() => {
        if (ref.current) ref.current.open = false
      }}>
        <div className="flex flex-col items-start gap-1 px-3 py-2">
          <MicrosoftStoreBadge />
          <span className="text-sm text-ink-1">{t('download.windows.storeNote')}</span>
        </div>
        <a className={option} href={href}>
          <Download size={17} />{t('download.windows.button')}
        </a>
      </div>
    </details>
  )
}

export default Hero
