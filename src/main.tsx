import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import logo from './assets/Logo.jpg'
import { initVersionInspection } from './utils/version'

// Initialize DevTools version inspection console logging and window object
initVersionInspection()

const favicon = document.querySelector<HTMLLinkElement>('link[rel="icon"]')
if (favicon) {
  favicon.href = logo
  favicon.type = 'image/jpeg'
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
