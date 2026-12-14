import { readFileSync } from 'node:fs'
import path from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// The public policy is plain Markdown with a title and bold paragraph headings.
function renderPolicy() {
  return readFileSync('public/PRIVACY.md', 'utf8').trim().split(/\n\s*\n/).map((paragraph) => {
    const text = paragraph.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
    if (text.startsWith('# ')) return `<h1>${text.slice(2)}</h1>`
    return `<p>${text.replace(/^\*\*(.+?)\*\*/, '<strong>$1</strong>')}</p>`
  }).join('\n')
}

// The same translations and stable manifest power the lightweight, script-independent download links.
function initialDownloads(downloads: { windows: string; macos: string }) {
  const windows = new URL(downloads.windows)
  const mac = new URL(downloads.macos)
  if (windows.protocol !== 'https:' || mac.protocol !== 'https:') throw new Error('Expected HTTPS downloads')

  return ['en', 'zh', 'ru'].map((lang) => {
    const { hero } = JSON.parse(readFileSync(`src/i18n/${lang}.json`, 'utf8'))
    return `<div lang="${lang}" class="initial-downloads page-shell flex flex-col items-center text-center">
      <div><span class="lg-chip lg-chip--acc lg-chip--hud">Lingo · ${hero.eyebrow}</span></div>
      <h1 class="hero-title mt-6 max-w-[24ch]">${hero.title}</h1>
      <p class="hero-copy mt-6 max-w-[40rem]">${hero.subtitleBefore}<span class="whitespace-nowrap">Alt + T / ⌘ + T</span>${hero.subtitleAfter}</p>
      <div class="mt-8 flex w-full flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
        <a class="btn btn--lg btn--primary" href="${windows}">${hero.downloadWindows} (.exe)</a>
        <a class="btn btn--lg" href="${mac}"><span class="flex flex-col leading-tight">
          ${hero.downloadMac}<span class="text-xs font-medium">${hero.macChip}</span>
        </span></a>
      </div>
      <p class="mt-4 text-sm text-ink-1">${hero.note}</p>
    </div>`
  }).join('\n')
}

export default defineConfig({
  base: './',
  build: { rollupOptions: { input: ['index.html', 'privacy.html'] } },
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'lingo-public-pages',
      transformIndexHtml(html) {
        if (html.includes('<!-- policy -->')) return html.replace('<!-- policy -->', renderPolicy)
        const release = JSON.parse(readFileSync('public/releases/latest-web.json', 'utf8'))
        return html
          .replace('%CLIENT_VERSION%', release.version)
          .replace('%RELEASE_DATE%', release.published_at.slice(0, 10))
          .replace('<!-- initial-downloads -->', () => initialDownloads(release.downloads))
      },
    },
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
