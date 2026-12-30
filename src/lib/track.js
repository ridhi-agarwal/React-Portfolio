/*
  Analytics. Nothing is sent or stored until you plug in a provider here, for example:
    const send = (event, details) => window.plausible?.(event, { props: details })
  A provider's address also has to be allowed in the Content-Security-Policy in vercel.json.
  Keep details free of anything personal.

  mode_switched        { to }             someone presses Editorial or Explore
  case_study_opened    { slug, mode }
  phase_reached        { slug, phase }    a process step comes into view, in Explore, once per visit to the page
  resume_downloaded
  email_copied
*/
const send = null

export function track(event, details = {}) {
  try {
    send?.(event, details)
  } catch {
    // Analytics must never break the page.
  }
}
