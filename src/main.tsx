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
if (!theme || theme.media === 'all') mount()
else theme.addEventListener('load', mount, { once: true })
