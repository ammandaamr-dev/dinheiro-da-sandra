import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/figtree'
import App from './App.jsx'
import { DadosProvider } from './lib/store.jsx'
import { AvisoProvider } from './components/ui.jsx'
import './styles.css'

createRoot(document.getElementById('root')).render(
  <StrictMode><DadosProvider><AvisoProvider><App /></AvisoProvider></DadosProvider></StrictMode>
)

if ('serviceWorker' in navigator && import.meta.env.PROD) {
  // Quando sai uma versão nova, ela assume e a tela recarrega sozinha uma vez.
  const tinhaControle = !!navigator.serviceWorker.controller
  let recarregou = false
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!tinhaControle || recarregou) return
    recarregou = true
    location.reload()
  })
  window.addEventListener('load', () => {
    navigator.serviceWorker.register(import.meta.env.BASE_URL + 'sw.js', { scope: import.meta.env.BASE_URL, updateViaCache: 'none' })
      .then((reg) => {
        reg.update().catch(() => {})
        document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') reg.update().catch(() => {}) })
      })
      .catch(() => {})
  })
}
