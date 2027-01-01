import { lazy, Suspense, useRef } from 'react'
import { Route, Routes, useLocation } from 'react-router'
import SiteFooter from './components/layout/SiteFooter'
import SiteHeader from './components/layout/SiteHeader'
import AboutPage from './pages/AboutPage'
import CaseStudyPage from './pages/CaseStudyPage'
import HomePage from './pages/HomePage'
import NotFoundPage from './pages/NotFoundPage'
import PlaygroundPage from './pages/PlaygroundPage'
import { SHOW_PLAYGROUND } from './lib/content'
import { useArrival } from './routing/useArrival'
import { usePageMeta } from './routing/usePageMeta'
import { pageKeyOf, useRoutedLocation } from './routing/useRoutedLocation'
import { useExplore, useLoader } from './motion/useExplore'
import { useTheme } from './theme/useTheme'

// Development only: the build drops this page and its code.
const DevTokensPage = import.meta.env.DEV ? lazy(() => import('./pages/DevTokensPage.jsx')) : null

// The frame around every page.
function Site() {
  const location = useRoutedLocation()
  const { isExplore } = useTheme()
  const explore = useExplore()
  const loader = useLoader()
  const main = useRef(null)
  const pageKey = pageKeyOf(location.pathname, isExplore)

  useArrival(location, pageKey, main)
  usePageMeta(location.pathname)

  function skip(event) {
    event.preventDefault()
    main.current.focus()
  }

  return (
    <div className="flex min-h-dvh flex-col">
      <a href="#main" onClick={skip} className="fixed -top-24 left-4 z-modal rounded-control bg-inverse px-5 py-3 font-semibold text-inverse focus:top-4">Skip to content</a>
      <SiteHeader />
      <main id="main" ref={main} tabIndex={-1} className="flex-1 outline-none">
        <Routes location={location} key={pageKey}>
          <Route path="/" element={<HomePage />} />
          <Route path="/work/:slug" element={<CaseStudyPage />} />
          {SHOW_PLAYGROUND && <Route path="/playground/:slug?" element={<PlaygroundPage />} />}
          <Route path="/about" element={<AboutPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <SiteFooter />
      {explore && loader !== 'done' && <explore.Loader />}
    </div>
  )
}

function App() {
  const { pathname } = useLocation()
  if (DevTokensPage && pathname === '/dev/tokens') return <Suspense><DevTokensPage /></Suspense>
  return <Site />
}

export default App
