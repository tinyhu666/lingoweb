import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from '@/App'
import '@/i18n'
import '@/index.css'

function mount() {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}

// Leave the standalone download page in place while the full theme is unavailable.
const theme = document.querySelector<HTMLLinkElement>('link[data-app-style]')
function mountWhenStyled(link: HTMLLinkElement, retry = true) {
  // An edge node can return the HTML fallback with status 200 for a new CSS URL.
  if (getComputedStyle(document.documentElement).getPropertyValue('--lg-bg-0')) {
    mount()
  } else if (retry) {
    window.setTimeout(() => {
      const url = new URL(link.href)
      url.searchParams.set('retry', '1')
      link.addEventListener('load', () => mountWhenStyled(link, false), { once: true })
      link.href = url.href
    }, 1200)
  }
}

if (!theme) mount()
else if (theme.media === 'all') mountWhenStyled(theme)
else theme.addEventListener('load', () => mountWhenStyled(theme), { once: true })
