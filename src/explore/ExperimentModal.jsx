import { useLayoutEffect, useRef } from 'react'
import { animate } from 'motion'
import { easing, seconds } from '../lib/tokens'
import { useMotionOn } from '../motion/useMotionOn'
import ExperimentView from '../components/playground/ExperimentView'

// A native modal dialog: the browser keeps focus inside and makes the page behind it inert.
function ExperimentModal({ experiment, onClose }) {
  const dialog = useRef(null)
  const closing = useRef(false)
  const motionOn = useMotionOn()
  const { slug } = experiment

  useLayoutEffect(() => {
    const el = dialog.current
    closing.current = false
    el.showModal()
    return () => {
      closing.current = true
      el.close()
      // Also covers shared links, where no card was pressed to open this.
      document.getElementById(`experiment-${slug}`)?.focus()
    }
  }, [slug])

  useLayoutEffect(() => {
    if (!motionOn) return
    const el = dialog.current
    const enter = animate(el, { opacity: [0, 1], transform: ['translateY(24px)', 'translateY(0px)'] }, { duration: seconds.base, ease: easing.out.bezier })
    return () => {
      enter.cancel()
      el.removeAttribute('style')
    }
  }, [motionOn])

  function close() {
    if (closing.current) return
    closing.current = true
    onClose()
  }

  return (
    <dialog
      ref={dialog}
      aria-labelledby="experiment-title"
      onCancel={(event) => {
        if (event.target !== dialog.current) return
        event.preventDefault()
        close()
      }}
      // The browser can close it without asking, for example on a second Esc.
      onClose={() => { if (!dialog.current?.open) close() }}
      className="m-0 h-dvh max-h-none w-screen max-w-none scroll-pt-20 overflow-y-auto overscroll-contain bg-canvas text-primary"
    >
      <div className="sticky top-0 z-sticky flex justify-end border-b border-subtle bg-canvas px-4 py-2 md:px-8">
        <button type="button" onClick={close} className="btn btn-secondary">
          Close
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="m3 3 10 10M13 3 3 13" /></svg>
        </button>
      </div>
      <div className="mx-auto max-w-[1200px] px-4 py-10 md:px-8">
        <ExperimentView experiment={experiment} heading="h2" headingId="experiment-title" />
      </div>
    </dialog>
  )
}

export default ExperimentModal
