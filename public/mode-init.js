// Runs in <head> before the first paint, so a returning visitor never sees the wrong theme.
// It's a separate file because the security policy in vercel.json blocks inline scripts.
// The storage keys must match src/theme/ThemeProvider.jsx.
(function () {
  const root = document.documentElement
  const isMode = (value) => value === 'editorial' || value === 'explore'
  let mode = null
  let skim = false
  let motion = null

  try {
    mode = localStorage.getItem('portfolio-mode')
    skim = localStorage.getItem('portfolio-skim') === 'true'
    motion = localStorage.getItem('portfolio-motion')
  } catch {
    // Storage is blocked: carry on with the defaults.
  }

  // A link such as /?mode=explore wins over the saved choice.
  const linked = new URLSearchParams(location.search).get('mode')
  if (isMode(linked)) mode = linked

  root.dataset.mode = isMode(mode) ? mode : 'editorial'
  root.dataset.skim = String(skim && root.dataset.mode === 'editorial')
  // The visitor's own choice wins over the system setting.
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
  root.dataset.motion = motion === 'full' || motion === 'reduced' ? motion : calm ? 'reduced' : 'full'

  // Editorial only needs Inter and the main code, so the rest is fetched early in Explore only.
  if (root.dataset.mode === 'explore') {
    document.querySelectorAll('link[rel="explore-font"]').forEach((link) => { link.rel = 'preload' })
    document.querySelectorAll('link[rel="explore-code"]').forEach((link) => { link.rel = 'modulepreload' })
  } else {
    // The first big picture is only at the top in Editorial.
    document.querySelectorAll('link[rel="editorial-picture"]').forEach((link) => { link.rel = 'preload' })
  }
})()
