import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import logoTitle from './assets/Logo_title.svg'
import { initVersionInspection } from './utils/version'

// Initialize DevTools version inspection console logging and window object
initVersionInspection()

const favicon = document.querySelector<HTMLLinkElement>('link[rel="icon"]')
if (favicon) {
  favicon.href = logoTitle
  favicon.type = 'image/svg+xml'
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
