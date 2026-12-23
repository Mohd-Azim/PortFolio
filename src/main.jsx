import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { Toaster } from 'sonner'
import App from './App.jsx'
import './index.css'

const rootElement = document.getElementById('root')
const app = (
  <StrictMode>
    <App />
    <Toaster position="bottom-right" theme="dark" richColors />
  </StrictMode>
)

if (rootElement.dataset.ssr === 'true') {
  hydrateRoot(rootElement, app)
} else {
  createRoot(rootElement).render(app)
}
