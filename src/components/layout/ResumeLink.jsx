import { site } from '../../lib/content'
import { track } from '../../lib/track'

function ResumeLink({ className, children }) {
  return <a href={site.resumeUrl} onClick={() => track('resume_downloaded')} className={className}>{children}</a>
}

export default ResumeLink
