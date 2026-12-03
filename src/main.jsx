import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// Fonts are part of the site (no Google Fonts request). Only the weights used, with
// font-display: swap, so text shows straight away in a fallback font while they load.
import '@fontsource/poppins/300.css'
import '@fontsource/poppins/400.css'
import '@fontsource/poppins/500.css'
import '@fontsource/cormorant-garamond/600.css'
import '@fontsource/great-vibes/400.css'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
