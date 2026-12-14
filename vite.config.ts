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
    return `<div lang="${lang}" class="initial-downloads">
      <strong>Lingo · ${hero.eyebrow}</strong>
      <h1>${hero.title}</h1>
      <p class="initial-desktop">${hero.subtitleBefore}<span>Alt + T ${hero.or} ⌘ + T</span>${hero.subtitleAfter}</p>
      <p class="initial-mobile">${hero.mobile.intro}<br>${hero.mobile.press} <span>Alt + T</span> ${hero.or} <span>⌘ + T</span> ${hero.mobile.action}<br>${hero.mobile.confirm}</p>
      <div>
        <a class="btn--primary" href="${windows}">${hero.downloadWindows} (.exe)</a>
        <a href="${mac}">${hero.downloadMac}<small>${hero.macChip}</small></a>
      </div>
      <p>${hero.note}</p>
    </div>`
  }).join('\n')
}

export default defineConfig({
  base: './',
  build: { rollupOptions: { input: ['index.html', 'privacy.html'] } },
  plugins: [
    react(),
    {
      name: 'lingo-nonblocking-styles',
      apply: 'build',
      transformIndexHtml: {
        order: 'post',
        handler(html, ctx) {
          if (ctx.path !== '/index.html') return html
          // Fetch the full theme in parallel without holding up the static download links.
          return html.replace(
            '<link rel="stylesheet"',
            `<link rel="stylesheet" media="print" fetchpriority="high" data-app-style onload="this.media='all'"`,
          )
        },
      },
    },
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
