import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/rubik/wght.css'
import '@fontsource/reenie-beanie/latin-400.css'
import './index.css'
import App from './App.jsx'

const LONGEST_WAIT = 1500 // ms

// Show the page once its fonts are here, so the text doesn't change font in front
// of the visitor. If they are very slow, show it anyway.
const fonts = Promise.allSettled([
  document.fonts.load('1em "Rubik Variable"'),
  document.fonts.load('1em "Reenie Beanie"'),
])
const tooSlow = new Promise((resolve) => setTimeout(resolve, LONGEST_WAIT))

Promise.race([fonts, tooSlow]).then(() => {
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
})
