import { site } from '../../lib/content'
import { useExplore } from '../../motion/useExplore'
import Fill from '../Fill'
import CopyEmail from './CopyEmail'
import PageContainer from './PageContainer'
import ResumeLink from './ResumeLink'

const LINK = 'inline-flex min-h-11 items-center underline-offset-4 hover:underline'

function SiteFooter() {
  const explore = useExplore()
  return (
    <footer id="contact" tabIndex={-1} className="mt-section border-t border-subtle outline-none">
      <PageContainer className="pt-16 pb-10 md:pt-24">
        <h2 className="text-display-lg">Let’s build something.</h2>
        <div className="mt-8 flex flex-wrap items-end justify-between gap-8">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
            <a href={`mailto:${site.email}`} className="link text-lead font-semibold break-all md:text-subheading">{site.email}</a>
            <CopyEmail email={site.email} />
          </div>
          {explore && <explore.Illustration name="paper-plane" className="h-24 w-32 shrink-0 md:h-30 md:w-40" />}
        </div>
        <p className="mt-6 text-secondary"><Fill>{site.location}</Fill>. <Fill>{site.availability}</Fill></p>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-x-8 gap-y-2 text-small text-secondary">
          <ul role="list" className="flex flex-wrap gap-x-6">
            {site.socials.map(({ label, url }) => <li key={url}><a href={url} className={LINK}>{label}</a></li>)}
            <li><ResumeLink className={LINK}>Résumé</ResumeLink></li>
          </ul>
          <p>© {new Date().getFullYear()} {site.name}. Built by me with React, Vite and Tailwind CSS.</p>
        </div>
      </PageContainer>
    </footer>
  )
}

export default SiteFooter
