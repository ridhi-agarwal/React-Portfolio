import { useState } from 'react'

// Shows that a live experiment works. Replace it with a real one.
function Placeholder() {
  const [stirs, setStirs] = useState(0)

  return (
    <div className="grid min-h-80 place-content-center justify-items-center gap-5 rounded-card bg-soft p-6 text-center">
      <p>[Your live experiment goes here.]</p>
      <button type="button" onClick={() => setStirs(stirs + 1)} className="btn btn-primary">
        Stir the pot
      </button>
      <p role="status" className="label text-secondary">Stirred {stirs} {stirs === 1 ? 'time' : 'times'}</p>
    </div>
  )
}

export default Placeholder
