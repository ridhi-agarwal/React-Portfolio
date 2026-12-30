import { useEffect, useRef, useState } from 'react'
import { breakpoints } from '../../lib/tokens'
import MotionSwitch from './MotionSwitch'
import SiteNav from './SiteNav'

function BarsIcon({ open }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <path d={open ? 'M6 6l12 12M18 6 6 18' : 'M4 7h16M4 12h16M4 17h16'} />
    </svg>
  )
}

// Small screens. A native modal dialog keeps focus inside, closes on Esc and hands focus back to the button.
function MobileMenu() {
  const sheet = useRef(null)
  const [open, setOpen] = useState(false)
  const close = () => sheet.current.close()

  // Turning a tablet can bring the full header back, so the sheet has to go.
  useEffect(() => {
    const wide = window.matchMedia(`(min-width: ${breakpoints.md}px)`)
    const onWide = () => { if (wide.matches) sheet.current.close() }
    wide.addEventListener('change', onWide)
    return () => wide.removeEventListener('change', onWide)
  }, [])

  function show() {
    sheet.current.showModal()
    setOpen(true)
  }

  return (
    <div className="-mr-2.5 md:hidden">
      <button type="button" aria-label="Menu" aria-haspopup="dialog" aria-expanded={open} onClick={show} className="grid size-11 cursor-pointer place-items-center rounded-control">
        <BarsIcon />
      </button>
      <dialog ref={sheet} aria-label="Menu" onClose={() => setOpen(false)}
        className="m-0 h-dvh max-h-none w-screen max-w-none overscroll-contain overflow-y-auto bg-canvas text-primary">
        <div className="flex min-h-full flex-col px-6 pb-10">
          <div className="flex h-16 items-center justify-end">
            <button type="button" aria-label="Close menu" onClick={close} className="-mr-2.5 grid size-11 cursor-pointer place-items-center rounded-control">
              <BarsIcon open />
            </button>
          </div>
          <SiteNav onNavigate={close} className="mt-8 grid justify-items-start gap-4" linkClass="font-heading text-subheading font-bold" />
          <MotionSwitch className="mt-auto self-start pt-10" />
        </div>
      </dialog>
    </div>
  )
}

export default MobileMenu
