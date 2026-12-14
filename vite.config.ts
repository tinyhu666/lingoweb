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
        return html.replace('%CLIENT_VERSION%', release.version).replace('%RELEASE_DATE%', release.published_at.slice(0, 10))
      },
    },
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
