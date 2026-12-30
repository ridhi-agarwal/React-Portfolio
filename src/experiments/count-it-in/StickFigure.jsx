import { skeleton } from './poses'

function StickFigure({ angles, className }) {
  const { head, lines } = skeleton(angles)

  return (
    <svg viewBox="0 0 140 156" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" aria-hidden="true" className={className}>
      {lines.map(([[x1, y1], [x2, y2]], i) => <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} />)}
      <circle cx={head[0]} cy={head[1]} r="9" />
    </svg>
  )
}

export default StickFigure
