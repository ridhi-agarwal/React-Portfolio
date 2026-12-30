import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import './index.css'
import App from './App.jsx'
import { duration } from './lib/tokens'
import { loadExplore } from './motion/useExplore'
import { ThemeProvider } from './theme/ThemeProvider.jsx'

// In Explore, give its code a moment to arrive, so nothing appears and then jumps back to animate.
if (document.documentElement.dataset.mode === 'explore') {
  await Promise.race([loadExplore(), new Promise((resolve) => setTimeout(resolve, duration['loader-max']))])
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider>
      {/* Without this, a page transition could take its picture before the new page is there. */}
      <BrowserRouter useTransitions={false}>
        <App />
      </BrowserRouter>
    </ThemeProvider>
  </StrictMode>,
)
