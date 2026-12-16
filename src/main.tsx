import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import '@fontsource-variable/bricolage-grotesque'
import '@fontsource-variable/instrument-sans'
import '@fontsource-variable/jetbrains-mono'

import './index.css'
import App from './App.tsx'

const api =
  import.meta.env.VITE_API_URL ||
  'http://127.0.0.1:8000'

const path = window.location.pathname.replace(/\/+$/, '')

// Redirect halaman admin ke Laravel

if (path === '/admin' || path.startsWith('/admin/')) {

  const target =
    path === '/admin'
      ? '/admin/login'
      : path

  window.location.replace(
    api.replace(/\/+$/, '') + target
  )

} else {

  createRoot(document.getElementById('root')!).render(

    <StrictMode>
      <App />
    </StrictMode>,

  )

}