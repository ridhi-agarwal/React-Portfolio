// Where on the screen a section counts as the one being read, as a share of its height.
const EYE_LINE = 0.35

const sections = () => [...document.querySelectorAll('main [data-section]')]

/*
  Remembers which section is being read, and how far through it. Call the returned function once the page
  has changed, and it scrolls to the same place. Sections match by data-section, which both modes share.
  If the other mode doesn't have that section, it goes to the end of the nearest one before it.
*/
export function keepPlace() {
  if (window.scrollY === 0) return () => window.scrollTo(0, 0)
  const line = window.innerHeight * EYE_LINE
  const passed = sections().filter((section) => section.getBoundingClientRect().top <= line)
  if (passed.length === 0) return () => {}
  const names = passed.map((section) => section.dataset.section).reverse()
  const before = passed.at(-1).getBoundingClientRect()
  const progress = Math.min((line - before.top) / before.height, 1)

  return () => {
    // Steps opened by the change would still be growing, so finish that first. The reveal hides the jump.
    document.getAnimations().filter((animation) => animation instanceof CSSTransition).forEach((animation) => animation.finish())
    const now = sections()
    const name = names.find((wanted) => now.some((section) => section.dataset.section === wanted))
    if (!name) return
    const { top, height } = now.find((section) => section.dataset.section === name).getBoundingClientRect()
    let target = line - height * progress
    if (name !== names[0]) target = line - height
    // If the section's start was on screen, it stays exactly where it was.
    else if (before.top >= 0) target = before.top
    window.scrollTo(0, window.scrollY + top - target)
  }
}
