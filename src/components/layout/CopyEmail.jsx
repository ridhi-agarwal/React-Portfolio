import { useEffect, useState } from 'react'
import { track } from '../../lib/track'

const SHOWN_FOR = 2500

// Copies the address, and says so in a small message that screen readers hear too.
function CopyEmail({ email }) {
  const [message, setMessage] = useState(null)

  useEffect(() => {
    if (!message) return
    const timer = setTimeout(() => setMessage(null), SHOWN_FOR)
    return () => clearTimeout(timer)
  }, [message])

  async function copy() {
    try {
      await navigator.clipboard.writeText(email)
      track('email_copied')
      setMessage({ text: 'Copied' }) // a new object each time, so pressing again restarts the timer
    } catch {
      setMessage({ text: 'Couldn’t copy. Select the address and copy it instead.' })
    }
  }

  return (
    <>
      <button type="button" onClick={copy} className="btn btn-secondary">Copy email</button>
      <div role="status" className="pointer-events-none fixed inset-x-0 bottom-6 z-overlay flex justify-center px-6">
        {message && <p className="rounded-control bg-inverse px-5 py-3 text-control font-semibold text-inverse">{message.text}</p>}
      </div>
    </>
  )
}

export default CopyEmail
