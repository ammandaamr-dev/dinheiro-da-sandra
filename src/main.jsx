import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/figtree'
import '@fontsource-variable/fraunces/wght.css'
import App from './App.jsx'
import { DadosProvider } from './lib/store.jsx'
import { AvisoProvider } from './components/ui.jsx'
import './styles.css'

createRoot(document.getElementById('root')).render(
  <StrictMode><DadosProvider><AvisoProvider><App /></AvisoProvider></DadosProvider></StrictMode>
)

if ('serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', () => navigator.serviceWorker.register(import.meta.env.BASE_URL + 'sw.js', { scope: import.meta.env.BASE_URL }).catch(() => {}))
}
