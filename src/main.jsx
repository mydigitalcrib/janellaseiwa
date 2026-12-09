import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// Fonts are bundled with the site (no requests to font services).
import '@fontsource-variable/fraunces/full.css'
import '@fontsource-variable/fraunces/wonk-italic.css'
import '@fontsource-variable/instrument-sans/wght.css'
import '@fontsource-variable/caveat'
import '@fontsource/dm-mono/400.css'
import '@fontsource/dm-mono/500.css'
import '@fontsource/anton/400.css'
import '@fontsource/pinyon-script/400.css'
import './styles/index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
