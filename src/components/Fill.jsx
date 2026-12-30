// Shows [square brackets] in the content as a visible gap that still needs filling in.
function Fill({ children }) {
  return children.split(/(\[[^\]]+\])/).map((part, i) =>
    part.startsWith('[') ? (
      <span key={i} className="border-b border-dashed border-current">{part}</span>
    ) : part,
  )
}

export default Fill
