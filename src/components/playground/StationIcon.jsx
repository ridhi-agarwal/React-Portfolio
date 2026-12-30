const PATHS = {
  // pencil
  Studio: <path d="m4 20 1-4L16.4 4.6a2.1 2.1 0 0 1 3 3L8 19l-4 1ZM14.5 6.5l3 3" />,
  // steaming pot
  Kitchen: <path d="M5 11h14v5a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4v-5ZM2.5 11h19M9.5 7.5c0-1.5 1-1.5 1-3.5M14 7.5C14 6 15 6 15 4" />,
  // basketball
  Court: <><circle cx="12" cy="12" r="9" /><path d="M12 3v18M3 12h18M5.6 5.6a9 9 0 0 1 0 12.8M18.4 5.6a9 9 0 0 0 0 12.8" /></>,
  // dancer
  Floor: <><circle cx="13" cy="4.5" r="2" /><path d="M12.5 9 11 14.5l4 2.5-1 4.5M11 14.5l-4.5 6M12.5 9l5.5-3M12.5 9 7 10.5l-2-4" /></>,
  // mountains
  Trail: <path d="M2.5 19.5 9.5 6l4.5 8 2-3 5.5 8.5h-19ZM7.5 10l2 2 2-2" />,
  // flask
  Lab: <path d="M9 3h6M10 3v6l-5 9.5A1.7 1.7 0 0 0 6.5 21h11a1.7 1.7 0 0 0 1.5-2.5L14 9V3M7.5 15h9" />,
}

function StationIcon({ station, className = 'size-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      {PATHS[station]}
    </svg>
  )
}

export default StationIcon
