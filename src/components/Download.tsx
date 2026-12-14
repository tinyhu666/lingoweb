import type { ReactNode } from 'react'
import { Download as DownloadIcon, FileArchive, Laptop, Monitor } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import AnimatedSection from '@/components/ui/AnimatedSection'
import Button from '@/components/ui/Button'
import SectionHeading from '@/components/ui/SectionHeading'
import mapImage from '@/assets/backdrops/download-map.jpg'
import type { ReleaseInfo } from '@/lib/release'
import type { PlatformId } from '@/lib/platform'
import MicrosoftStoreBadge from '@/components/MicrosoftStoreBadge'
import { cn } from '@/lib/cn'

type DownloadProps = {
  release: ReleaseInfo
  preferredPlatform: PlatformId
}

function Download({ release, preferredPlatform }: DownloadProps) {
  const { t } = useTranslation()

  return (
    <AnimatedSection className="relative isolate overflow-hidden" id="download">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <img
          alt=""
          className="h-full w-full object-cover object-center opacity-30 [mask-image:linear-gradient(180deg,transparent,black_20%,black_80%,transparent)]"
          decoding="async"
          loading="lazy"
          src={mapImage}
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,12,18,0.7),rgba(10,12,18,0.85))]" />
      </div>

      <div className="page-shell py-6 sm:py-10">
        <SectionHeading align="center" eyebrow={t('download.eyebrow')} subtitle={t('download.subtitle')} title={t('download.title')} />

        <div className="mx-auto mt-10 grid max-w-[56rem] gap-4 md:grid-cols-2">
          <PlatformCard
            button={t('download.windows.button')}
            href={release.downloads.windows}
            icon={<Monitor />}
            meta={t('download.windows.meta')}
            preferred={preferredPlatform === 'windows'}
            requirement={t('download.windows.requirement')}
            secondary={
              <>
                <div className="flex flex-col items-center gap-1 py-1">
                  <MicrosoftStoreBadge />
                  <span className="text-center text-sm text-ink-1">{t('download.windows.storeNote')}</span>
                </div>
                {release.downloads.windowsPortable && (
                  <Button download href={release.downloads.windowsPortable} size="sm" variant="ghost">
                    <FileArchive />
                    {t('download.windows.portable')}
                  </Button>
                )}
              </>
            }
            title={t('download.windows.title')}
          />
          <PlatformCard
            button={t('download.macos.button')}
            href={release.downloads.macos}
            icon={<Laptop />}
            meta={t('download.macos.meta')}
            preferred={preferredPlatform === 'macos'}
            requirement={t('download.macos.requirement')}
            title={t('download.macos.title')}
          />
        </div>
        <div className="mt-6 text-center text-sm text-ink-1">
          <a className="underline underline-offset-4" href="./privacy.html">{t('footer.privacy')}</a>
        </div>
      </div>
    </AnimatedSection>
  )
}

function PlatformCard({
  button,
  href,
  icon,
  meta,
  preferred,
  requirement,
  secondary,
  title,
}: {
  button: string
  href: string
  icon: ReactNode
  meta: string
  preferred: boolean
  requirement: string
  secondary?: ReactNode
  title: string
}) {
  return (
    <div className={cn('download-card', preferred && 'download-card--preferred')}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="icon-tile">{icon}</span>
          <div>
            <h3 className="m-0 text-lg font-extrabold text-ink-0">{title}</h3>
            <p className="m-0 text-sm text-ink-1">{meta}</p>
          </div>
        </div>
      </div>

      <div className="mt-2 flex flex-col gap-2">
        <Button className="w-full" download href={href} size="lg" variant={preferred ? 'primary' : 'secondary'}>
          <DownloadIcon />
          {button}
        </Button>
        {secondary}
      </div>

      <p className="m-0 text-sm leading-relaxed text-ink-1">{requirement}</p>
    </div>
  )
}

export default Download
