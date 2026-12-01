import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import logoTitle from './assets/Logo_title.svg'
import { initVersionInspection, BUILD_INFO } from './utils/version'
import { LanguageProvider } from './context/LanguageContext'

// Initialize DevTools version inspection console logging and window object
initVersionInspection()

// 1. Auto-clear stale browser caches when a new deployment is detected
if (typeof window !== 'undefined') {
  const LAST_COMMIT_KEY = 'shusrusha_deploy_commit'
  const prevCommit = localStorage.getItem(LAST_COMMIT_KEY)

  if (prevCommit && prevCommit !== BUILD_INFO.commit) {
    console.info(`[Shusrusha] Deployment updated (${prevCommit} -> ${BUILD_INFO.commit}). Purging browser caches...`)
    if ('caches' in window) {
      caches.keys().then((names) => {
        names.forEach((name) => caches.delete(name))
      })
    }
  }
  localStorage.setItem(LAST_COMMIT_KEY, BUILD_INFO.commit)

  // Unregister any rogue/legacy service workers
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.getRegistrations().then((registrations) => {
      for (const reg of registrations) {
        reg.unregister()
      }
    })
  }
}

// 2. Global self-healing handler for chunk load errors after deployment
window.addEventListener('error', (e) => {
  const msg = e.message || ''
  if (
    msg.includes('Failed to fetch dynamically imported module') ||
    msg.includes('Importing a module script failed') ||
    msg.includes('error loading dynamically imported module') ||
    msg.includes('Loading chunk')
  ) {
    const reloadKey = 'shusrusha_chunk_reload_ts'
    const lastReload = sessionStorage.getItem(reloadKey)
    const now = Date.now()
    if (!lastReload || now - Number(lastReload) > 10000) {
      sessionStorage.setItem(reloadKey, String(now))
      if ('caches' in window) {
        caches.keys().then((names) => names.forEach((n) => caches.delete(n)))
      }
      window.location.reload()
    }
  }
})

const favicon = document.querySelector<HTMLLinkElement>('link[rel="icon"]')
if (favicon) {
  favicon.href = logoTitle
  favicon.type = 'image/svg+xml'
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LanguageProvider>
      <App />
    </LanguageProvider>
  </StrictMode>,
)
