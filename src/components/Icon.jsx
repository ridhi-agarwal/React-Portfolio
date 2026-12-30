// Draws a one-colour image in the current text colour, so it follows the theme.
function Icon({ src, label, className = '' }) {
  return (
    <span
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={`inline-block bg-current ${className}`}
      style={{ mask: `url("${src}") center / contain no-repeat` }}
    />
  )
}

export default Icon
